// src/pages/GreenScreen.js
import React from 'react';
import {useApp,GREEN_ACTIONS} from '../context/AppContext';
import Icon from '../components/Icons';

const LEVELS=[{label:'Seedling',min:0,col:'#00B96B'},{label:'Eco Fan',min:100,col:'#009055'},{label:'Green Star',min:300,col:'#007040'},{label:'Eco Legend',min:600,col:'#004D2A'}];
const ICONS=['recycle','compass','leaf','nfc'];
function getLevel(p){let l=LEVELS[0];for(const x of LEVELS)if(p>=x.min)l=x;return l;}
function getNext(p){for(const x of LEVELS)if(p<x.min)return x;return null;}

export default function GreenScreen(){
  const {greenPts,completedGreen,doGreenAction,greenCollective}=useApp();
  const GREEN_GOAL=5000;
  const colPct=Math.min(100,Math.round((greenCollective/GREEN_GOAL)*100));
  const level=getLevel(greenPts),next=getNext(greenPts);
  const lvIdx=LEVELS.indexOf(level);
  const pct=next?Math.min(100,((greenPts-LEVELS[lvIdx].min)/(next.min-LEVELS[lvIdx].min))*100):100;
  return(
    <div className="page">
      <div style={{marginBottom:18}}><h1 className="page-title">FanGreen</h1><p className="page-sub">Gana puntos siendo sustentable en el estadio</p></div>
      {/* Collective goal */}
      <div style={{background:'linear-gradient(145deg,#064E28,#0A7040)',borderRadius:'var(--r)',padding:'16px 20px',marginBottom:14,boxShadow:'0 8px 28px rgba(0,112,64,.18)'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
          <div>
            <div style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'.1em',color:'rgba(255,255,255,.45)',textTransform:'uppercase',marginBottom:4}}>META COLECTIVA DEL ESTADIO</div>
            <div style={{fontFamily:'var(--mono)',fontSize:'1.6rem',fontWeight:700,color:'#fff',lineHeight:1}}>{greenCollective.toLocaleString()}<span style={{fontSize:'.85rem',color:'rgba(255,255,255,.4)',fontWeight:400}}> / {GREEN_GOAL.toLocaleString()} pts</span></div>
          </div>
          <div style={{background:'rgba(255,255,255,.1)',borderRadius:10,padding:'8px 12px',textAlign:'center'}}>
            <div style={{fontFamily:'var(--mono)',fontSize:'1.3rem',fontWeight:700,color:'#fff'}}>{colPct}%</div>
            <div style={{fontSize:'.58rem',color:'rgba(255,255,255,.5)'}}>alcanzado</div>
          </div>
        </div>
        <div style={{height:8,background:'rgba(255,255,255,.15)',borderRadius:4,overflow:'hidden',marginBottom:6}}>
          <div style={{height:'100%',width:`${colPct}%`,background:'#fff',borderRadius:4,transition:'width 1s'}}/>
        </div>
        <div style={{fontSize:'.68rem',color:'rgba(255,255,255,.55)'}}>
          {colPct>=100 ? '🌳 ¡Meta alcanzada! Hoy plantamos 10 árboles en el Bosque Urbano GDL.' : `Al llegar a la meta, Fan-dium dona al Bosque Urbano GDL 🌿`}
        </div>
      </div>
      {/* Transport incentive banner — section 3.3 proposal */}
      <div style={{background:'rgba(0,185,107,.08)',border:'1px solid rgba(0,185,107,.2)',borderRadius:14,padding:'12px 16px',marginBottom:14,display:'flex',gap:10,alignItems:'flex-start'}}>
        <span style={{fontSize:'1.2rem'}}>🚌</span>
        <div>
          <div style={{fontSize:'.7rem',fontWeight:800,color:'var(--verde-mid)',marginBottom:2}}>¿Llegaste en transporte público?</div>
          <div style={{fontSize:'.68rem',color:'var(--txt2)',lineHeight:1.55}}>Escanea tu boleto del tren ligero o BRT y recibe <strong>+50 FanPoints</strong> automáticamente. Convenio con Siteur GDL.</div>
          <button style={{marginTop:8,background:'var(--verde)',color:'#fff',border:'none',borderRadius:8,padding:'7px 14px',fontSize:'.7rem',fontWeight:700,cursor:'pointer'}}>Escanear boleto +50pts</button>
        </div>
      </div>
      {/* Score hero */}
      <div style={{background:'linear-gradient(145deg,#064E28,#0A7040)',borderRadius:'var(--r)',padding:'24px 20px',marginBottom:16,boxShadow:'0 8px 32px rgba(0,112,64,.2)',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:-40,right:-40,width:140,height:140,borderRadius:'50%',background:'rgba(255,255,255,.05)'}}/>
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:12}}>
          <div style={{width:44,height:44,borderRadius:14,background:'rgba(255,255,255,.1)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name="leaf" size={22} color="#fff" sw={2}/></div>
          <div><div style={{fontSize:'.58rem',fontWeight:700,letterSpacing:'.12em',color:'rgba(255,255,255,.5)',textTransform:'uppercase',marginBottom:2}}>NIVEL</div><div style={{fontWeight:800,fontSize:'1.1rem',color:'#fff'}}>{level.label}</div></div>
        </div>
        <div style={{display:'flex',alignItems:'baseline',gap:8,marginBottom:14}}><span style={{fontFamily:'var(--mono)',fontSize:'3rem',fontWeight:700,color:'#fff',lineHeight:1}}>{greenPts}</span><span style={{fontSize:'.85rem',color:'rgba(255,255,255,.45)'}}>PTS</span></div>
        {next&&(<><div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}><span style={{fontSize:'.65rem',color:'rgba(255,255,255,.5)',fontWeight:600}}>Próximo: {next.label}</span><span style={{fontSize:'.65rem',color:'rgba(255,255,255,.5)',fontFamily:'var(--mono)'}}>{next.min-greenPts} pts</span></div><div style={{height:6,background:'rgba(255,255,255,.15)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:`${pct}%`,background:'#fff',borderRadius:3}}/></div></>)}
      </div>
      {/* ── Water sensor / huella hídrica ── */}
      <div style={{background:'rgba(26,86,232,.06)',border:'1px solid rgba(26,86,232,.15)',borderRadius:14,padding:'14px 16px',marginBottom:14}}>
        <div style={{fontSize:'.62rem',fontWeight:800,color:'var(--azul)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:10}}>💧 Huella Hídrica · Tiempo Real</div>
        <div style={{display:'flex',gap:8,marginBottom:10}}>
          {[{zone:'Norte',l:420,target:600},{zone:'Sur',l:580,target:600},{zone:'VIP',l:210,target:400}].map(z=>{
            const pct=Math.round((z.l/z.target)*100);
            const col=pct>90?'var(--rojo)':pct>70?'var(--ambar)':'var(--azul)';
            return(<div key={z.zone} style={{flex:1,background:'var(--bg)',borderRadius:10,padding:'10px 8px',textAlign:'center',border:'1px solid var(--border)'}}>
              <div style={{fontFamily:'var(--mono)',fontSize:'1.05rem',fontWeight:700,color:col,lineHeight:1}}>{z.l}<span style={{fontSize:'.52rem',fontWeight:400,color:'var(--txt3)'}}>L</span></div>
              <div style={{fontSize:'.58rem',color:'var(--txt3)',marginTop:2}}>Zona {z.zone}</div>
              <div style={{height:3,background:'var(--bg2)',borderRadius:2,marginTop:5,overflow:'hidden'}}><div style={{height:'100%',width:`${pct}%`,background:col,borderRadius:2}}/></div>
            </div>);
          })}
        </div>
        <div style={{fontSize:'.68rem',color:'var(--txt3)',lineHeight:1.55}}>Sensores en sanitarios miden consumo por zona en tiempo real. Reporte de sustentabilidad generado automáticamente.</div>
      </div>
      {/* ── Recycling leaderboard by section ── */}
      <div style={{background:'rgba(0,185,107,.06)',border:'1px solid rgba(0,185,107,.15)',borderRadius:14,padding:'14px 16px',marginBottom:14}}>
        <div style={{fontSize:'.62rem',fontWeight:800,color:'var(--verde-mid)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:10}}>♻️ Reciclaje por Sección — Partido</div>
        {[{n:'Norte Brava',kg:84,win:true},{n:'Sur Fiel',kg:67,win:false},{n:'Este Premium',kg:59,win:false},{n:'VIP Central',kg:31,win:false}].map((s,i)=>(
          <div key={s.n} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
            <span style={{fontSize:'.7rem',fontFamily:'var(--mono)',width:20,textAlign:'center',color:s.win?'var(--verde-mid)':'var(--txt3)'}}>{s.win?'🏆':`#${i+1}`}</span>
            <span style={{fontSize:'.75rem',fontWeight:700,flex:1}}>{s.n}</span>
            <div className="bar-track" style={{width:70}}><div className="bar-fill" style={{width:`${Math.round(s.kg/84*100)}%`,background:s.win?'var(--verde-mid)':'var(--border-md)'}}/></div>
            <span style={{fontFamily:'var(--mono)',fontSize:'.7rem',fontWeight:700,color:s.win?'var(--verde-mid)':'var(--txt3)',minWidth:38,textAlign:'right'}}>{s.kg} kg</span>
          </div>
        ))}
        <div style={{marginTop:6,fontSize:'.67rem',color:'var(--txt3)'}}>🌿 Sección con mayor tasa de reciclaje gana <strong>puntos bonus</strong> al final del partido.</div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
        <div className="sec-lbl" style={{marginBottom:0}}>Acciones de hoy</div>
        <span style={{fontSize:'.6rem',fontWeight:700,color:'var(--verde-mid)',background:'var(--verde-lt)',borderRadius:6,padding:'3px 8px',border:'1px solid rgba(0,185,107,.2)'}}>🌿 Partner Verde</span>
      </div>
      {GREEN_ACTIONS.map((a,i)=>{
        const done=completedGreen.includes(a.id);
        return(<div key={a.id} className="card card-p" style={{marginBottom:8,display:'flex',alignItems:'center',gap:14,opacity:done?.65:1}}>
          <div style={{width:44,height:44,borderRadius:12,background:done?'var(--verde-lt)':'var(--bg2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            {done?<Icon name="check" size={20} color="var(--verde-mid)" sw={2.5}/>:<Icon name={ICONS[i]||'leaf'} size={20} color="var(--txt2)" sw={1.8}/>}
          </div>
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:'.88rem',marginBottom:2}}>{a.title}</div><div style={{fontSize:'.7rem',color:'var(--txt3)'}}>{a.desc}</div></div>
          <div style={{textAlign:'right',flexShrink:0}}><div style={{fontFamily:'var(--mono)',fontSize:'.85rem',fontWeight:700,color:'var(--verde-mid)',marginBottom:6}}>+{a.pts}</div><button className={`btn btn-sm ${done?'btn-ghost':'btn-verde'}`} disabled={done} onClick={()=>doGreenAction(a.id)} style={{minWidth:80}}>{done?'Hecho':'Registrar'}</button></div>
        </div>);
      })}
    </div>
  );
}
