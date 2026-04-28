// src/pages/BlindScreen.js
import React,{useState,useEffect,useRef} from 'react';
import {useApp} from '../context/AppContext';
import Icon from '../components/Icons';

const TS={goal:{bg:'var(--verde-lt)',border:'var(--verde)',col:'var(--verde-mid)',lbl:'GOL'},danger:{bg:'var(--ambar-lt)',border:'var(--ambar)',col:'var(--ambar)',lbl:'PELIGRO'},card:{bg:'var(--rojo-lt)',border:'var(--rojo)',col:'var(--rojo)',lbl:'TARJETA'},play:{bg:'var(--azul-lt)',border:'var(--azul)',col:'var(--azul)',lbl:'JUGADA'}};
function speak(t){if(!('speechSynthesis' in window))return;const u=new SpeechSynthesisUtterance(t);u.lang='es-MX';u.rate=0.95;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}

export default function BlindScreen(){
  const {match,fanScore,sections,blindFeed,golEvent,goalProb,setScreen}=useApp();
  const [tts,setTts]=useState(false);
  const [fsize,setFsize]=useState('normal');
  const prevLen=useRef(blindFeed.length);
  const fsMap={normal:'.92rem',large:'1.06rem',xl:'1.22rem'};
  useEffect(()=>{if(!tts)return;if(blindFeed.length>prevLen.current)speak(blindFeed[0].msg);prevLen.current=blindFeed.length;},[blindFeed,tts]);
  useEffect(()=>{if(golEvent&&tts)speak('GOOOL. El equipo local anota.');},[golEvent,tts]);
  return(
    <div className="page">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:18}}>
        <div><h1 className="page-title">Partido en Vivo</h1><p className="page-sub">Narración accesible · Texto completo</p></div>
        <button onClick={()=>setScreen('profile')} style={{border:'1px solid var(--border)',background:'var(--surface)',borderRadius:10,padding:'6px 10px',cursor:'pointer',display:'flex',alignItems:'center',gap:5,color:'var(--txt2)',fontFamily:'var(--font)',fontWeight:700,fontSize:'.65rem',boxShadow:'var(--shadow-sm)'}}><Icon name="arrowL" size={13} color="var(--txt2)" sw={2}/>Volver</button>
      </div>
      {/* Scoreboard */}
      <div style={{background:'var(--txt)',borderRadius:'var(--r)',padding:'24px',marginBottom:14,textAlign:'center',boxShadow:'0 8px 32px rgba(11,20,55,.18)'}}>
        <div style={{fontSize:'.62rem',fontWeight:700,letterSpacing:'.16em',color:'rgba(255,255,255,.4)',textTransform:'uppercase',marginBottom:14}}>MARCADOR · MINUTO {match.min}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:28}}>
          <div style={{textAlign:'center'}}><div style={{fontFamily:'var(--mono)',fontSize:'4rem',fontWeight:700,color:'#fff',lineHeight:1}}>{match.home}</div><div style={{fontSize:'.7rem',color:'rgba(255,255,255,.4)',marginTop:5,fontWeight:700,textTransform:'uppercase',letterSpacing:'.1em'}}>Local</div></div>
          <div style={{fontSize:'1.5rem',color:'rgba(255,255,255,.2)',fontWeight:300}}>—</div>
          <div style={{textAlign:'center'}}><div style={{fontFamily:'var(--mono)',fontSize:'4rem',fontWeight:700,color:'#fff',lineHeight:1}}>{match.away}</div><div style={{fontSize:'.7rem',color:'rgba(255,255,255,.4)',marginTop:5,fontWeight:700,textTransform:'uppercase',letterSpacing:'.1em'}}>Visita</div></div>
        </div>
        <div style={{marginTop:14,display:'inline-flex',alignItems:'center',gap:8,background:goalProb>65?'rgba(232,35,58,.15)':'rgba(26,86,232,.15)',padding:'5px 14px',borderRadius:100}}>
          <span style={{fontSize:'.68rem',color:'rgba(255,255,255,.5)'}}>Prob. gol:</span>
          <span style={{fontFamily:'var(--mono)',fontSize:'.82rem',fontWeight:700,color:goalProb>65?'var(--rojo)':'var(--azul)'}}>{Math.round(goalProb)}%</span>
        </div>
      </div>
      {golEvent&&<div style={{background:'var(--verde)',borderRadius:'var(--r)',padding:'20px',marginBottom:14,textAlign:'center',animation:'scalePop .5s cubic-bezier(.34,1.56,.64,1)',boxShadow:'0 6px 20px rgba(0,185,107,.3)'}}><div style={{fontWeight:800,fontSize:'2.2rem',color:'#fff',letterSpacing:'-.02em',marginBottom:4}}>G O L</div><div style={{fontSize:'.9rem',color:'rgba(255,255,255,.8)'}}>El equipo local ha anotado. Minuto {match.min}.</div></div>}
      {/* Controls */}
      <div style={{display:'flex',gap:10,marginBottom:14}}>
        <div className="card card-p" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',alignItems:'center',gap:8}}><Icon name="sound" size={17} color={tts?'var(--verde-mid)':'var(--txt3)'} sw={1.8}/><span style={{fontWeight:700,fontSize:'.8rem'}}>Voz</span></div>
          <button className={`tog ${tts?'on':''}`} onClick={()=>setTts(v=>!v)}><div className="tog-thumb"/></button>
        </div>
        <div className="card" style={{padding:'10px',display:'flex',gap:4}}>
          {[['normal','A'],['large','A'],['xl','A']].map(([s,l],i)=>(
            <button key={s} onClick={()=>setFsize(s)} style={{width:32,height:32,borderRadius:8,border:'none',cursor:'pointer',background:fsize===s?'var(--bg2)':'transparent',color:fsize===s?'var(--txt)':'var(--txt3)',fontFamily:'var(--font)',fontWeight:700,fontSize:['.75rem','1rem','1.2rem'][i]}}>{l}</button>
          ))}
        </div>
      </div>
      <div className="sec-lbl">Narración en tiempo real</div>
      <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:14}}>
        {blindFeed.map((ev,i)=>{
          const s=TS[ev.type]||TS.play;
          return(<div key={i} style={{background:i===0?s.bg:'var(--surface)',border:`1px solid ${i===0?s.border:'var(--border)'}`,borderLeft:`3px solid ${s.border}`,borderRadius:'var(--r-sm)',padding:'14px 16px',animation:i===0?'fadeUp .35s ease':'none',boxShadow:i===0?'var(--shadow-sm)':'none'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:7}}><span style={{fontSize:'.6rem',fontWeight:800,letterSpacing:'.1em',color:s.col}}>{s.lbl}</span><span style={{fontFamily:'var(--mono)',fontSize:'.65rem',color:'var(--txt3)'}}>{ev.t}</span></div>
            <p style={{fontSize:fsMap[fsize],lineHeight:1.7,color:i===0?s.col:'var(--txt2)',fontWeight:i===0?600:400,margin:0}}>{ev.msg}</p>
            {i===0&&tts&&<button onClick={()=>speak(ev.msg)} style={{marginTop:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',gap:5,color:s.col,fontSize:'.68rem',fontWeight:700,padding:0}}><Icon name="sound" size={13} color={s.col} sw={2}/>Repetir</button>}
          </div>);
        })}
      </div>
      <div className="sec-lbl">Sección más activa</div>
      <div className="card card-p">
        {[...sections].sort((a,b)=>b.score-a.score).slice(0,3).map((s,i)=>(
          <div key={s.id} style={{display:'flex',alignItems:'center',gap:12,marginBottom:i<2?12:0}}>
            <div style={{fontFamily:'var(--mono)',fontSize:'.85rem',fontWeight:700,width:24,color:'var(--txt3)'}}>#{i+1}</div>
            <div style={{flex:1,fontWeight:700,fontSize:fsMap[fsize]}}>{s.name}</div>
            <div style={{fontFamily:'var(--mono)',fontWeight:700,fontSize:'.88rem',color:i===0?'var(--verde-mid)':'var(--txt2)'}}>{Math.round(s.score)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
