import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const alt = `${profile.name} — AI systems, backend platforms and automation`;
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
          backgroundColor: '#060709',
          color: '#ededef',
          padding: '64px',
          border: '1px solid rgba(255,255,255,0.12)',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 18,
            letterSpacing: '0.12em',
            color: '#d8ef79',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 34,
              borderRadius: 7,
              backgroundColor: '#d8ef79',
              color: '#060709',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            M
          </span>
          MUEEZ AHMED / SYSTEMS &amp; RESEARCH
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 62,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-2.5px',
            }}
          >
            I build the systems
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 62,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-2.5px',
              color: '#d8ef79',
            }}
          >
            between intent and action.
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 26,
              fontSize: 22,
              color: '#8b909a',
            }}
          >
            AI systems · backend platforms · automation · embedded engineering
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: 18,
            fontSize: 16,
            color: '#8b909a',
          }}
        >
          <span>{site}</span>
          <span>INTEL ISEF · TEKNOFEST · HACK KEELE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
