'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ServiceCheck, ServiceState, StatusResponse } from '@/lib/service-status';
import styles from './TerminalShell.module.css';

const STATE_LABEL: Record<ServiceState, string> = {
  reachable: 'reachable',
  degraded: 'degraded',
  unreachable: 'no response',
};

function tone(state: ServiceState) {
  if (state === 'reachable') return styles.stateOk;
  if (state === 'degraded') return styles.stateWarn;
  return styles.stateErr;
}

function timing(service: ServiceCheck) {
  if (service.latencyMs === null) return '—';
  if (service.httpStatus === null) return `${service.latencyMs} ms`;
  return `${service.httpStatus} · ${service.latencyMs} ms`;
}

async function requestStatus(signal?: AbortSignal) {
  const response = await fetch('/api/status', { cache: 'no-store', signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as StatusResponse;
}

export function ServiceStatusPanel() {
  const [data, setData] = useState<StatusResponse | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setData(await requestStatus());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    requestStatus(controller.signal)
      .then((body) => {
        setData(body);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const checked = data
    ? `${new Date(data.checkedAt).toISOString().slice(11, 19)} utc`
    : null;

  return (
    <div className={styles.statusPanel} role="status" aria-live="polite">
      <div className={styles.statusHead}>
        <span className={styles.statusTitle}>service reachability</span>
        <button
          type="button"
          className={styles.statusRefresh}
          onClick={() => void refresh()}
          disabled={loading}
        >
          {loading ? 'checking…' : 'refresh'}
        </button>
      </div>

      {data ? (
        <>
          <div className={styles.statusGrid}>
            {data.services.map((service) => (
              <div className={styles.statusRow} key={service.id}>
                <span
                  className={`${styles.stateDot} ${tone(service.state)}`}
                  aria-hidden="true"
                />
                <span className={styles.statusCell}>
                  <span className={styles.statusName}>
                    {service.label}
                    <span className={styles.statusDetail}> · {service.detail}</span>
                  </span>
                  <span className={styles.statusNote}>
                    {STATE_LABEL[service.state]}
                    {service.note ? ` — ${service.note}` : ''}
                  </span>
                </span>
                <span className={styles.statusTiming}>{timing(service)}</span>
              </div>
            ))}
          </div>
          <p className={styles.statusFoot}>
            {data.summary.reachable}/{data.summary.total} endpoints reachable · checked{' '}
            {checked} · {data.region} · {data.durationMs} ms
          </p>
        </>
      ) : error ? (
        <p className={styles.statusFoot}>
          <span className={styles.err}>status endpoint unreachable from this browser</span> —
          no cached numbers are shown instead.{' '}
          <button type="button" className={styles.link} onClick={() => void refresh()}>
            retry
          </button>
        </p>
      ) : (
        <p className={styles.statusFoot}>checking endpoints live…</p>
      )}

      <p className={styles.statusFoot}>
        HTTP reachability only: a 200 means the endpoint answered this check — not
        uptime, SLA or health telemetry.
      </p>
    </div>
  );
}
