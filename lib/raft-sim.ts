export type RaftRole = 'follower' | 'candidate' | 'leader';
export type PartitionGroup = 'A' | 'B';

export interface RaftLogEntry {
  term: number;
  command: string;
}

export interface RaftNode {
  id: string;
  role: RaftRole;
  term: number;
  votedFor: string | null;
  log: RaftLogEntry[];
  commitIndex: number;
  alive: boolean;
  partition: PartitionGroup;
  electionElapsed: number;
  electionTimeout: number;
}

export interface RaftEvent {
  tick: number;
  message: string;
  kind: 'election' | 'commit' | 'fault' | 'write';
}

export interface RaftClusterState {
  tick: number;
  partitioned: boolean;
  nodes: RaftNode[];
  events: RaftEvent[];
  writeSeq: number;
}

const QUORUM_SIZE = 3; // Strict majority of 5 nodes
const INITIAL_TIMEOUTS = [3, 5, 7, 9, 11];
const SAMPLE_KEYS = ['rate_limit', 'policy_rev', 'tenant_cap', 'epoch', 'route_weight'];

export function createInitialCluster(): RaftClusterState {
  const bootstrap: RaftLogEntry = { term: 1, command: 'INIT cluster=quorum-kv' };

  const nodes: RaftNode[] = ['N1', 'N2', 'N3', 'N4', 'N5'].map((id, idx) => ({
    id,
    role: idx === 0 ? 'leader' : 'follower',
    term: 1,
    votedFor: idx === 0 ? 'N1' : null,
    log: [{ ...bootstrap }],
    commitIndex: 1,
    alive: true,
    partition: idx < 2 ? 'A' : 'B',
    electionElapsed: 0,
    electionTimeout: INITIAL_TIMEOUTS[idx],
  }));

  return {
    tick: 0,
    partitioned: false,
    nodes,
    events: [
      {
        tick: 0,
        kind: 'election',
        message: 'N1 elected leader for term 1 (5/5 healthy quorum)',
      },
    ],
    writeSeq: 1,
  };
}

export function canReach(
  a: RaftNode,
  b: RaftNode,
  partitioned: boolean
): boolean {
  if (!a.alive || !b.alive) return false;
  if (!partitioned) return true;
  return a.partition === b.partition;
}

function cloneNodes(nodes: RaftNode[]): RaftNode[] {
  return nodes.map((node) => ({
    ...node,
    log: node.log.map((entry) => ({ ...entry })),
  }));
}

function isLogAtLeastAsUpToDate(
  candidate: RaftNode,
  voter: RaftNode
): boolean {
  const cLastTerm = candidate.log[candidate.log.length - 1]?.term ?? 0;
  const vLastTerm = voter.log[voter.log.length - 1]?.term ?? 0;
  if (cLastTerm !== vLastTerm) return cLastTerm > vLastTerm;
  return candidate.log.length >= voter.log.length;
}

function appendEvent(
  events: RaftEvent[],
  event: RaftEvent
): RaftEvent[] {
  return [event, ...events].slice(0, 12);
}

/**
 * Advances the 5-node Raft cluster by one deterministic tick:
 * 1. Leaders step down if they observe a higher term from a reachable peer.
 * 2. Leaders replicate logs to reachable followers and advance commitIndex strictly
 *    for current-term entries replicated on >= 3 nodes (strict majority).
 * 3. Followers/candidates with no reachable leader advance election timers and
 *    run majority RequestVote elections deterministically.
 */
