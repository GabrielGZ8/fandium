// src/pages/HomeScreen.js
import React from 'react';
import { useApp } from '../context/AppContext';
import FanScoreGauge, { scoreColor } from '../components/FanScoreGauge';
import Icon from '../components/Icons';

export default function HomeScreen() {
  const { fanScore, prevScore, match, sections, setScreen, golEvent, goalProb } = useApp();
  const up  = fanScore >= prevScore;
  const col = scoreColor(fanScore);

  return (
    <div className="page">
      {/* GOL OVERLAY */}
      {golEvent && (
        <div style={{ position:'fixed', inset:0, zIndex:800, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(232,35,58,.08)', backdropFilter:'blur(10px)', animation:'fadeIn .3s' }}>
          <div style={{ background:'#fff', borderRadius:28, padding:'40px 52px', textAlign:'center', animation:'scalePop .5s cubic-bezier(.34,1.56,.64,1)', border:'2px solid var(--rojo-lt)', boxShadow:'0 0 60px rgba(232,35,58,.2), 0 20px 60px rgba(11,20,55,.1)' }}>
            <div style={{ fontSize:'2.6rem', marginBottom:10 }}>⚽</div>
            <div style={{ fontWeight:800, fontSize:'2.4rem', color:'var(--rojo)', letterSpacing:'-.02em', marginBottom:6 }}>G O L</div>
            <div style={{ fontSize:'.95rem', color:'var(--txt2)', marginBottom:12 }}>Ramírez — {match.min}'</div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'var(--verde-lt)', borderRadius:100, padding:'7px 18px' }}>
              <Icon name="bolt" size={14} color="var(--verde-mid)" sw={2.5}/>
              <span style={{ fontFamily:'var(--mono)', fontSize:'.85rem', fontWeight:700, color:'var(--verde-mid)' }}>+22 FanScore</span>
            </div>
          </div>
        </div>
      )}

      {/* ── LIVE MATCH CARD ── */}
      <div style={{ background:'var(--txt)', borderRadius:'var(--r)', marginBottom:14, overflow:'hidden', position:'relative', boxShadow:'0 8px 32px rgba(11,20,55,.18)' }}>
        {/* Color accent top */}
        <div style={{ height:3, background:`linear-gradient(90deg, ${col}, var(--rojo))` }}/>
        <div style={{ padding:'20px' }}>
          {/* Live badge */}
          <div style={{ display:'flex', justifyContent:'center', marginBottom:16 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:7, background:'rgba(232,35,58,.15)', border:'1px solid rgba(232,35,58,.3)', borderRadius:100, padding:'5px 14px' }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--rojo)', animation:'pulse-dot 1.2s ease-in-out infinite', boxShadow:'0 0 8px var(--rojo)' }}/>
              <span style={{ fontSize:'.65rem', fontWeight:700, letterSpacing:'.1em', color:'var(--rojo)' }}>EN VIVO</span>
              <span style={{ fontSize:'.65rem', fontWeight:700, color:'rgba(255,255,255,.5)', fontFamily:'var(--mono)' }}>{match.min}'</span>
            </div>
          </div>
          {/* Score */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <div style={{ textAlign:'center', flex:1 }}>
              <div style={{ fontSize:'.58rem', fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.4)', textTransform:'uppercase', marginBottom:6 }}>LOCAL</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'3.6rem', fontWeight:700, lineHeight:1, color:'#fff' }}>{match.home}</div>
            </div>
            <div style={{ textAlign:'center', padding:'0 16px' }}>
              <div style={{ width:1, height:36, background:'rgba(255,255,255,.12)', margin:'0 auto 8px' }}/>
              <div style={{ fontSize:'.72rem', fontWeight:600, color:'rgba(255,255,255,.35)' }}>VS</div>
              <div style={{ width:1, height:36, background:'rgba(255,255,255,.12)', margin:'8px auto 0' }}/>
            </div>
            <div style={{ textAlign:'center', flex:1 }}>
              <div style={{ fontSize:'.58rem', fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.4)', textTransform:'uppercase', marginBottom:6 }}>VISITA</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'3.6rem', fontWeight:700, lineHeight:1, color:'#fff' }}>{match.away}</div>
            </div>
          </div>
          {/* Goal probability */}
          <div style={{ background:'rgba(255,255,255,.06)', borderRadius:12, padding:'12px 14px', border:'1px solid rgba(255,255,255,.1)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
              <span style={{ fontSize:'.62rem', fontWeight:700, letterSpacing:'.1em', color:'rgba(255,255,255,.45)', textTransform:'uppercase' }}>Probabilidad de gol</span>
              <span style={{ fontFamily:'var(--mono)', fontSize:'.78rem', fontWeight:700, color: goalProb > 65 ? 'var(--rojo)' : goalProb > 40 ? 'var(--ambar)' : 'var(--verde)' }}>{Math.round(goalProb)}%</span>
            </div>
            <div style={{ height:5, background:'rgba(255,255,255,.1)', borderRadius:3, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${goalProb}%`, background: goalProb > 65 ? 'var(--rojo)' : goalProb > 40 ? 'var(--ambar)' : 'var(--verde)', borderRadius:3, transition:'width .9s cubic-bezier(.4,0,.2,1)' }}/>
            </div>
          </div>
        </div>
      </div>

      {/* ── FANSCORE GAUGE ── */}
      <div className="card card-p" style={{ marginBottom:14, textAlign:'center', position:'relative', overflow:'hidden' }}>
        {/* Background color wash */}
        <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:200, height:200, borderRadius:'50%', background:`radial-gradient(circle, ${col}08 0%, transparent 70%)`, pointerEvents:'none' }}/>
        <div style={{ display:'flex', justifyContent:'center' }}>
          <FanScoreGauge score={fanScore} size={196}/>
        </div>
        <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:8, flexWrap:'wrap' }}>
          <span className={`pill ${up ? 'pill-verde' : 'pill-rojo'}`}>
            {up ? '↗ Subiendo' : '↘ Bajando'}
          </span>
          <span className="pill pill-azul">
            {[...sections].sort((a,b) => b.score-a.score)[0]?.name || 'Norte'} lidera
          </span>
        </div>
      </div>

      {/* ── FANPOINTS CURRENCY BANNER ── */}
      <div style={{ background:'linear-gradient(135deg, var(--azul), var(--violeta))', borderRadius:'var(--r)', padding:'14px 18px', marginBottom:14, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:'.55rem', fontWeight:700, letterSpacing:'.12em', color:'rgba(255,255,255,.5)', textTransform:'uppercase', marginBottom:3 }}>TUS FANPOINTS</div>
          <div style={{ fontFamily:'var(--mono)', fontSize:'1.6rem', fontWeight:700, color:'#fff', lineHeight:1 }}>5,420</div>
          <div style={{ fontSize:'.62rem', color:'rgba(255,255,255,.55)', marginTop:3 }}>Usa tus puntos en tienda · Momentos</div>
        </div>
        <button onClick={() => setScreen('momentos')} style={{ background:'rgba(255,255,255,.15)', border:'1px solid rgba(255,255,255,.25)', borderRadius:12, padding:'10px 14px', color:'#fff', fontWeight:700, fontSize:'.72rem', cursor:'pointer' }}>
          🎬 Momentos
        </button>
      </div>

      {/* ── QUICK ACTIONS ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
        {[
          { icon:'bolt',   label:'Live Challenge',  sublabel:'Participa ahora',   screen:'challenge',  col:'var(--azul)',     bg:'var(--azul-lt)',        border:'rgba(26,86,232,.15)'   },
          { icon:'trophy', label:'Ranking',          sublabel:'Tu sección: #1',    screen:'ranking',    col:'var(--ambar)',    bg:'var(--ambar-lt)',       border:'rgba(245,158,11,.2)'   },
          { icon:'store',  label:'Pedir al asiento', sublabel:'9–13 min',          screen:'store',      col:'var(--verde-mid)',bg:'var(--verde-lt)',       border:'rgba(0,185,107,.15)'   },
          { icon:'map',    label:'Mapa del estadio', sublabel:'Saturación live',   screen:'map',        col:'var(--rojo)',     bg:'var(--rojo-lt)',        border:'rgba(232,35,58,.12)'   },
          { icon:'nfc',    label:'Smart Entry',      sublabel:'Puertas en vivo',   screen:'smartentry', col:'var(--violeta)',  bg:'rgba(127,119,221,.08)', border:'rgba(127,119,221,.2)'  },
          { icon:'star',   label:'Fan Insights',     sublabel:'Stats del partido', screen:'insights',   col:'var(--ambar)',    bg:'var(--ambar-lt)',       border:'rgba(245,158,11,.15)'  },
          { icon:'leaf',   label:'FanGreen',         sublabel:'Sé sustentable',    screen:'green',      col:'#639922',        bg:'rgba(99,153,34,.08)',   border:'rgba(99,153,34,.2)'    },
          { icon:'mic',    label:'Asistente IA',     sublabel:'Pregúntame',        screen:'assistant',  col:'var(--txt)',      bg:'var(--bg2)',            border:'var(--border)'         },
          { icon:'star',   label:'Momentos',         sublabel:'Coleccionables',    screen:'momentos',   col:'var(--violeta)',  bg:'rgba(124,58,237,.08)', border:'rgba(124,58,237,.2)'   },
        ].map(item => (
          <button key={item.screen} onClick={() => setScreen(item.screen)}
            style={{ background:item.bg, border:`1px solid ${item.border}`, borderRadius:'var(--r)', padding:'16px 14px', textAlign:'left', cursor:'pointer', transition:'transform .12s, box-shadow .15s', boxShadow:'var(--shadow-sm)' }}
            onMouseDown={e => e.currentTarget.style.transform='scale(.96)'}
            onMouseUp={e => e.currentTarget.style.transform='scale(1)'}
            onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
          >
            <div style={{ width:36, height:36, borderRadius:10, background:`${item.col}15`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:10 }}>
              <Icon name={item.icon} size={20} color={item.col} sw={2}/>
            </div>
            <div style={{ fontSize:'.78rem', fontWeight:800, color:item.col, marginBottom:2 }}>{item.label}</div>
            <div style={{ fontSize:'.65rem', color:'var(--txt3)', fontWeight:500 }}>{item.sublabel}</div>
          </button>
        ))}
      </div>

      {/* ── SECTION LEADERBOARD ── */}
      <div className="card card-p" style={{ marginBottom:14 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <div className="sec-lbl" style={{ marginBottom:0 }}>FanScore por sección</div>
          <button onClick={() => setScreen('ranking')} style={{ border:'none', background:'none', cursor:'pointer', fontSize:'.68rem', fontWeight:700, color:'var(--azul)', display:'flex', alignItems:'center', gap:3 }}>
            Ver ranking <Icon name="arrow" size={12} color="var(--azul)" sw={2.5}/>
          </button>
        </div>
        {[...sections].slice(0, 4).map((s, i) => {
          const c = scoreColor(s.score);
          const isTop = i === 0;
          return (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10, padding: isTop ? '8px 10px' : '0', background: isTop ? `${c}08` : 'transparent', borderRadius: isTop ? 10 : 0, border: isTop ? `1px solid ${c}20` : 'none' }}>
              <span style={{ fontFamily:'var(--mono)', fontSize:'.65rem', fontWeight:700, color:'var(--txt3)', width:18 }}>#{i+1}</span>
              <span style={{ fontSize:'.75rem', fontWeight:600, flex:1, color: isTop ? 'var(--txt)' : 'var(--txt2)' }}>{s.name}</span>
              <div className="bar-track" style={{ width:80 }}>
                <div className="bar-fill" style={{ width:`${s.score}%`, background:c }}/>
              </div>
              <span style={{ fontFamily:'var(--mono)', fontSize:'.7rem', fontWeight:700, color:c, width:28, textAlign:'right' }}>{Math.round(s.score)}</span>
            </div>
          );
        })}
      </div>

      {/* ── NFC WRISTBAND + HAPTIC BANNER ── */}
      <div style={{ background:'linear-gradient(135deg,rgba(127,119,221,.12),rgba(26,86,232,.08))', border:'1px solid rgba(127,119,221,.25)', borderRadius:'var(--r)', padding:'14px 16px', marginBottom:14, display:'flex', gap:12, alignItems:'flex-start' }}>
        <div style={{ fontSize:'1.4rem', flexShrink:0 }}>📳</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:'.68rem', fontWeight:800, color:'var(--violeta)', marginBottom:3 }}>Pulsera NFC activa · Haptic Goals</div>
          <div style={{ fontSize:'.68rem', color:'var(--txt3)', lineHeight:1.55, marginBottom:8 }}>
            Tu pulsera vibrará en momentos clave — gol, tarjeta, penalti. También puedes usarla para pagar sin teléfono.
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <span style={{ background:'rgba(0,185,107,.12)', borderRadius:8, padding:'4px 10px', fontSize:'.62rem', fontWeight:700, color:'var(--verde-mid)', border:'1px solid rgba(0,185,107,.2)' }}>✅ Vinculada</span>
            <span style={{ background:'rgba(127,119,221,.1)', borderRadius:8, padding:'4px 10px', fontSize:'.62rem', fontWeight:700, color:'var(--violeta)', border:'1px solid rgba(127,119,221,.2)' }}>⚡ Haptic ON</span>
          </div>
        </div>
      </div>

      {/* ── BOTTOM SHORTCUTS ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
        {[
          { icon:'leaf',   label:'FanGreen', sub:'340 pts', screen:'green',    col:'var(--verde-mid)' },
          { icon:'ticket', label:'Mi Ticket', sub:'A-12 · 204B', screen:'ticket', col:'var(--azul)' },
          { icon:'bolt',   label:'Momentos',  sub:'3 nuevos',   screen:'momentos', col:'var(--violeta)' },
        ].map(item => (
          <button key={item.screen} onClick={() => setScreen(item.screen)}
            style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r)', padding:'14px 16px', display:'flex', alignItems:'center', gap:10, cursor:'pointer', boxShadow:'var(--shadow-sm)', transition:'box-shadow .15s' }}>
            <div style={{ width:38, height:38, borderRadius:11, background:`${item.col}12`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <Icon name={item.icon} size={19} color={item.col} sw={2}/>
            </div>
            <div style={{ textAlign:'left' }}>
              <div style={{ fontSize:'.8rem', fontWeight:700, color:'var(--txt)', marginBottom:1 }}>{item.label}</div>
              <div style={{ fontSize:'.65rem', color:'var(--txt3)' }}>{item.sub}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
