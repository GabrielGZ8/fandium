// src/pages/MapScreen.js
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icons';

const SAT = {
  green: { col: '#00B96B', bg: '#E6F9F1', label: 'Disponible' },
  amber: { col: '#F59E0B', bg: '#FFFBEB', label: '~5 min' },
  red:   { col: '#E8233A', bg: '#FEF0F2', label: 'Saturado' },
};

const CLICKABLE_ZONES = [
  { id:'bath-n',  cx:200, cy:50,  name:'Baños Norte',       sat:'green', info:'Disponible',   icon:'🚻' },
  { id:'bath-s',  cx:200, cy:320, sat:'amber', name:'Baños Sur',  info:'Cola ~5 min',  icon:'🚻' },
  { id:'food-e',  cx:348, cy:185, sat:'red',   name:'Comida Este', info:'Saturado',    icon:'🍔' },
  { id:'food-w',  cx:52,  cy:185, sat:'green', name:'Comida Oeste', info:'Disponible', icon:'🍔' },
  { id:'medical', cx:330, cy:68,  sat:'green', name:'Primeros Auxilios', info:'Disponible', icon:'🏥' },
  { id:'seat',    cx:200, cy:185, sat:'green', name:'Tu Asiento A-12', info:'Sección 204B', icon:'💺' },
];

function toRad(d) { return d * Math.PI / 180; }

// Point on an ellipse at angle (0=top, clockwise)
function ep(cx, cy, rx, ry, angleDeg) {
  const a = toRad(angleDeg - 90);
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
}

// Pie-slice arc path between two ellipses
function ringArc(cx, cy, r1x, r1y, r2x, r2y, a1, a2) {
  const [sx1, sy1] = ep(cx, cy, r1x, r1y, a1);
  const [ex1, ey1] = ep(cx, cy, r1x, r1y, a2);
  const [sx2, sy2] = ep(cx, cy, r2x, r2y, a1);
  const [ex2, ey2] = ep(cx, cy, r2x, r2y, a2);
  const lg = (a2 - a1 + 360) % 360 > 180 ? 1 : 0;
  return `M${sx1},${sy1} A${r1x},${r1y} 0 ${lg} 1 ${ex1},${ey1} L${ex2},${ey2} A${r2x},${r2y} 0 ${lg} 0 ${sx2},${sy2} Z`;
}

