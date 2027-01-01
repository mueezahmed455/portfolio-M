import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const alt = `${profile.name} — Independent Systems Lab & Engineering Monograph`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const site = profile.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0c',
          color: '#f2efe9',
          padding: '64px',
          border: '1px solid rgba(242,239,233,0.14)',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 17,
            letterSpacing: '0.14em',
            color: '#938e87',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 34,
                height: 34,
                borderRadius: 3,
                backgroundColor: '#ff4d2e',
                color: '#0a0a0c',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              M
            </span>
            <span style={{ color: '#f2efe9' }}>
              MUEEZ AHMED // INDEPENDENT SYSTEMS LAB
            </span>
          </div>
          <span style={{ color: '#ff4d2e' }}>[ 53.48°N · MANCHESTER ]</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 60,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-2.5px',
              color: '#f2efe9',
            }}
          >
            Deterministic systems
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 60,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-2.5px',
              color: '#ff4d2e',
            }}
          >
            between intent and action.
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 26,
              fontSize: 21,
              color: '#a8a29e',
            }}
          >
            Cognify OS (pre-revenue) · PyTorch / GRPO / Triton · Paper Trading · Rust Infra
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(242,239,233,0.16)',
            paddingTop: 18,
            fontSize: 16,
            color: '#938e87',
          }}
        >
          <span style={{ color: '#f2efe9' }}>{site}</span>
          <span>
            5 LIVE PROOFS · {profile.projects.length} SYSTEMS · INTEL ISEF ·
            TEKNOFEST
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
