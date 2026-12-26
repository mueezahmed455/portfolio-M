import {
  STATUS_TARGETS,
  summarizeChecks,
  type ServiceCheck,
  type ServiceState,
  type StatusResponse,
  type StatusTarget,
} from '@/lib/service-status';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const TIMEOUT_MS = 6000;

function describeError(error: unknown) {
  if (error instanceof DOMException && error.name === 'TimeoutError') {
    return `no response within ${TIMEOUT_MS / 1000}s`;
  }
  if (error instanceof Error) {
    const cause = (error as Error & { cause?: { code?: string } }).cause;
    return cause?.code ? `request failed (${cause.code})` : `request failed (${error.name})`;
  }
  return 'request failed';
}

function statusPageNote(payload: unknown): { state: ServiceState; note: string } | null {
  if (
    payload &&
    typeof payload === 'object' &&
    'status' in payload &&
    payload.status &&
    typeof payload.status === 'object'
  ) {
    const status = payload.status as { indicator?: unknown; description?: unknown };
    const description =
      typeof status.description === 'string' ? status.description : 'status reported';
    if (status.indicator === 'none') {
      return { state: 'reachable', note: description };
    }
    if (typeof status.indicator === 'string') {
      return { state: 'degraded', note: description };
    }
  }
  return null;
}

async function checkTarget(target: StatusTarget): Promise<ServiceCheck> {
  const started = Date.now();
  try {
    const response = await fetch(target.url, {
      method: 'GET',
      redirect: 'follow',
      cache: 'no-store',
      headers: {
        'user-agent': 'portfolio-status-check/1.0 (+https://portfolio-m-black.vercel.app)',
        accept: target.kind === 'statuspage' ? 'application/json' : 'text/html',
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const latencyMs = Date.now() - started;
    const httpStatus = response.status;
    const base = {
      id: target.id,
      label: target.label,
      url: target.url,
      detail: target.detail,
      httpStatus,
      latencyMs,
    };

    if (target.kind === 'statuspage') {
      const payload: unknown = await response.json().catch(() => null);
      const parsed = statusPageNote(payload);
      if (parsed) {
        return { ...base, state: parsed.state, note: parsed.note };
      }
      return {
        ...base,
        state: 'degraded',
        note: `status API answered HTTP ${httpStatus} with an unrecognised body`,
      };
    }

    if (response.ok) {
      return { ...base, state: 'reachable', note: null };
    }
    return {
      ...base,
      state: 'degraded',
      note: `answered HTTP ${httpStatus}`,
    };
  } catch (error) {
    return {
      id: target.id,
      label: target.label,
      url: target.url,
      detail: target.detail,
      state: 'unreachable',
      httpStatus: null,
      latencyMs: Date.now() - started,
      note: describeError(error),
    };
  }
}

export async function GET() {
  const started = Date.now();
  const services = await Promise.all(STATUS_TARGETS.map(checkTarget));
  const body: StatusResponse = {
    checkedAt: new Date().toISOString(),
    durationMs: Date.now() - started,
    region: process.env.VERCEL_REGION ?? 'local',
    services,
    summary: summarizeChecks(services),
  };

  return Response.json(body, {
    headers: {
      'cache-control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}
