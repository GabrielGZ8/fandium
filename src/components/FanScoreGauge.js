// src/components/FanScoreGauge.js
import React, { useEffect, useRef, useState } from 'react';

const R    = 76;
const CIRC = 2 * Math.PI * R;
const GAP  = 0.30;

export function scoreColor(s) {
  if (s >= 80) return '#E8233A';
  if (s >= 60) return '#F59E0B';
  if (s >= 40) return '#1A56E8';
  return '#00B96B';
}
export function scoreLabel(s) {
  if (s >= 90) return 'MAXIMA INTENSIDAD';
  if (s >= 75) return 'MUY INTENSO';
  if (s >= 55) return 'CALENTANDO';
  if (s >= 35) return 'MODERADO';
  return 'TRANQUILO';
}

export default function FanScoreGauge({ score = 0, size = 200 }) {
  const [disp, setDisp] = useState(score);
  const raf = useRef(null);

  useEffect(() => {
    const target = Math.round(score);
    const start  = disp;
    const diff   = target - start;
    if (!diff) return;
    const dur = 700, t0 = performance.now();
    const go = now => {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setDisp(Math.round(start + diff * e));
      if (p < 1) raf.current = requestAnimationFrame(go);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf.current);
  }, [score]); // eslint-disable-line

  const arcLen = CIRC * (1 - GAP);
  const filled = (disp / 100) * arcLen;
  const offset = CIRC * GAP / 2;
  const col    = scoreColor(disp);
  const label  = scoreLabel(disp);

  return (
    <div style={{ position:'relative', width:size, height:size*.82, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <svg width={size} height={size*.82} viewBox="0 0 200 164" style={{ position:'absolute', top:0, left:0 }}>
        {/* Track */}
        <circle cx="100" cy="104" r={R} fill="none" stroke="#EEF1FA" strokeWidth="10"
          strokeDasharray={`${arcLen} ${CIRC - arcLen}`}
          strokeDashoffset={-offset} strokeLinecap="round"/>
        {/* Fill */}
        <circle cx="100" cy="104" r={R} fill="none" stroke={col} strokeWidth="10"
          strokeDasharray={`${filled} ${CIRC - filled}`}
          strokeDashoffset={-offset} strokeLinecap="round"
          style={{ transition:'stroke-dasharray .7s cubic-bezier(.4,0,.2,1), stroke .4s',
                   filter:`drop-shadow(0 0 6px ${col}80)` }}/>
      </svg>
      <div style={{ textAlign:'center', position:'relative', zIndex:1, marginTop:12 }}>
        <div style={{ fontSize:'.52rem', fontWeight:700, letterSpacing:'.14em', color:'var(--txt3)', textTransform:'uppercase', marginBottom:2 }}>FANSCORE</div>
        <div style={{ fontFamily:'var(--mono)', fontSize:size * .3 + 'px', fontWeight:700, color:'var(--txt)', lineHeight:1, letterSpacing:'-.04em', animation:'score-bump .4s ease' }}>{disp}</div>
        <div style={{ fontSize:'.56rem', fontWeight:700, letterSpacing:'.08em', color:col, textTransform:'uppercase', marginTop:4, transition:'color .4s' }}>{label}</div>
      </div>
    </div>
  );
}