export function stepRaftTick(state: RaftClusterState): RaftClusterState {
  const tick = state.tick + 1;
  const nodes = cloneNodes(state.nodes);
  let events = [...state.events];

  // Step 1: Resolve term supremacy among reachable peers (handles partition heal)
  for (const node of nodes) {
    if (!node.alive) continue;
    let highestPeerTerm = node.term;
    for (const peer of nodes) {
      if (peer.id !== node.id && canReach(node, peer, state.partitioned)) {
        if (peer.term > highestPeerTerm) {
          highestPeerTerm = peer.term;
        }
      }
    }
    if (highestPeerTerm > node.term) {
      const wasLeader = node.role === 'leader';
      node.term = highestPeerTerm;
      node.role = 'follower';
      node.votedFor = null;
      node.electionElapsed = 0;
      if (wasLeader) {
        events = appendEvent(events, {
          tick,
          kind: 'election',
          message: `${node.id} stepped down to follower (observed term ${highestPeerTerm})`,
        });
      }
    }
  }

  // Step 2: Active leaders replicate entries & advance commitIndex when quorum >= 3
  const leaders = nodes.filter((node) => node.alive && node.role === 'leader');
  for (const leader of leaders) {
    const reachableFollowers = nodes.filter(
      (peer) => peer.id !== leader.id && canReach(leader, peer, state.partitioned)
    );

    for (const follower of reachableFollowers) {
      follower.electionElapsed = 0;
      if (follower.term < leader.term) {
        follower.term = leader.term;
        follower.votedFor = null;
      }
      follower.role = 'follower';

      // Replicate leader log (reconciles uncommitted divergent suffixes on heal)
      const needsSync =
        follower.log.length !== leader.log.length ||
        follower.log.some(
          (entry, idx) =>
            entry.term !== leader.log[idx]?.term ||
            entry.command !== leader.log[idx]?.command
        );

      if (needsSync) {
        follower.log = leader.log.map((entry) => ({ ...entry }));
      }
    }

    // Check commit advancement: count leader + reachable followers matching index
    const totalMatchesForIndex = (idxOneBased: number): number => {
      const target = leader.log[idxOneBased - 1];
      if (!target) return 0;
      let count = 1; // leader itself
      for (const follower of reachableFollowers) {
        const entry = follower.log[idxOneBased - 1];
        if (entry && entry.term === target.term && entry.command === target.command) {
          count += 1;
        }
      }
      return count;
    };

    const prevCommit = leader.commitIndex;
    for (let idx = leader.log.length; idx > leader.commitIndex; idx -= 1) {
      const entry = leader.log[idx - 1];
      if (
        entry &&
        entry.term === leader.term &&
        totalMatchesForIndex(idx) >= QUORUM_SIZE
      ) {
        leader.commitIndex = idx;
        break;
      }
    }

    if (leader.commitIndex > prevCommit) {
      events = appendEvent(events, {
        tick,
        kind: 'commit',
        message: `${leader.id} committed index ${leader.commitIndex} (${leader.log[leader.commitIndex - 1]?.command}) with ${reachableFollowers.length + 1}/5 quorum`,
      });
    }

    // Propagate committed index to reachable followers
    for (const follower of reachableFollowers) {
      follower.commitIndex = Math.min(leader.commitIndex, follower.log.length);
    }
  }

  // Step 3: Nodes without a reachable leader tick election timers
  for (const node of nodes) {
    if (!node.alive || node.role === 'leader') continue;

    const hasReachableLeader = nodes.some(
      (peer) =>
        peer.alive &&
        peer.role === 'leader' &&
        peer.term >= node.term &&
        canReach(node, peer, state.partitioned)
    );

    if (hasReachableLeader) {
      node.electionElapsed = 0;
      continue;
    }

    node.electionElapsed += 1;
    if (node.electionElapsed >= node.electionTimeout) {
      node.term += 1;
      node.role = 'candidate';
      node.votedFor = node.id;
      node.electionElapsed = 0;

      let votes = 1;
      for (const peer of nodes) {
        if (peer.id === node.id || !canReach(node, peer, state.partitioned)) {
          continue;
        }
        if (peer.term < node.term) {
          peer.term = node.term;
          peer.role = 'follower';
          peer.votedFor = null;
        }
        if (
          peer.term === node.term &&
          (peer.votedFor === null || peer.votedFor === node.id) &&
          isLogAtLeastAsUpToDate(node, peer)
        ) {
          peer.votedFor = node.id;
          peer.electionElapsed = 0;
          votes += 1;
        }
      }

      if (votes >= QUORUM_SIZE) {
        node.role = 'leader';
        events = appendEvent(events, {
          tick,
          kind: 'election',
          message: `${node.id} won election for term ${node.term} (${votes}/5 votes)`,
        });
      } else {
        events = appendEvent(events, {
          tick,
          kind: 'fault',
          message: `${node.id} election for term ${node.term} stalled (${votes}/5 votes — no quorum)`,
        });
      }
    }
  }

  return {
    ...state,
    tick,
    nodes,
    events,
  };
}

