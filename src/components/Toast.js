// src/components/Toast.js
import React from 'react';
import { useApp } from '../context/AppContext';

const T = {
  success: { bg:'#fff',           border:'var(--verde)',   dot:'var(--verde)',   txt:'var(--txt)' },
  goal:    { bg:'var(--rojo)',     border:'var(--rojo)',    dot:'#fff',           txt:'#fff' },
  error:   { bg:'var(--rojo)',     border:'var(--rojo)',    dot:'#fff',           txt:'#fff' },
  info:    { bg:'#fff',           border:'var(--azul)',    dot:'var(--azul)',    txt:'var(--txt)' },
};

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  const s = T[toast.type] || T.info;
  return (
    <div style={{
      position:'fixed', top:70, left:'50%', transform:'translateX(-50%)', zIndex:9999,
      background:s.bg, color:s.txt,
      padding:'11px 20px', borderRadius:100, fontSize:'.8rem', fontWeight:700,
      boxShadow:`0 8px 32px rgba(11,20,55,.14), 0 0 0 1.5px ${s.border}`,
      animation:'slide-down .28s cubic-bezier(.34,1.56,.64,1)',
      whiteSpace:'nowrap', maxWidth:'90vw', textAlign:'center',
      display:'flex', alignItems:'center', gap:8,
    }}>
      <div style={{ width:7, height:7, borderRadius:'50%', background:s.dot, flexShrink:0 }}/>
      {toast.msg}
    </div>
  );
}
