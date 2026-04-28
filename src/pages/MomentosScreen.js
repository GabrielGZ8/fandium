// src/pages/MomentosScreen.js
// Mercado de Momentos Coleccionables — sección 3.6 propuesta Fandium
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { scoreColor } from '../components/FanScoreGauge';
import Icon from '../components/Icons';

const MOMENTOS = [
  {
    id: 'm1',
    tipo: 'GOL',
    titulo: 'Gol de Ramírez · Min 23',
    desc: 'Tu sección estaba en el top 3 cuando Ramírez remató al ángulo. FanScore sección Norte: 94.',
    sección: 'Norte',
    minuto: 23,
    fanscore: 94,
    precio: 150,
    precioPts: 500,
    rareza: 'Épico',
    color: 'var(--rojo)',
    emoji: '⚽',
    disponibles: 3,
    total: 50,
  },
  {
    id: 'm2',
    tipo: 'RETO',
    titulo: 'Countdown Roar · Sección Norte',
    desc: 'El reto colectivo de rugido que tu sección ganó en el minuto 67. El estadio entero sintió la vibración.',
    sección: 'Norte',
    minuto: 67,
    fanscore: 88,
    precio: 80,
    precioPts: 280,
    rareza: 'Raro',
    color: 'var(--azul)',
    emoji: '🎤',
    disponibles: 12,
    total: 100,
  },
  {
    id: 'm3',
    tipo: 'ESTADIO',
    titulo: 'FanScore Máximo Colectivo',
    desc: 'El momento exacto en que el estadio alcanzó 97 de FanScore. El heatmap completo encendido en rojo.',
    sección: 'Todos',
    minuto: 89,
    fanscore: 97,
    precio: 300,
    precioPts: 1000,
    rareza: 'Legendario',
    color: 'var(--ambar)',
    emoji: '🏟',
    disponibles: 1,
    total: 10,
  },
  {
    id: 'm4',
    tipo: 'VERDE',
    titulo: 'Meta Verde Alcanzada',
    desc: 'Tu sección llegó a la meta colectiva de FanGreen. Ese partido plantamos 10 árboles en GDL.',
    sección: 'Sur',
    minuto: 78,
    fanscore: 76,
    precio: 60,
    precioPts: 200,
    rareza: 'Común',
    color: 'var(--verde-mid)',
    emoji: '🌳',
    disponibles: 30,
    total: 200,
  },
];

const RAREZA_ORDER = { 'Legendario': 0, 'Épico': 1, 'Raro': 2, 'Común': 3 };
const RAREZA_COL = {
  'Legendario': 'var(--ambar)',
  'Épico': 'var(--rojo)',
  'Raro': 'var(--azul)',
  'Común': 'var(--txt2)',
};