/**
 * Appends a client write to an active leader.
 * If targetNodeId is provided (e.g. testing a minority-partitioned leader), writes there;
 * otherwise prefers the highest-term leader with quorum, falling back to any alive leader.
 */
export function appendClientWrite(
  state: RaftClusterState,
  customCommand?: string,
  targetNodeId?: string
): RaftClusterState {
  const nodes = cloneNodes(state.nodes);
  const leaders = nodes.filter((node) => node.alive && node.role === 'leader');

  let leader: RaftNode | undefined;
  if (targetNodeId) {
    leader = leaders.find((node) => node.id === targetNodeId);
  } else {
    leader = leaders
      .slice()
      .sort((a, b) => {
        const aReach = nodes.filter((p) => canReach(a, p, state.partitioned)).length;
        const bReach = nodes.filter((p) => canReach(b, p, state.partitioned)).length;
        if (bReach !== aReach) return bReach - aReach;
        return b.term - a.term;
      })[0];
  }

  if (!leader) {
    return {
      ...state,
      events: appendEvent(state.events, {
        tick: state.tick,
        kind: 'fault',
        message: 'Client write rejected: no active leader elected yet',
      }),
    };
  }

  const key = SAMPLE_KEYS[state.writeSeq % SAMPLE_KEYS.length];
  const command = customCommand ?? `SET ${key}=${state.writeSeq * 10}`;
  leader.log.push({ term: leader.term, command });

  const reachCount = nodes.filter((p) =>
    canReach(leader, p, state.partitioned)
  ).length;

  return {
    ...state,
    nodes,
    writeSeq: state.writeSeq + 1,
    events: appendEvent(state.events, {
      tick: state.tick,
      kind: 'write',
      message: `${leader.id} appended "${command}" (term ${leader.term}, reachable ${reachCount}/5)`,
    }),
  };
}

export function toggleNodeAlive(
  state: RaftClusterState,
  nodeId: string
): RaftClusterState {
  const nodes = cloneNodes(state.nodes);
  const target = nodes.find((node) => node.id === nodeId);
  if (!target) return state;

  target.alive = !target.alive;
  if (!target.alive) {
    target.role = 'follower';
    target.electionElapsed = 0;
  } else {
    target.role = 'follower';
    target.electionElapsed = 0;
  }

  return {
    ...state,
    nodes,
    events: appendEvent(state.events, {
      tick: state.tick,
      kind: 'fault',
      message: target.alive
        ? `${target.id} restarted as follower (term ${target.term})`
        : `${target.id} crashed (stopped responding to RPCs)`,
    }),
  };
}

export function killCurrentLeader(state: RaftClusterState): RaftClusterState {
  const leader = state.nodes
    .filter((node) => node.alive && node.role === 'leader')
    .sort((a, b) => b.term - a.term)[0];

  if (!leader) {
    return {
      ...state,
      events: appendEvent(state.events, {
        tick: state.tick,
        kind: 'fault',
        message: 'No active leader to crash — step ticks to trigger election',
      }),
    };
  }

  return toggleNodeAlive(state, leader.id);
}

export function toggleNetworkPartition(
  state: RaftClusterState
): RaftClusterState {
  const nextPartitioned = !state.partitioned;

  return {
    ...state,
    partitioned: nextPartitioned,
    events: appendEvent(state.events, {
      tick: state.tick,
      kind: 'fault',
      message: nextPartitioned
        ? 'Network partitioned: minority [N1, N2] isolated from majority [N3, N4, N5]'
        : 'Network partition healed: all alive nodes can communicate again',
    }),
  };
}