export default function MapScreen() {
  const { zones } = useApp();
  const [sel, setSel] = useState(null);

  const enriched = CLICKABLE_ZONES.map(p => {
    const l = zones.find(z => z.id === p.id);
    return l ? { ...p, sat: l.sat, info: l.info } : p;
  });
  const selZ = enriched.find(z => z.id === sel);

  // ── Stadium geometry ───────────────────────────────────────────
  const CX = 200, CY = 185;
  // Each ring: [rx, ry] — horizontal oval matching the stadium image
  const G_OUT = [172, 152];  // green outer boundary
  const R_OUT = [168, 148];  // outer dark ring outer
  const R_MID = [142, 126];  // outer dark ring inner / mid ring outer
  const M_IN  = [110, 97];   // mid ring inner
  const I_OUT = [108, 95];   // inner belt outer
  const I_IN  = [94,  83];   // inner belt inner / running track
  const F_OUT = [88,  78];   // field outer

  const N_OUTER = 48;   // sections in outer ring
  const N_MID   = 31;   // sections in mid ring
  const GAP_DEG = 1.2;  // gap between segments

  // ── Build section segments ─────────────────────────────────────
  const outerSegs = Array.from({ length: N_OUTER }, (_, i) => {
    const center = -90 + (360 / N_OUTER) * i;
    const half = 360 / N_OUTER / 2 - GAP_DEG / 2;
    return { num: String(i + 1).padStart(2, '0'), center, a1: center - half, a2: center + half };
  });

  const midSegs = Array.from({ length: N_MID }, (_, i) => {
    const center = -90 + (360 / N_MID) * i;
    const half = 360 / N_MID / 2 - GAP_DEG * 0.7;
    // Color: top & bottom arcs = blue (#4A8FD4), sides = salmon (#C86060)
    const norm = ((center % 360) + 360) % 360;
    const isBlue = norm < 58 || norm > 302 || (norm > 122 && norm < 238);
    return {
      num: String(i + 1).padStart(2, '0'),
      center, a1: center - half, a2: center + half,
      fill: isBlue ? '#3D7EC4' : '#C05858',
    };
  });

  return (
    <div className="page">
      <div style={{ marginBottom: 14 }}>
        <h1 className="page-title">Mapa del estadio</h1>
        <p className="page-sub">Saturación en tiempo real · Toca una zona para detalles</p>
      </div>

      {/* Accessible routing banner */}
      <div style={{ background: 'rgba(127,119,221,.08)', border: '1px solid rgba(127,119,221,.2)', borderRadius: 'var(--r-sm)', padding: '12px 14px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: '1.2rem' }}>♿</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '.68rem', fontWeight: 700, color: 'var(--violeta)', marginBottom: 2 }}>Ruta accesible activa</div>
          <div style={{ fontSize: '.7rem', color: 'var(--txt3)' }}>Tu sección A-12 → Acceso Principal · Sin escaleras · Rampa en Puerta 7</div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
        {Object.entries(SAT).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: v.col }} />
            <span style={{ fontSize: '.65rem', fontWeight: 600, color: 'var(--txt3)' }}>{v.label}</span>
          </div>
        ))}
      </div>

      {/* ── STADIUM SVG ── */}
      <div className="card" style={{ padding: 0, marginBottom: 14, overflow: 'hidden' }}>
        <svg viewBox="0 0 400 370" style={{ width: '100%', display: 'block', background: '#080810' }}>

          {/* Green outer boundary */}
          <ellipse cx={CX} cy={CY} rx={G_OUT[0]} ry={G_OUT[1]} fill="#1a4a1a" stroke="#2d7a2d" strokeWidth="4" />

          {/* ── OUTER DARK RING (nosebleeds) ── */}
          {outerSegs.map(({ num, center, a1, a2 }) => {
            const [lx, ly] = ep(CX, CY, (R_OUT[0] + R_MID[0]) / 2, (R_OUT[1] + R_MID[1]) / 2, center);
            return (
              <g key={`o${num}`}>
                <path
                  d={ringArc(CX, CY, R_OUT[0], R_OUT[1], R_MID[0], R_MID[1], a1, a2)}
                  fill="#14142a"
                  stroke="#080810"
                  strokeWidth="0.7"
                />
                <text
                  x={lx} y={ly}
                  textAnchor="middle" dominantBaseline="central"
                  fontSize="5.2" fontFamily="'Courier New',monospace" fontWeight="700"
                  fill="rgba(255,255,255,0.5)"
                  transform={`rotate(${center},${lx},${ly})`}
                >{num}</text>
              </g>
            );
          })}

          {/* Dividing line between outer and mid rings */}
          <ellipse cx={CX} cy={CY} rx={R_MID[0]} ry={R_MID[1]} fill="none" stroke="#080810" strokeWidth="1.5" />

          {/* ── MID RING (salmon / blue sections) ── */}
          {midSegs.map(({ num, center, a1, a2, fill }) => {
            const [lx, ly] = ep(CX, CY, (R_MID[0] + M_IN[0]) / 2, (R_MID[1] + M_IN[1]) / 2, center);
            return (
              <g key={`m${num}`}>
                <path
                  d={ringArc(CX, CY, R_MID[0], R_MID[1], M_IN[0], M_IN[1], a1, a2)}
                  fill={fill}
                  fillOpacity="0.82"
                  stroke="#080810"
                  strokeWidth="0.7"
                />
                <text
                  x={lx} y={ly}
                  textAnchor="middle" dominantBaseline="central"
                  fontSize="5.8" fontFamily="'Courier New',monospace" fontWeight="800"
                  fill="rgba(255,255,255,0.92)"
                  transform={`rotate(${center},${lx},${ly})`}
                >{num}</text>
              </g>
            );
          })}

          {/* ── INNER CONCOURSE BELT (dark) ── */}
          <ellipse cx={CX} cy={CY} rx={M_IN[0]} ry={M_IN[1]} fill="#0d0d20" stroke="#080810" strokeWidth="1.5" />

          {/* ── INNER RING / LOWER BOWL (darker teal-blue) ── */}
          <ellipse cx={CX} cy={CY} rx={I_OUT[0]} ry={I_OUT[1]} fill="#0d1a2a" />

          {/* ── RUNNING TRACK ── */}
          <ellipse cx={CX} cy={CY} rx={I_IN[0]} ry={I_IN[1]} fill="#152515" stroke="#1e3a1e" strokeWidth="2" />

          {/* ── FIELD ── */}
          <ellipse cx={CX} cy={CY} rx={F_OUT[0]} ry={F_OUT[1]} fill="#2a5e30" />
          {/* Field markings */}
          <ellipse cx={CX} cy={CY} rx={F_OUT[0]} ry={F_OUT[1]} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          {/* Center line (horizontal = vertical on pitch since orientation) */}
          <line x1={CX - F_OUT[0]} y1={CY} x2={CX + F_OUT[0]} y2={CY} stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
          {/* Center circle */}
          <ellipse cx={CX} cy={CY} rx={20} ry={17} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.9" />
          <circle cx={CX} cy={CY} r="2" fill="rgba(255,255,255,0.5)" />
          {/* Penalty areas */}
          <rect x={CX - 28} y={CY - F_OUT[1] + 1} width={56} height={22} rx="1" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
          <rect x={CX - 28} y={CY + F_OUT[1] - 23} width={56} height={22} rx="1" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
          {/* Goal boxes */}
          <rect x={CX - 14} y={CY - F_OUT[1] + 1} width={28} height={10} fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="0.7" />
          <rect x={CX - 14} y={CY + F_OUT[1] - 11} width={28} height={10} fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="0.7" />
          {/* Penalty spots */}
          <circle cx={CX} cy={CY - 56} r="1.5" fill="rgba(255,255,255,0.35)" />
          <circle cx={CX} cy={CY + 56} r="1.5" fill="rgba(255,255,255,0.35)" />

          {/* ── GATE LABELS ── */}
          {/* PUERTA 7 — top-left */}
          <rect x={108} y={4} width={52} height={13} rx="3" fill="#cc1111" />
          <text x={134} y={13.5} textAnchor="middle" fill="#fff" fontSize="6.5" fontFamily="sans-serif" fontWeight="800">PUERTA 7</text>
          <text x={134} y={25} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="sans-serif" fontWeight="700" letterSpacing="2">PONIENTE</text>

          {/* ACCESO PRINCIPAL — top-right */}
          <rect x={255} y={4} width={72} height={13} rx="3" fill="#1a1a3a" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
          <text x={291} y={13.5} textAnchor="middle" fill="#fff" fontSize="5.5" fontFamily="sans-serif" fontWeight="800">ACCESO PRINCIPAL</text>

          {/* NORTE label — right */}
          <text x={396} y={185} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif" fontWeight="700" letterSpacing="2" transform="rotate(90,396,185)">NORTE</text>

          {/* SUR label — left */}
          <text x={4} y={185} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="sans-serif" fontWeight="700" letterSpacing="2" transform="rotate(-90,4,185)">SUR</text>

          {/* ORIENTE — bottom */}
          <text x={200} y={361} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7" fontFamily="sans-serif" fontWeight="700" letterSpacing="2">ORIENTE</text>

          {/* PUERTA 2 — bottom-right */}
          <rect x={296} y={349} width={52} height={13} rx="3" fill="#cc1111" />
          <text x={322} y={358.5} textAnchor="middle" fill="#fff" fontSize="6.5" fontFamily="sans-serif" fontWeight="800">PUERTA 2</text>

          {/* PUERTA 6 — left side */}
          <rect x={4} y={256} width={52} height={13} rx="3" fill="#cc1111" />
          <text x={30} y={265.5} textAnchor="middle" fill="#fff" fontSize="6.5" fontFamily="sans-serif" fontWeight="800">PUERTA 6</text>
          <text x={30} y={278} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5.5" fontFamily="sans-serif" fontWeight="600">SUR</text>

          {/* ── CLICKABLE SERVICE ZONE DOTS ── */}
          {enriched.map(z => {
            const s = SAT[z.sat];
            const isSel = z.id === sel;
            const isSeat = z.id === 'seat';
            return (
              <g key={z.id} onClick={() => setSel(z.id === sel ? null : z.id)} style={{ cursor: 'pointer' }}>
                {(z.sat === 'red' || isSeat) && (
                  <circle cx={z.cx} cy={z.cy} r={isSeat ? 18 : 14}
                    fill={s.col} opacity="0.18"
                    style={{ animation: 'pulse-ring 2.5s ease infinite' }} />
                )}
                <circle cx={z.cx} cy={z.cy} r={isSeat ? 13 : 10} fill={s.col} opacity={isSel ? 1 : 0.9} />
                {isSel && <circle cx={z.cx} cy={z.cy} r={18} fill="none" stroke={s.col} strokeWidth="2.5" strokeDasharray="3 2" />}
                <text x={z.cx} y={z.cy + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={isSeat ? "8" : "7"} fill="#fff">{z.icon}</text>
              </g>
            );
          })}

          {/* ── YOUR SEAT LABEL ── */}
          <text x={CX} y={CY - 22} textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="5.5" fontFamily="monospace" fontWeight="700">A-12 · 204B</text>

          {/* ── CROWD DENSITY HEAT OVERLAY (Zona Sur — alert) ── */}
          <path
            d={ringArc(CX, CY, R_OUT[0], R_OUT[1], M_IN[0], M_IN[1], 98, 162)}
            fill="rgba(232,35,58,0.1)"
          />

        </svg>
      </div>

      {/* Selected zone detail card */}
      {selZ && (
        <div className="card" style={{ padding: '14px 16px', marginBottom: 14, borderLeft: `3px solid ${SAT[selZ.sat].col}`, animation: 'fadeUp .2s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '.92rem', marginBottom: 3 }}>{selZ.icon} {selZ.name}</div>
              <div style={{ fontSize: '.72rem', color: 'var(--txt3)' }}>{selZ.info}</div>
            </div>
            <span className="pill" style={{ background: SAT[selZ.sat].bg, color: SAT[selZ.sat].col }}>{SAT[selZ.sat].label}</span>
          </div>
        </div>
      )}

      {/* Crowd density panel */}
      <div style={{ background: 'rgba(232,35,58,.06)', border: '1px solid rgba(232,35,58,.15)', borderRadius: 'var(--r-sm)', padding: '12px 14px', marginBottom: 14 }}>
        <div style={{ fontSize: '.68rem', fontWeight: 800, color: 'var(--rojo)', marginBottom: 10 }}>
          ⚠ Densidad de multitud · Tiempo real
        </div>
        {[
          { label: 'Pasillo Norte', pct: 62, sat: 'green' },
          { label: 'Acceso Este',   pct: 81, sat: 'amber' },
          { label: 'Zona Sur',      pct: 94, sat: 'red',   alert: true },
        ].map(z => (
          <div key={z.label} style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '.7rem', fontWeight: 600 }}>{z.label}</span>
              <span style={{ fontSize: '.68rem', fontFamily: 'var(--mono)', fontWeight: 700, color: SAT[z.sat].col }}>
                {z.pct}%{z.alert ? ' — alerta 🔴' : ''}
              </span>
            </div>
            <div style={{ height: 5, background: 'var(--bg2)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${z.pct}%`, background: SAT[z.sat].col, borderRadius: 3, transition: 'width 1s' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Zone list */}
      <div className="card" style={{ padding: '4px 0' }}>
        {enriched.map((z, i) => (
          <button key={z.id} onClick={() => setSel(z.id === sel ? null : z.id)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', border: 'none', background: sel === z.id ? 'var(--bg2)' : 'transparent', cursor: 'pointer', borderBottom: i < enriched.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: SAT[z.sat].col, flexShrink: 0 }} />
            <span style={{ fontSize: '1rem', flexShrink: 0 }}>{z.icon}</span>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ fontWeight: 600, fontSize: '.82rem' }}>{z.name}</div>
              <div style={{ fontSize: '.68rem', color: 'var(--txt3)', marginTop: 1 }}>{z.info}</div>
            </div>
            <Icon name="arrow" size={13} color="var(--txt3)" sw={2} />
          </button>
        ))}
      </div>
    </div>
  );
}