export default function MomentosScreen() {
  const { fanPts: fanPoints = 840, setScreen } = useApp();
  const [purchased, setPurchased] = useState([]);
  const [modal, setModal] = useState(null);
  const [payMode, setPayMode] = useState('pesos'); // 'pesos' | 'puntos'
  const [toast, setToast] = useState(null);

  const sorted = [...MOMENTOS].sort((a,b) => RAREZA_ORDER[a.rareza] - RAREZA_ORDER[b.rareza]);

  function buy(m) {
    if (purchased.includes(m.id)) return;
    setPurchased(p => [...p, m.id]);
    setToast(`🎬 "${m.titulo}" ahora es tuyo`);
    setTimeout(() => setToast(null), 3000);
    setModal(null);
  }

  return (
    <div className="page">
      {/* Toast */}
      {toast && (
        <div style={{ position:'fixed', top:80, left:'50%', transform:'translateX(-50%)', zIndex:900, background:'var(--txt)', color:'#fff', borderRadius:100, padding:'10px 20px', fontSize:'.8rem', fontWeight:700, whiteSpace:'nowrap', boxShadow:'0 4px 20px rgba(11,20,55,.25)', animation:'fadeUp .3s ease' }}>
          {toast}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div style={{ position:'fixed', inset:0, zIndex:800, background:'rgba(11,20,55,.5)', backdropFilter:'blur(8px)', display:'flex', alignItems:'flex-end', justifyContent:'center' }} onClick={() => setModal(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background:'var(--surface)', borderRadius:'28px 28px 0 0', padding:'28px 20px 40px', width:'100%', maxWidth:430, animation:'slideUp .3s cubic-bezier(.34,1.2,.64,1)' }}>
            {/* Handle */}
            <div style={{ width:40, height:4, background:'var(--border-md)', borderRadius:2, margin:'0 auto 24px' }}/>
            {/* Rareza badge */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
              <span style={{ background:`${RAREZA_COL[modal.rareza]}18`, color:RAREZA_COL[modal.rareza], borderRadius:100, padding:'4px 12px', fontSize:'.68rem', fontWeight:800, letterSpacing:'.06em' }}>{modal.rareza.toUpperCase()}</span>
              <span style={{ fontSize:.75+'rem', color:'var(--txt3)' }}>{modal.disponibles} de {modal.total} disponibles</span>
            </div>
            {/* Moment preview */}
            <div style={{ background:`linear-gradient(145deg, ${modal.color}15, ${modal.color}05)`, border:`1px solid ${modal.color}25`, borderRadius:20, padding:'24px', marginBottom:20, textAlign:'center' }}>
              <div style={{ fontSize:'3rem', marginBottom:10 }}>{modal.emoji}</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'.6rem', fontWeight:700, color:modal.color, letterSpacing:'.12em', marginBottom:6 }}>{modal.tipo} · MIN {modal.minuto}</div>
              <div style={{ fontWeight:800, fontSize:'1.1rem', color:'var(--txt)', marginBottom:8 }}>{modal.titulo}</div>
              <div style={{ fontSize:'.78rem', color:'var(--txt2)', lineHeight:1.6 }}>{modal.desc}</div>
              <div style={{ marginTop:14, display:'flex', justifyContent:'center', gap:12 }}>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'1.4rem', fontWeight:700, color:modal.color }}>{modal.fanscore}</div>
                  <div style={{ fontSize:'.58rem', color:'var(--txt3)' }}>FanScore</div>
                </div>
                <div style={{ width:1, background:'var(--border)' }}/>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'1.4rem', fontWeight:700, color:'var(--txt)' }}>{modal.sección}</div>
                  <div style={{ fontSize:'.58rem', color:'var(--txt3)' }}>Sección</div>
                </div>
              </div>
            </div>
            {/* Pay mode selector */}
            <div style={{ display:'flex', background:'var(--bg2)', borderRadius:12, padding:4, marginBottom:14, gap:4 }}>
              {['pesos','puntos'].map(m => (
                <button key={m} onClick={() => setPayMode(m)} style={{ flex:1, padding:'10px', borderRadius:9, border:'none', background: payMode===m ? 'var(--surface)' : 'transparent', fontWeight:700, fontSize:'.78rem', color: payMode===m ? 'var(--txt)' : 'var(--txt3)', cursor:'pointer', boxShadow: payMode===m ? 'var(--shadow-sm)' : 'none', transition:'all .2s' }}>
                  {m === 'pesos' ? `$${modal.precio} MXN` : `${modal.precioPts} FanPts`}
                </button>
              ))}
            </div>
            {payMode === 'puntos' && fanPoints < modal.precioPts && (
              <div style={{ background:'var(--rojo-lt)', borderRadius:10, padding:'10px 14px', marginBottom:14, fontSize:'.72rem', color:'var(--rojo)', fontWeight:600 }}>
                ⚠ Te faltan {modal.precioPts - fanPoints} FanPoints para este canje.
              </div>
            )}
            <button
              onClick={() => buy(modal)}
              disabled={purchased.includes(modal.id) || (payMode==='puntos' && fanPoints < modal.precioPts)}
              style={{ width:'100%', padding:'16px', borderRadius:14, border:'none', background: purchased.includes(modal.id) ? 'var(--bg2)' : modal.color, color: purchased.includes(modal.id) ? 'var(--txt3)' : '#fff', fontWeight:800, fontSize:'.92rem', cursor: purchased.includes(modal.id) ? 'not-allowed' : 'pointer', transition:'opacity .2s', opacity: (payMode==='puntos' && fanPoints < modal.precioPts) ? .5 : 1 }}
            >
              {purchased.includes(modal.id) ? '✓ Ya es tuyo' : payMode==='pesos' ? `Comprar por $${modal.precio}` : `Canjear por ${modal.precioPts} FanPts`}
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom:20 }}>
        <h1 className="page-title">Momentos</h1>
        <p className="page-sub">Coleccionables únicos del partido de hoy</p>
      </div>

      {/* FanPoints balance */}
      <div style={{ background:'linear-gradient(135deg, var(--azul), var(--violeta))', borderRadius:'var(--r)', padding:'16px 20px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:'.58rem', fontWeight:700, letterSpacing:'.1em', color:'rgba(255,255,255,.5)', textTransform:'uppercase', marginBottom:4 }}>TUS FANPOINTS</div>
          <div style={{ fontFamily:'var(--mono)', fontSize:'1.8rem', fontWeight:700, color:'#fff' }}>{fanPoints.toLocaleString()}</div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize:'.7rem', color:'rgba(255,255,255,.6)', marginBottom:4 }}>Úsalos como</div>
          <div style={{ fontSize:'.72rem', fontWeight:700, color:'#fff' }}>moneda del estadio</div>
        </div>
      </div>

      {/* Explanation */}
      <div style={{ background:'var(--ambar-lt)', border:'1px solid rgba(245,158,11,.2)', borderRadius:14, padding:'12px 16px', marginBottom:18, display:'flex', gap:10, alignItems:'flex-start' }}>
        <span style={{ fontSize:'1.1rem' }}>🎬</span>
        <div style={{ fontSize:'.72rem', color:'var(--txt2)', lineHeight:1.6 }}>
          Cada momento es <strong>único e irrepetible</strong>: el clip exacto de ese minuto con el heatmap de tu sección. Paga con pesos o usa tus FanPoints.
        </div>
      </div>

      {/* Momentos list */}
      {sorted.map(m => {
        const done = purchased.includes(m.id);
        return (
          <div key={m.id} onClick={() => !done && setModal(m)} className="card" style={{ marginBottom:10, overflow:'hidden', cursor: done ? 'default' : 'pointer', opacity: done ? .75 : 1, border:`1px solid ${done ? 'var(--border)' : m.color+'25'}` }}>
            <div style={{ height:3, background: done ? 'var(--border)' : `linear-gradient(90deg, ${m.color}, ${m.color}80)` }}/>
            <div style={{ padding:'16px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ width:52, height:52, borderRadius:16, background:`${m.color}12`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.6rem', flexShrink:0, border:`1px solid ${m.color}20` }}>
                  {m.emoji}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:4 }}>
                    <span style={{ fontSize:'.58rem', fontWeight:800, letterSpacing:'.08em', color:RAREZA_COL[m.rareza], background:`${RAREZA_COL[m.rareza]}12`, borderRadius:6, padding:'2px 7px' }}>{m.rareza.toUpperCase()}</span>
                    <span style={{ fontSize:'.58rem', color:'var(--txt3)' }}>Min {m.minuto}</span>
                  </div>
                  <div style={{ fontWeight:700, fontSize:'.88rem', color:'var(--txt)', marginBottom:2, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{m.titulo}</div>
                  <div style={{ fontSize:'.68rem', color:'var(--txt3)' }}>{m.disponibles} disponibles · Sección {m.sección}</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  {done ? (
                    <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--verde-lt)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Icon name="check" size={16} color="var(--verde-mid)" sw={2.5}/>
                    </div>
                  ) : (
                    <>
                      <div style={{ fontFamily:'var(--mono)', fontSize:'.88rem', fontWeight:700, color:m.color }}>${m.precio}</div>
                      <div style={{ fontSize:'.6rem', color:'var(--txt3)' }}>{m.precioPts} pts</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Purchased section */}
      {purchased.length > 0 && (
        <div style={{ marginTop:20 }}>
          <div className="sec-lbl">Tu colección ({purchased.length})</div>
          <div style={{ background:'var(--verde-lt)', border:'1px solid rgba(0,185,107,.2)', borderRadius:'var(--r)', padding:'14px 16px', fontSize:'.78rem', color:'var(--verde-mid)', fontWeight:600 }}>
            ✓ Tus momentos están guardados en tu perfil. El clip estará disponible en 24 hrs.
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes fadeUp  { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}
