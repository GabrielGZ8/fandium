// src/pages/RankingScreen.js
import React from 'react';
import { useApp } from '../context/AppContext';

export default function RankingScreen() {
  const { sections, fanScore, fanPts } = useApp();
  const sorted = [...sections].sort((a, b) => b.score - a.score);
  return (
    <div className="page">
      <div style={{ marginBottom: 18 }}>
        <h1 className="page-title">Ranking</h1>
        <p className="page-sub">Secciones más activas del estadio</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {sorted.map((s, i) => (
          <div key={s.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: i === 0 ? '#F59E0B' : i === 1 ? '#94A3B8' : i === 2 ? '#CD7C4A' : 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '.85rem', color: i < 3 ? '#fff' : 'var(--txt3)' }}>
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--txt)' }}>{s.name}</div>
              <div style={{ height: 5, background: 'var(--bg2)', borderRadius: 3, marginTop: 6, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${s.score}%`, background: 'var(--verde)', borderRadius: 3, transition: 'width .8s' }} />
              </div>
            </div>
            <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '.9rem', color: 'var(--verde-mid)' }}>{Math.round(s.score)}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, background: 'linear-gradient(135deg, var(--azul-lt), var(--violeta-lt))', borderRadius: 16, padding: '16px', textAlign: 'center', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: '.65rem', fontWeight: 700, color: 'var(--txt3)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 4 }}>TU FANSCORE</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '2rem', fontWeight: 800, color: 'var(--azul)' }}>{fanScore}</div>
        <div style={{ fontSize: '.72rem', color: 'var(--txt3)', marginTop: 4 }}>{fanPts?.toLocaleString()} FanPoints acumulados</div>
      </div>
    </div>
  );
}
