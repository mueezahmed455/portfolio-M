export type ServiceState = 'reachable' | 'degraded' | 'unreachable';

export interface StatusTarget {
  id: string;
  label: string;
  url: string;
  detail: string;
  /** `statuspage` targets are parsed for an upstream status indicator. */
  kind: 'reachability' | 'statuspage';
}

export interface ServiceCheck {
  id: string;
  label: string;
  url: string;
  detail: string;
  state: ServiceState;
  httpStatus: number | null;
  latencyMs: number | null;
  note: string | null;
}

export interface StatusSummary {
  reachable: number;
  degraded: number;
  unreachable: number;
  total: number;
}

export interface StatusResponse {
  checkedAt: string;
  durationMs: number;
  region: string;
  services: ServiceCheck[];
  summary: StatusSummary;
}

/**
 * Real endpoints only. Each entry is something this portfolio actually runs on
 * or publishes to; the panel measures HTTP reachability from the deployment.
 */
export const STATUS_TARGETS: StatusTarget[] = [
  {
    id: 'cognify-os',
    label: 'Cognify OS',
    url: 'https://cognify-os-seven.vercel.app',
    detail: 'live product',
    kind: 'reachability',
  },
  {
    id: 'x-group',
    label: 'X.Group International',
    url: 'https://xgroup-web.vercel.app',
    detail: 'live product',
    kind: 'reachability',
  },
  {
    id: 'github',
    label: 'GitHub / mueezahmed455',
    url: 'https://github.com/mueezahmed455',
    detail: 'public source',
    kind: 'reachability',
  },
  {
    id: 'vercel',
    label: 'Vercel platform',
    url: 'https://www.vercel-status.com/api/v2/status.json',
    detail: 'hosting status API',
    kind: 'statuspage',
  },
];

export function summarizeChecks(services: ServiceCheck[]): StatusSummary {
  return {
    reachable: services.filter((service) => service.state === 'reachable').length,
    degraded: services.filter((service) => service.state === 'degraded').length,
    unreachable: services.filter((service) => service.state === 'unreachable').length,
    total: services.length,
  };
}
