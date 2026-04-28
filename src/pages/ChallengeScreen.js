// src/pages/ChallengeScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { useApp, CHALLENGES } from '../context/AppContext';
import { scoreColor } from '../components/FanScoreGauge';
import Icon from '../components/Icons';

function LiveChallenge({ ch, onComplete }) {
  const [state,    setState]    = useState('idle');
  const [timeLeft, setTimeLeft] = useState(ch.duration);
  const [holdPct,  setHoldPct]  = useState(0);
  const [holding,  setHolding]  = useState(false);
  const ivRef = useRef(null);
  const holdRef = useRef(null);
  const holdT  = useRef(null);

  useEffect(() => {
    if (state !== 'active') return;
    ivRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(ivRef.current); setState('done'); onComplete(ch.reward); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(ivRef.current);
  }, [state]); // eslint-disable-line

  const startHold = () => {
    if (state !== 'active') return;
    setHolding(true); holdT.current = Date.now();
    holdRef.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - holdT.current) / 1800) * 100);
      setHoldPct(pct);
      if (pct >= 100) { clearInterval(holdRef.current); setState('done'); onComplete(ch.reward); }
    }, 30);
  };
  const endHold = () => { setHolding(false); setHoldPct(0); clearInterval(holdRef.current); };

  const pct    = timeLeft / ch.duration;
  const urgent = timeLeft < 8;
  const typeCol = ch.type === 'sound' ? 'var(--azul)' : ch.type === 'wave' ? 'var(--verde-mid)' : 'var(--ambar)';

  if (state === 'done') return (
    <div style={{ background:'var(--verde-lt)', borderRadius:'var(--r)', padding:'36px', textAlign:'center', border:'2px solid rgba(0,185,107,.2)', animation:'scalePop .4s cubic-bezier(.34,1.56,.64,1)' }}>
      <div style={{ width:64, height:64, borderRadius:'50%', background:'var(--verde)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px', boxShadow:'0 6px 20px rgba(0,185,107,.3)' }}>
        <Icon name="trophy" size={28} color="#fff" sw={2.2}/>
      </div>
      <div style={{ fontWeight:800, fontSize:'1.6rem', color:'var(--verde-mid)', letterSpacing:'-.02em', marginBottom:4 }}>+{ch.reward} pts</div>
      <div style={{ fontSize:'.82rem', color:'var(--txt2)' }}>Reto completado · Tu sección ganó puntos</div>
    </div>
  );

  return (
    <div className="card" style={{ overflow:'hidden', border:`1px solid ${urgent?'rgba(232,35,58,.35)':'var(--border)'}` }}>
      {/* Timer bar */}
      <div style={{ height:4, background:'var(--bg2)' }}>
        <div style={{ height:'100%', width:`${pct*100}%`, background: urgent ? 'var(--rojo)' : typeCol, transition:'width 1s linear', borderRadius:'0 3px 3px 0' }}/>
      </div>
      <div style={{ padding:'22px 20px' }}>
        {/* Header row */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
          <span className={`pill ${urgent?'pill-rojo':'pill-azul'}`}>RETO ACTIVO</span>
          <div style={{ fontFamily:'var(--mono)', fontSize:'2rem', fontWeight:700, lineHeight:1, color: urgent?'var(--rojo)':'var(--txt)', animation: urgent?'countdown-urgent .5s ease-in-out infinite':'none' }}>
            {state==='idle' ? ch.duration : timeLeft}s
          </div>
        </div>

        {/* Challenge info */}
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:18 }}>
          <div style={{ width:54, height:54, borderRadius:16, background:`${typeCol}12`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, border:`1px solid ${typeCol}25` }}>
            <Icon name={ch.type==='sound'?'mic':ch.type==='wave'?'wave':'sound'} size={26} color={typeCol} sw={2}/>
          </div>
          <div>
            <div style={{ fontWeight:800, fontSize:'1.15rem', color:'var(--txt)', letterSpacing:'-.02em', marginBottom:4 }}>{ch.title}</div>
            <div style={{ fontSize:'.78rem', color:'var(--txt2)', lineHeight:1.55 }}>{ch.desc}</div>
          </div>
        </div>

        {/* Reward badge */}
        <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:20, padding:'10px 14px', background:'var(--verde-lt)', borderRadius:12, border:'1px solid rgba(0,185,107,.15)' }}>
          <Icon name="bolt" size={14} color="var(--verde-mid)" sw={2.5}/>
          <span style={{ fontSize:'.8rem', fontWeight:700, color:'var(--verde-mid)' }}>+{ch.reward} FanPoints para tu sección</span>
        </div>

        {/* CTA */}
        {state === 'idle' ? (
          <button className="btn btn-azul btn-full" style={{ fontWeight:800, fontSize:'.9rem' }} onClick={() => setState('active')}>
            <Icon name="bolt" size={16} color="#fff" sw={2.5}/> Empezar reto
          </button>
        ) : (
          <div>
            <div style={{ position:'relative', display:'flex', justifyContent:'center', marginBottom:12 }}>
              <svg width={84} height={84} viewBox="0 0 84 84" style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)' }}>
                <circle cx="42" cy="42" r="38" fill="none" stroke="var(--bg2)" strokeWidth="4"/>
                <circle cx="42" cy="42" r="38" fill="none" stroke="var(--verde)" strokeWidth="4"
                  strokeDasharray={`${(holdPct/100)*239} 239`} strokeDashoffset="59.75" strokeLinecap="round"
                  style={{ transition:'stroke-dasharray .05s', filter:'drop-shadow(0 0 5px var(--verde))' }}/>
              </svg>
              <button
                onMouseDown={startHold} onMouseUp={endHold} onMouseLeave={endHold}
                onTouchStart={startHold} onTouchEnd={endHold}
                style={{ width:68, height:68, borderRadius:'50%', background:holding?'var(--verde)':'var(--surface)', border:`2px solid ${holding?'var(--verde)':'var(--border-md)'}`, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all .15s', boxShadow:holding?'0 4px 20px rgba(0,185,107,.3)':'var(--shadow-sm)', position:'relative', zIndex:1 }}
              >
                <Icon name="mic" size={26} color={holding?'#fff':'var(--txt3)'} sw={2}/>
              </button>
            </div>
            <div style={{ textAlign:'center', fontSize:'.72rem', color:'var(--txt3)', fontWeight:600 }}>
              {holding ? 'Sosteniendo...' : 'Mantén presionado para participar'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChallengeScreen() {
  const { chalIdx, addFanPts, showToast, sections } = useApp();
  const [completed, setCompleted] = useState([]);
  const ch = CHALLENGES[chalIdx];

  return (
    <div className="page">
      <div style={{ marginBottom:20 }}>
        <h1 className="page-title">Live Challenge</h1>
        <p className="page-sub">Participa y sube el FanScore de tu sección</p>
      </div>

      <LiveChallenge key={ch.id+chalIdx} ch={ch} onComplete={pts => { addFanPts(pts); setCompleted(p=>[...p,ch.id]); showToast(`+${pts} FanPoints ganados`,'success'); }}/>

      {/* Participation bars */}
      <div className="card card-p" style={{ marginTop:14 }}>
        <div className="sec-lbl">Participación en este reto</div>
        {[...sections].slice(0,4).map((s,i) => {
          const pct = 76 - i*13;
          return (
            <div key={s.id} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
              <span style={{ fontSize:'.72rem', fontWeight:700, width:96, color:i===0?'var(--verde-mid)':'var(--txt2)' }}>{s.name}</span>
              <div className="bar-track" style={{ flex:1 }}>
                <div className="bar-fill" style={{ width:`${pct}%`, background:i===0?'var(--verde)':scoreColor(s.score) }}/>
              </div>
              <span style={{ fontFamily:'var(--mono)', fontSize:'.7rem', fontWeight:700, width:32, textAlign:'right', color:i===0?'var(--verde-mid)':'var(--txt3)' }}>{pct}%</span>
            </div>
          );
        })}
      </div>

      {/* All challenges list */}
      <div style={{ marginTop:14 }}>
        <div className="sec-lbl">Todos los retos</div>
        {CHALLENGES.map(c => (
          <div key={c.id} className="card" style={{ padding:'14px 16px', marginBottom:8, display:'flex', alignItems:'center', gap:14, opacity:completed.includes(c.id)?.55:1 }}>
            <div style={{ width:42, height:42, borderRadius:12, background:'var(--azul-lt)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <Icon name={c.type==='sound'?'mic':c.type==='wave'?'wave':'sound'} size={20} color="var(--azul)" sw={2}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:'.88rem', marginBottom:2 }}>{c.title}</div>
              <div style={{ fontSize:'.7rem', color:'var(--txt3)' }}>{c.desc}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontFamily:'var(--mono)', fontSize:'.82rem', fontWeight:700, color:'var(--azul)' }}>+{c.reward}</div>
              {completed.includes(c.id) && <div style={{ fontSize:'.6rem', color:'var(--verde-mid)', marginTop:2, fontWeight:700 }}>HECHO</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
