// src/components/TopNav.js
import React from 'react';
import { useApp } from '../context/AppContext';
import { scoreColor } from './FanScoreGauge';
import Icon from './Icons';

export default function TopNav() {
  const { screen, setScreen, fanScore, match, inclusion } = useApp();
  const col = scoreColor(fanScore);

  return (
    <header
      role="banner"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 600,
        height: 'var(--nav-h)',
        background: 'rgba(245,247,255,.95)',
        backdropFilter: 'blur(20px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.8)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', padding: '0 16px',
        justifyContent: 'space-between',
        maxWidth: 430, margin: '0 auto',
        boxShadow: '0 1px 0 var(--border)',
      }}>

      {/* Logo */}
      <button
        onClick={() => setScreen('home')}
        aria-label="Fan-dium — Ir a inicio"
        style={{ border:'none', background:'none', cursor:'pointer', display:'flex', alignItems:'center', padding:0 }}
      >
        <img src="/logo-fandium.png" alt="Fan-dium" style={{ height:44, width:'auto', objectFit:'contain' }} />
      </button>

      {/* Right side */}
      <div style={{ display:'flex', alignItems:'center', gap:7 }}>

        {/* Blind mode quick-access */}
        {inclusion.ciego && (
          <button
            onClick={() => setScreen('blind')}
            aria-label="Activar narración visual"
            style={{ border:'none', background:'var(--azul-lt)', color:'var(--azul)', borderRadius:8, padding:'4px 8px', fontSize:'.58rem', fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', gap:4 }}
          >
            <Icon name="eyeOff" size={12} color="var(--azul)" sw={2.2}/>
            NARR.
          </button>
        )}

        {/* Live score bar */}
        <div
          role="status"
          aria-label={`Marcador: ${match.home} a ${match.away}, minuto ${match.min}`}
          style={{ display:'flex', alignItems:'center', gap:6, background:'var(--surface)', padding:'5px 11px', borderRadius:100, border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}
        >
          {/* Equalizer bars */}
          <div style={{ display:'flex', alignItems:'center', gap:2, height:13 }} aria-hidden="true">
            {[0,1,2].map(i => (
              <div key={i} style={{ width:2.5, background:'var(--rojo)', borderRadius:2, transformOrigin:'bottom', height:'100%', animation:`live-bar ${.5+i*.15}s ease-in-out infinite`, animationDelay:`${i*.1}s` }}/>
            ))}
          </div>
          <span style={{ fontFamily:'var(--mono)', fontSize:'.72rem', fontWeight:700, color:'var(--txt)' }}>{match.home}–{match.away}</span>
          <span style={{ fontSize:'.6rem', color:'var(--rojo)', fontWeight:700 }}>{match.min}'</span>
        </div>

        {/* FanScore chip */}
        <div
          role="status"
          aria-label={`FanScore: ${fanScore}`}
          style={{ display:'flex', alignItems:'center', gap:5, background:`${col}12`, padding:'5px 10px', borderRadius:100, border:`1px solid ${col}30` }}
        >
          <div style={{ width:6, height:6, borderRadius:'50%', background:col, animation:'pulse-dot 1.4s ease-in-out infinite' }} aria-hidden="true"/>
          <span style={{ fontFamily:'var(--mono)', fontSize:'.72rem', fontWeight:700, color:col }}>{fanScore}</span>
        </div>

        {/* OPS button */}
        <button
          onClick={() => setScreen('operator')}
          aria-label="Panel de operador"
          style={{ border:'1px solid var(--border-md)', background:'var(--txt)', color:'#fff', borderRadius:8, padding:'5px 9px', fontSize:'.58rem', fontWeight:700, letterSpacing:'.05em', cursor:'pointer', display:'flex', alignItems:'center', gap:4 }}
        >
          <Icon name="ops" size={12} color="#fff" sw={2}/>OPS
        </button>
      </div>
    </header>
  );
}
