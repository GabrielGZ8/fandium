// src/pages/TicketScreen.js
import React from 'react';
import { useApp } from '../context/AppContext';

export default function TicketScreen() {
  const { match } = useApp();
  return (
    <div className="page">
      <h1 className="page-title">Mi Boleto</h1>
      <p className="page-sub">Acceso digital al estadio</p>
      <div style={{ marginTop: 20, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 24, padding: '24px', boxShadow: 'var(--shadow-md)', textAlign: 'center' }}>
        <div style={{ background: 'var(--bg2)', borderRadius: 16, padding: '20px', marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '2.5rem', letterSpacing: '0.2em', color: 'var(--txt)', fontWeight: 700 }}>||||||||||||</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '.75rem', color: 'var(--txt3)', marginTop: 8 }}>A12-2024-GDL-0078420</div>
        </div>
        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--txt)', marginBottom: 4 }}>Estadio Guadalajara</div>
        <div style={{ fontSize: '.8rem', color: 'var(--txt2)', marginBottom: 12 }}>Local {match.home} – {match.away} Visitante</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', background: 'var(--bg2)', borderRadius: 14, padding: '14px' }}>
          {[['Zona', 'A'], ['Fila', '12'], ['Asiento', '204B'], ['Puerta', '7N']].map(([k, v]) => (
            <div key={k} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '.58rem', fontWeight: 700, color: 'var(--txt3)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 4 }}>{k}</div>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '1rem', color: 'var(--txt)' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
