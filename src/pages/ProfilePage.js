// src/pages/ProfilePage.js
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

// Toggle usando clases CSS definidas en index.css (.tog / .tog-thumb)
function Toggle({ on, onToggle }) {
  return (
    <button
      className={`tog ${on ? 'on' : ''}`}
      onClick={onToggle}
      aria-pressed={on}
      style={{ flexShrink: 0, border: 'none', cursor: 'pointer', padding: 0 }}
    >
      <div className="tog-thumb" />
    </button>
  );
}

function QRCode() {
  return (
    <div style={{
      width: 180, height: 180, margin: '0 auto',
      background: 'var(--txt)', borderRadius: 12, padding: 12,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <svg width="156" height="156" viewBox="0 0 156 156">
        {/* QR corner squares */}
        <rect x="4"   y="4"   width="40" height="40" rx="4" fill="none" stroke="var(--verde)" strokeWidth="4"/>
        <rect x="10"  y="10"  width="28" height="28" rx="2" fill="var(--verde)"/>
        <rect x="112" y="4"   width="40" height="40" rx="4" fill="none" stroke="var(--verde)" strokeWidth="4"/>
        <rect x="118" y="10"  width="28" height="28" rx="2" fill="var(--verde)"/>
        <rect x="4"   y="112" width="40" height="40" rx="4" fill="none" stroke="var(--verde)" strokeWidth="4"/>
        <rect x="10"  y="118" width="28" height="28" rx="2" fill="var(--verde)"/>
        {/* Data modules */}
        {Array.from({length: 10}, (_,row) =>
          Array.from({length: 10}, (_,col) => {
            if ((row + col) % 3 === 0 || (row * col) % 5 === 1) {
              return <rect key={`${row}-${col}`} x={56 + col * 9} y={4 + row * 9} width="7" height="7" rx="1" fill="var(--verde)" opacity="0.8"/>;
            }
            return null;
          })
        )}
        {Array.from({length: 10}, (_,row) =>
          Array.from({length: 5}, (_,col) => {
            if ((row + col) % 2 === 0) {
              return <rect key={`b${row}-${col}`} x={4 + col * 9} y={60 + row * 9} width="7" height="7" rx="1" fill="var(--verde)" opacity="0.7"/>;
            }
            return null;
          })
        )}
      </svg>
      <div style={{ position: 'absolute', bottom: 8, fontSize: '0.58rem', color: 'rgba(0,185,107,0.6)', fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
        QR FANDIUM ENTRY
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { inclusion, updateInclusion, fanScore, fanPts, greenPts } = useApp();
  const [section, setSection] = useState('gate');

  const tabs = [
    { id: 'gate',      label: '🎟 Mi Pase' },
    { id: 'inclusion', label: '♿ Inclusión' },
    { id: 'settings',  label: '⚙️ Config' },
  ];

  return (
    <div className="page">

      {/* Tab selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setSection(t.id)}
            style={{
              padding: '8px 16px', borderRadius: 100, border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.04em',
              background: section === t.id ? 'var(--txt)' : 'var(--bg2)',
              color: section === t.id ? 'var(--verde)' : 'var(--txt3)',
              transition: 'all 0.2s', whiteSpace: 'nowrap', flexShrink: 0,
            }}
          >{t.label}</button>
        ))}
      </div>

      {/* ── GATE ── */}
      {section === 'gate' && (
        <>
          {/* Welcome */}
          <div style={{ background: 'var(--verde-lt)', borderRadius: 'var(--r)', padding: '20px', marginBottom: 16, borderLeft: '4px solid var(--verde)' }}>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 6, color: 'var(--txt)' }}>
              ¡Bienvenido al Templo, <span style={{ color: 'var(--verde-mid)' }}>Fan 12!</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--txt2)' }}>Listo para el partido. Tu asiento te espera.</div>
          </div>

          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div className="card card-p">
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--txt3)', textTransform: 'uppercase', marginBottom: 6 }}>⚡ FANSCORE</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--txt)' }}>{fanScore}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--txt3)' }}>{fanPts?.toLocaleString()} pts totales</div>
            </div>
            <div style={{ background: 'var(--verde)', borderRadius: 'var(--r)', padding: '16px' }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(0,0,0,.45)', textTransform: 'uppercase', marginBottom: 6 }}>🌿 FANGREEN</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>{greenPts}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,.65)' }}>puntos verdes</div>
            </div>
          </div>

          {/* QR Ticket */}
          <div className="card card-p" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--verde-mid)', textTransform: 'uppercase' }}>PUERTA DE ACCESO</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--verde)' }}>Puerta 7 Norte</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--txt3)', textTransform: 'uppercase' }}>ASIENTO</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--txt)' }}>A-12 · 204B</div>
              </div>
            </div>

            <div style={{ borderTop: '2px dashed var(--border)', margin: '0 0 20px', position: 'relative' }}>
              <div style={{ position: 'absolute', left: -34, top: -10, width: 20, height: 20, borderRadius: '50%', background: 'var(--bg)' }} />
              <div style={{ position: 'absolute', right: -34, top: -10, width: 20, height: 20, borderRadius: '50%', background: 'var(--bg)' }} />
            </div>

            <QRCode />

            <div style={{ textAlign: 'center', marginTop: 14 }}>
              <div style={{ fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--txt)', marginBottom: 8 }}>
                ESCANEA PARA ENTRAR
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 4, borderRadius: 2, background: 'var(--verde)' }} />
                <div style={{ width: 10, height: 4, borderRadius: 2, background: 'var(--verde)', opacity: 0.4 }} />
                <div style={{ width: 10, height: 4, borderRadius: 2, background: 'var(--verde)', opacity: 0.4 }} />
              </div>
            </div>
          </div>

          {/* Stadium atmosphere */}
          <div className="card card-p">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1rem' }}>🔥</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--txt)' }}>AMBIENTE DEL ESTADIO</span>
              </div>
              <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--verde-mid)' }}>85%</span>
            </div>
            <div className="bar-track" style={{ marginBottom: 8 }}>
              <div className="bar-fill" style={{ width: '85%', background: 'linear-gradient(90deg,var(--verde),var(--rojo))' }} />
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--txt2)' }}>¡Ambiente en su punto máximo! Llega a tu asiento para el pre-partido.</div>
          </div>
        </>
      )}

      {/* ── INCLUSIÓN ── */}
      {section === 'inclusion' && (
        <>
          <div style={{ marginBottom: 20 }}>
            <h2 className="page-title">Inclusión</h2>
            <p className="page-sub">Personaliza tu experiencia. En Fan-dium nadie queda fuera del juego.</p>
          </div>

          {/* Movilidad */}
          <div className="card card-p" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--violeta-lt)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>♿</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--txt)', paddingRight: 12 }}>Movilidad Reducida</div>
                  <Toggle on={inclusion.movilidad} onToggle={() => updateInclusion('movilidad', !inclusion.movilidad)} />
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--txt2)', lineHeight: 1.55 }}>
                  Ruta personalizada a tu asiento actualizada en tiempo real. Sin escaleras, sin señalización estática.
                </div>
                {inclusion.movilidad && (
                  <div style={{ marginTop: 10, background: 'var(--violeta-lt)', borderRadius: 10, padding: '10px 12px', border: '1px solid rgba(124,58,237,.2)' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--violeta)', marginBottom: 6 }}>🗺 Ruta activa</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--txt2)', lineHeight: 1.5, marginBottom: 8 }}>
                      <strong>Puerta 7 → Rampa A → Pasillo 3 → A-12</strong><br/>
                      Sin escaleras · Tiempo estimado: <strong>4 min</strong>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="pill pill-verde">🛗 Elevador OK</span>
                      <span className="pill pill-azul">👥 Menor afluencia</span>
                      <span className="pill pill-ambar">⚡ Live</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Auditiva */}
          <div className="card card-p" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--rojo-lt)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>🔊</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--txt)', paddingRight: 12 }}>Discapacidad Auditiva</div>
                  <Toggle on={inclusion.auditiva} onToggle={() => updateInclusion('auditiva', !inclusion.auditiva)} />
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--txt2)', lineHeight: 1.55, marginBottom: inclusion.auditiva ? 10 : 0 }}>
                  Vibración háptica sincronizada con gol ⚽, tarjeta 🟨 y penalti 🎯.
                </div>
                {inclusion.auditiva && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['⚽ Gol', '🟨 Tarjeta', '🎯 Penalti'].map(e => (
                      <span key={e} className="pill pill-rojo">{e}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Baja visión */}
          <div className="card card-p" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--azul-lt)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>👁</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--txt)', paddingRight: 12 }}>Baja Visión / Narración</div>
                  <Toggle on={inclusion.ciego} onToggle={() => updateInclusion('ciego', !inclusion.ciego)} />
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--txt2)', lineHeight: 1.55 }}>
                  Narración de audio en auriculares conectada al partido en vivo. FanScore en escala de alto contraste.
                </div>
              </div>
            </div>
          </div>

          {/* Primera visita */}
          <div className="card card-p" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--verde-lt)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>🧭</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--txt)', paddingRight: 12 }}>Modo Primera Visita</div>
                  <Toggle on={inclusion.primera} onToggle={() => updateInclusion('primera', !inclusion.primera)} />
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--txt2)', lineHeight: 1.55 }}>
                  La app te guía por el estadio, explica cada dinámica y te integra suavemente al ambiente — sin presión.
                </div>
              </div>
            </div>
          </div>

          {/* Familiar */}
          <div className="card card-p" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--ambar-lt)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>👨‍👩‍👧</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--txt)', paddingRight: 12 }}>Modo Familiar</div>
                  <Toggle on={inclusion.familiar} onToggle={() => updateInclusion('familiar', !inclusion.familiar)} />
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--txt2)', lineHeight: 1.55 }}>
                  Silencia retos de ruido, activa contenido para niños y filtra notificaciones. Los niños con pulsera NFC pueden pagar sin teléfono.
                </div>
              </div>
            </div>
          </div>

          {/* Alto contraste */}
          <div className="card" style={{ padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '1rem' }}>◐</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--txt)' }}>Alto contraste · Daltonismo</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--txt3)' }}>FanScore con escala legible para todos</div>
              </div>
            </div>
            <Toggle on={inclusion.contraste} onToggle={() => updateInclusion('contraste', !inclusion.contraste)} />
          </div>

          <div style={{ marginTop: 16, background: 'var(--txt)', borderRadius: 'var(--r)', padding: '20px', overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(0,185,107,.15),transparent)', borderRadius: 'var(--r)' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--verde)', textTransform: 'uppercase', marginBottom: 8 }}>FANDIUM</div>
              <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#fff', lineHeight: 1.3 }}>Nadie queda fuera del juego.</div>
            </div>
          </div>
        </>
      )}

      {/* ── SETTINGS ── */}
      {section === 'settings' && (
        <>
          <h2 className="page-title" style={{ marginBottom: 20 }}>Configuración</h2>
          {[
            { icon: '🔔', label: 'Notificaciones push',  sub: 'Retos, goles y ofertas' },
            { icon: '📍', label: 'Ubicación en estadio', sub: 'Para rutas y heatmap' },
            { icon: '🔒', label: 'QR dinámico',          sub: 'Cambia cada 30 segundos' },
            { icon: '🌱', label: 'FanGreen Points',       sub: 'Gamificación sustentable' },
            { icon: '📱', label: 'Pulsera NFC',           sub: 'Vincular dispositivo' },
          ].map((item, i) => (
            <div key={i} className="card" style={{ padding: '16px', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, background: 'var(--bg2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--txt)' }}>{item.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--txt3)', marginTop: 1 }}>{item.sub}</div>
              </div>
              <span style={{ color: 'var(--txt3)', fontSize: '1.1rem' }}>›</span>
            </div>
          ))}

          <div style={{ marginTop: 20, padding: '16px', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--txt3)', marginBottom: 4 }}>Fan-dium v1.0.0</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--verde-mid)', fontWeight: 600 }}>El estadio que te siente</div>
          </div>
        </>
      )}
    </div>
  );
}
