import { ImageResponse } from 'next/og';
import { readFileSync } from 'fs';
import { join } from 'path';
import { detPricing } from '@/lib/site';

export const runtime = 'nodejs';
export const alt = 'Lingua Proficiency Testing Ethiopia — Duolingo English Test';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  const logoData = readFileSync(join(process.cwd(), 'public/assets/logos/favicon-512.png'));
  const logoSrc = `data:image/png;base64,${logoData.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '1200px',
          height: '630px',
          background: '#1a1a1a',
          alignItems: 'center',
          padding: '0 80px',
          gap: '64px',
          position: 'relative',
        }}
      >
        {/* Orange left accent bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '10px',
            height: '630px',
            background: '#fc7a22',
          }}
        />

        {/* Logo mark */}
        <img
          src={logoSrc}
          alt=""
          width={160}
          height={160}
          style={{ borderRadius: '24px', flexShrink: 0 }}
        />

        {/* Text content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              color: '#fc7a22',
              fontSize: '26px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            Lingua Proficiency Testing Ethiopia
          </div>

          <div
            style={{
              color: '#ffffff',
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Duolingo English Test
          </div>

          <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '26px' }}>
            Official Duolingo partner · Bole, Addis Ababa · 4.9 Google rating
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
            {[`From ${detPricing.testOnlyLabel}`, '24-hour results', 'Pay after result'].map((tag) => (
              <div
                key={tag}
                style={{
                  background: '#fc7a22',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '100px',
                  fontSize: '22px',
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
