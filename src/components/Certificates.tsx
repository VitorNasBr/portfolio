'use client';

import { useState } from 'react';
import certificates from '@/data/certificates';

export default function Certificates() {
  const [open, setOpen] = useState<Set<string>>(new Set());

  function toggle(track: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(track)) {
        next.delete(track);
      } else {
        next.add(track);
      }
      return next;
    });
  }

  const total = certificates.reduce((sum, t) => sum + t.count, 0);

  return (
    <div className="wrap">
      <section id="certificados">
        <div
          className="section-head"
          style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}
        >
          <span className="section-num">v.</span>
          <h2 className="section-title">{total} certificações concluídas</h2>
        </div>
        {certificates.map((cert) => {
          const isOpen = open.has(cert.track);
          return (
            <div key={cert.track} className="track">
              <div
                className={`track-head${isOpen ? ' open' : ''}`}
                onClick={() => toggle(cert.track)}
              >
                <div className="track-title">{cert.track}</div>
                <div className="track-count">{cert.count} certificados</div>
                <div className="track-toggle">+</div>
              </div>
              {isOpen && (
                <div className="track-body" style={{ display: 'block' }}>
                  {cert.items.map((item) => (
                    <div key={item.name} className="cert-row">
                      <span className="cert-name">{item.name}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span className="cert-date">{item.date}</span>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-link"
                        >
                          Ver →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
