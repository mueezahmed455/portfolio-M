import { describe, expect, it } from 'vitest';
import {
  appendClientWrite,
  createInitialCluster,
  killCurrentLeader,
  stepRaftTick,
  toggleNetworkPartition,
} from '../../lib/raft-sim';

describe('deterministic 5-node Raft consensus simulator', () => {
  it('replicates and commits a client write across all 5 nodes on healthy quorum', () => {
    let cluster = createInitialCluster();
    cluster = appendClientWrite(cluster, 'SET quota=500');
    cluster = stepRaftTick(cluster);

    for (const node of cluster.nodes) {
      expect(node.log).toHaveLength(2);
      expect(node.log[1].command).toBe('SET quota=500');
      expect(node.commitIndex).toBe(2);
    }
  });

  it('elects a new higher-term leader deterministically after killing N1', () => {
    let cluster = createInitialCluster();
    cluster = killCurrentLeader(cluster);

    expect(cluster.nodes[0].alive).toBe(false);

    for (let i = 0; i < 6; i += 1) {
      cluster = stepRaftTick(cluster);
    }

    const newLeader = cluster.nodes.find(
      (node) => node.alive && node.role === 'leader'
    );
    expect(newLeader).toBeDefined();
    expect(newLeader?.id).not.toBe('N1');
    expect(newLeader?.term).toBeGreaterThanOrEqual(2);
  });

  it('enforces split-brain safety under [N1,N2] | [N3,N4,N5] partition and converges on heal', () => {
    let cluster = createInitialCluster();
    cluster = toggleNetworkPartition(cluster);

    // Minority leader N1 accepts an uncommitted write — must NEVER commit
    cluster = appendClientWrite(cluster, 'SET stale=1', 'N1');
    cluster = stepRaftTick(cluster);
    const n1AfterMinorityWrite = cluster.nodes.find((n) => n.id === 'N1')!;
    expect(n1AfterMinorityWrite.log).toHaveLength(2);
    expect(n1AfterMinorityWrite.commitIndex).toBe(1);

    // Step until majority partition [N3,N4,N5] elects a new leader at term >= 2
    for (let i = 0; i < 8; i += 1) {
      cluster = stepRaftTick(cluster);
    }
    const majLeader = cluster.nodes.find(
      (n) => n.partition === 'B' && n.role === 'leader'
    );
    expect(majLeader).toBeDefined();
    expect(majLeader!.term).toBeGreaterThanOrEqual(2);

    // Commit a write on the majority partition
    cluster = appendClientWrite(cluster, 'SET quorum_ok=true', majLeader!.id);
    cluster = stepRaftTick(cluster);
    expect(
      cluster.nodes.find((n) => n.id === majLeader!.id)!.commitIndex
    ).toBe(2);

    // Minority leader N1 still cannot commit its conflicting write
    expect(cluster.nodes.find((n) => n.id === 'N1')!.commitIndex).toBe(1);

    // Heal partition: N1 steps down and converges to majority committed log
    cluster = toggleNetworkPartition(cluster);
    cluster = stepRaftTick(cluster);
    cluster = stepRaftTick(cluster);

    const healedN1 = cluster.nodes.find((n) => n.id === 'N1')!;
    expect(healedN1.role).toBe('follower');
    expect(healedN1.commitIndex).toBe(2);
    expect(healedN1.log[1].command).toBe('SET quorum_ok=true');
  });
});
