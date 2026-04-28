// src/pages/SmartEntryScreen.js
import React from 'react';
export default function SmartEntryScreen() {
  return (
    <div className="page">
      <h1 className="page-title">Smart Entry</h1>
      <p className="page-sub">Acceso inteligente sin filas</p>
      <div style={{ marginTop: 20, background: 'var(--verde-lt)', border: '1px solid var(--verde)', borderRadius: 20, padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>✅</div>
        <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--verde-mid)' }}>Acceso verificado</div>
        <div style={{ fontSize: '.8rem', color: 'var(--txt2)', marginTop: 8 }}>Puerta 7 Norte · Sin espera</div>
      </div>
    </div>
  );
}
