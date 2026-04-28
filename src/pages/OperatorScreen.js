// src/pages/OperatorScreen.js
import React,{useState,useEffect} from 'react';
import {useApp} from '../context/AppContext';
import {scoreColor,scoreLabel} from '../components/FanScoreGauge';
import Icon from '../components/Icons';

function buildHeat(){return Array.from({length:5},()=>Array.from({length:8},()=>Math.random()));}
function hc(v){return v>.75?'#E8233A':v>.55?'#F59E0B':v>.35?'#00B96B':'#009055';}

function Stat({label,value,sub,col}){
  return(
    <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,padding:'14px 16px',boxShadow:'var(--shadow-sm)'}}>
      <div style={{fontSize:'.58rem',fontWeight:700,letterSpacing:'.12em',color:'var(--txt3)',textTransform:'uppercase',marginBottom:6}}>{label}</div>
      <div style={{fontFamily:'var(--mono)',fontSize:'1.8rem',fontWeight:700,color:col||'var(--txt)',lineHeight:1}}>{value}</div>
      {sub&&<div style={{fontSize:'.62rem',color:'var(--txt3)',marginTop:4}}>{sub}</div>}
    </div>
  );
}

export default function OperatorScreen(){
  const {fanScore,sections,opAlerts,logs,match,goalProb,setScreen,showToast}=useApp();
  const [heat,setHeat]=useState(()=>buildHeat());
  const [chartData]=useState(()=>Array.from({length:20},(_,i)=>60+Math.sin(i*.5)*15+Math.random()*10));
  const [tab,setTab]=useState('dash');
  useEffect(()=>{const iv=setInterval(()=>setHeat(buildHeat()),4000);return()=>clearInterval(iv);},[]);
  const col=scoreColor(fanScore);

  return(
    <div style={{minHeight:'100vh',background:'var(--bg)',color:'var(--txt)',fontFamily:'var(--font)'}}>
      {/* Header */}
      <div style={{background:'rgba(245,247,255,.95)',backdropFilter:'blur(20px)',borderBottom:'1px solid var(--border)',padding:'14px 16px',display:'flex',justifyContent:'space-between',alignItems:'center',position:'sticky',top:0,zIndex:100,boxShadow:'var(--shadow-sm)'}}>
        <div>
          <div style={{fontSize:'.58rem',fontWeight:700,letterSpacing:'.12em',color:'var(--txt3)',textTransform:'uppercase',marginBottom:3}}>PANEL OPERADOR</div>
          <div style={{fontWeight:800,fontSize:'1.15rem',color:'var(--txt)'}}>fan<span style={{color:col}}>dium</span> <span style={{color:'var(--txt3)',fontWeight:400,fontSize:'.9rem'}}>ops</span></div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:7,background:'var(--verde-lt)',border:'1px solid rgba(0,185,107,.2)',borderRadius:100,padding:'5px 12px'}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:'var(--verde)',animation:'pulse-dot 1.4s ease-in-out infinite'}}/>
            <span style={{fontSize:'.65rem',fontWeight:700,color:'var(--verde-mid)'}}>LIVE {match.min}'</span>
            <span style={{fontSize:'.65rem',color:'var(--txt3)',fontFamily:'var(--mono)'}}>{match.home}–{match.away}</span>
          </div>
          <button onClick={()=>setScreen('home')} style={{border:'1px solid var(--border-md)',background:'var(--surface)',color:'var(--txt2)',borderRadius:8,padding:'6px 12px',fontSize:'.68rem',fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:5,boxShadow:'var(--shadow-sm)'}}>
            <Icon name="user" size={12} color="var(--txt2)" sw={2}/>FAN VIEW
          </button>
        </div>
      </div>
      {/* Sub-tabs */}
      <div style={{display:'flex',gap:0,margin:'14px 16px 0',background:'var(--bg2)',padding:3,borderRadius:12}}>
        {[['dash','Dashboard'],['predictive','Predictivo'],['challenges','Retos'],['security','Seguridad']].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:'8px',borderRadius:9,border:'none',cursor:'pointer',fontFamily:'var(--font)',fontWeight:700,fontSize:'.72rem',background:tab===t?'#fff':'transparent',color:tab===t?'var(--txt)':'var(--txt3)',transition:'all .2s',boxShadow:tab===t?'var(--shadow-sm)':'none'}}>{l}</button>
        ))}
      </div>
      <div style={{padding:'14px 16px 40px'}}>
        {tab==='dash'&&(
          <>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:14}}>
              <Stat label="FanScore Global" value={fanScore} sub={scoreLabel(fanScore)} col={col}/>
              <Stat label="Prob. Gol" value={`${Math.round(goalProb)}%`} col={goalProb>70?'var(--rojo)':goalProb>50?'var(--ambar)':'var(--verde-mid)'}/>
            </div>
            {/* Sparkline */}
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">FanScore — últimos 20 ticks</div>
              <svg width="100%" height="68" viewBox={`0 0 ${(chartData.length-1)*10} 68`} preserveAspectRatio="none">
                <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={col} stopOpacity=".25"/><stop offset="100%" stopColor={col} stopOpacity="0"/></linearGradient></defs>
                <path d={`M${chartData.map((v,i)=>`${i*10},${68-(v/100*62)}`).join(' L')} L${(chartData.length-1)*10},68 L0,68 Z`} fill="url(#cg)"/>
                <polyline points={chartData.map((v,i)=>`${i*10},${68-(v/100*62)}`).join(' ')} fill="none" stroke={col} strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Zone scores */}
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">FanScore por zona</div>
              {[...sections].sort((a,b)=>b.score-a.score).map(s=>{
                const c=scoreColor(s.score);
                return(<div key={s.id} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                  <span style={{fontSize:'.7rem',fontWeight:700,width:90,color:'var(--txt2)'}}>{s.name}</span>
                  <div className="bar-track" style={{flex:1}}><div className="bar-fill" style={{width:`${s.score}%`,background:c}}/></div>
                  <span style={{fontFamily:'var(--mono)',fontSize:'.7rem',fontWeight:700,color:c,width:26,textAlign:'right'}}>{Math.round(s.score)}</span>
                </div>);
              })}
            </div>
            {/* Heatmap */}
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">Heatmap — estadio</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(8,1fr)',gap:2,borderRadius:8,overflow:'hidden'}}>
                {heat.map((row,r)=>row.map((v,c)=><div key={`${r}-${c}`} style={{height:22,background:hc(v),transition:'background .8s',borderRadius:2}}/>))}
              </div>
              <div style={{display:'flex',gap:12,marginTop:8,justifyContent:'flex-end'}}>
                {[['#009055','Bajo'],['#F59E0B','Medio'],['#E8233A','Máx']].map(([c,l])=><div key={l} style={{display:'flex',alignItems:'center',gap:4}}><div style={{width:8,height:8,borderRadius:2,background:c}}/><span style={{fontSize:'.58rem',color:'var(--txt3)'}}>{l}</span></div>)}
              </div>
            </div>
            {/* Alerts */}
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">Alertas</div>
              {opAlerts.map(a=>{
                const s={warn:{bg:'var(--rojo-lt)',dot:'var(--rojo)'},info:{bg:'var(--azul-lt)',dot:'var(--azul)'},success:{bg:'var(--verde-lt)',dot:'var(--verde-mid)'}}[a.type]||{bg:'var(--azul-lt)',dot:'var(--azul)'};
                return(<div key={a.id} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:8,marginBottom:6,background:s.bg}}>
                  <div style={{width:6,height:6,borderRadius:'50%',background:s.dot,flexShrink:0}}/>
                  <span style={{flex:1,fontSize:'.74rem',color:'var(--txt)'}}>{a.msg}</span>
                  <span style={{fontSize:'.6rem',color:'var(--txt3)',fontFamily:'var(--mono)'}}>{a.time}</span>
                </div>);
              })}
            </div>
            {/* Predictions */}
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">Predicciones AI</div>
              {[{icon:'store',msg:'+3 min → pico en pedidos de comida',conf:82},{icon:'bolt',msg:'FanScore bajará si no hay reto activo',conf:71},{icon:'bolt',msg:'Alta prob. de gol en zona ofensiva',conf:68},{icon:'user',msg:'Saturación baños norte en ~8 min',conf:65}].map((p,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                  <Icon name={p.icon} size={15} color="var(--txt3)" sw={1.8}/>
                  <span style={{flex:1,fontSize:'.74rem',color:'var(--txt2)'}}>{p.msg}</span>
                  <div style={{fontFamily:'var(--mono)',fontSize:'.7rem',fontWeight:700,color:p.conf>75?'var(--verde-mid)':p.conf>60?'var(--ambar)':'var(--txt3)',flexShrink:0}}>{p.conf}%</div>
                </div>
              ))}
            </div>
            {/* Log */}
            <div className="card card-p">
              <div className="sec-lbl">Eventos en vivo</div>
              {logs.map((l,i)=>(
                <div key={i} style={{display:'flex',gap:10,padding:'5px 0',borderBottom:'1px solid var(--border)',fontFamily:'var(--mono)',fontSize:'.66rem',color:i===0?'var(--verde-mid)':'var(--txt3)'}}>
                  <span style={{color:i===0?'var(--verde)':'var(--txt3)',flexShrink:0}}>{l.t}</span>
                  <span style={{animation:i===0?'fadeUp .3s ease':'none'}}>{l.msg}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {tab==='predictive'&&(
          <>
            <div style={{background:'var(--azul-lt)',border:'1px solid rgba(26,86,232,.15)',borderRadius:'var(--r)',padding:'14px 16px',marginBottom:14}}>
              <div style={{fontSize:'.62rem',fontWeight:700,color:'var(--azul)',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:4}}>MODELO PREDICTIVO · ACTIVO</div>
              <div style={{fontSize:'.82rem',color:'var(--txt3)',lineHeight:1.6}}>Basado en FanScore, historial de partidos y datos de flujo en tiempo real.</div>
            </div>
            <div className="sec-lbl">Demanda estimada próximos 10 min</div>
            <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:14}}>
              {[
                {zone:'Comida Este',     current:88, predicted:95, trend:'up',   alert:true  },
                {zone:'Comida Oeste',    current:42, predicted:38, trend:'down',  alert:false },
                {zone:'Bebidas Norte',   current:71, predicted:85, trend:'up',   alert:true  },
                {zone:'Bebidas Sur',     current:55, predicted:52, trend:'stable',alert:false},
                {zone:'Merch Acceso Principal', current:65, predicted:90, trend:'up', alert:true},
              ].map((item,i) => {
                const col = item.predicted > 85 ? 'var(--rojo)' : item.predicted > 65 ? 'var(--ambar)' : 'var(--verde-mid)';
                return (
                  <div key={i} className="card card-p" style={{borderLeft:`3px solid ${col}`}}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:8}}>
                      <div style={{fontWeight:700,fontSize:'.88rem'}}>{item.zone}</div>
                      <div style={{textAlign:'right'}}>
                        <div style={{fontFamily:'var(--mono)',fontWeight:700,fontSize:'.9rem',color:col}}>{item.predicted}%</div>
                        <div style={{fontSize:'.62rem',color:'var(--txt3)'}}>en 10 min</div>
                      </div>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:10}}>
                      <div style={{flex:1,height:5,background:'var(--bg2)',borderRadius:3,overflow:'hidden'}}>
                        <div style={{height:'100%',width:`${item.predicted}%`,background:col,borderRadius:3,transition:'width .8s'}}/>
                      </div>
                      <span style={{fontSize:'.62rem',color:'var(--txt3)',minWidth:60,textAlign:'right'}}>actual {item.current}%</span>
                    </div>
                    {item.alert && <div style={{marginTop:6,fontSize:'.68rem',color:col,fontWeight:700}}>⚠ Reforzar personal antes del min {Math.round(fanScore*.5+65)}'</div>}
                  </div>
                );
              })}
            </div>
            <div className="sec-lbl">Correlación gol → ventas</div>
            <div className="card card-p" style={{marginBottom:14}}>
              <div style={{fontSize:'.78rem',color:'var(--txt3)',lineHeight:1.65,marginBottom:8}}>
                En los últimos 2 goles, los pedidos de bebidas aumentaron <span style={{fontWeight:700,color:'var(--verde-mid)'}}>+34%</span> en los primeros 3 minutos. El modelo recomienda activar oferta relámpago post-gol.
              </div>
              <button onClick={()=>showToast('Oferta relámpago programada post-gol','success')} className="btn btn-verde btn-sm" style={{width:'100%'}}>
                Programar surge pricing post-gol
              </button>
            </div>
            <div className="sec-lbl">Recomendaciones activas</div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {[
                {icon:'alert',  col:'var(--rojo)',    msg:'Abrir Puerta 4 adicional — afluencia Norte en 8 min'},
                {icon:'store',  col:'var(--ambar)',   msg:'Activar stand móvil Sección B — demanda bebidas alta'},
                {icon:'leaf',   col:'var(--verde-mid)',msg:'Punto verde Norte saturado — habilitar punto alternativo'},
              ].map((r,i) => (
                <div key={i} className="card card-p" style={{display:'flex',alignItems:'center',gap:12}}>
                  <div style={{width:34,height:34,borderRadius:10,background:`${r.col}12`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <Icon name={r.icon} size={16} color={r.col} sw={2}/>
                  </div>
                  <div style={{flex:1,fontSize:'.78rem',color:'var(--txt)'}}>{r.msg}</div>
                  <button onClick={()=>showToast('Acción ejecutada','success')} className="btn btn-sm" style={{flexShrink:0,fontSize:'.65rem',padding:'5px 10px'}}>OK</button>
                </div>
              ))}
            </div>
          </>
        )}
        {tab==='challenges'&&(
          <>
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">Lanzar reto en vivo</div>
              <p style={{fontSize:'.76rem',color:'var(--txt3)',marginBottom:14}}>Envía un reto a toda la afición en tiempo real.</p>
              {[{id:'c1',label:'Rugido colectivo',pts:150},{id:'c2',label:'Canta el himno',pts:200},{id:'c3',label:'Ola en cascada',pts:100}].map(ch=>(
                <button key={ch.id} onClick={()=>showToast(`Reto "${ch.label}" enviado a toda la afición`,'success')} style={{display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:10,padding:'10px 14px',cursor:'pointer',fontFamily:'var(--font)',marginBottom:8,transition:'background .2s'}}>
                  <div style={{display:'flex',alignItems:'center',gap:10}}><Icon name="bolt" size={15} color="var(--azul)" sw={2}/><span style={{fontSize:'.78rem',fontWeight:700,color:'var(--txt)'}}>{ch.label}</span></div>
                  <div style={{display:'flex',alignItems:'center',gap:8}}><span style={{fontFamily:'var(--mono)',fontSize:'.7rem',color:'var(--azul)'}}>+{ch.pts}</span><Icon name="arrow" size={13} color="var(--txt3)" sw={2}/></div>
                </button>
              ))}
            </div>
            <div className="card card-p">
              <div className="sec-lbl">Participación actual</div>
              {[{n:'Norte Brava',p:72},{n:'Sur Fiel',p:58},{n:'Este Premium',p:44},{n:'VIP Central',p:31}].map((s,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                  <span style={{fontSize:'.72rem',fontWeight:700,width:100,color:'var(--txt2)'}}>{s.n}</span>
                  <div className="bar-track" style={{flex:1}}><div className="bar-fill" style={{width:`${s.p}%`,background:'var(--azul)'}}/></div>
                  <span style={{fontFamily:'var(--mono)',fontSize:'.7rem',fontWeight:700,color:'var(--azul)',width:32,textAlign:'right'}}>{s.p}%</span>
                </div>
              ))}
            </div>
          </>
        )}
        {tab==='security'&&(
          <>
            <div className="card card-p" style={{marginBottom:14}}>
              <div className="sec-lbl">Densidad por acceso</div>
              {[{gate:'Puerta 7 — Norte',p:38,s:'ok'},{gate:'Acceso Principal NE',p:72,s:'warn'},{gate:'Puerta 2 — SE',p:44,s:'ok'},{gate:'Puerta 6 — Sur',p:89,s:'crit'}].map((g,i)=>{
                const c=g.s==='crit'?'var(--rojo)':g.s==='warn'?'var(--ambar)':'var(--verde-mid)';
                return(<div key={i} style={{marginBottom:12}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}><span style={{fontSize:'.75rem',fontWeight:700,color:'var(--txt)'}}>{g.gate}</span><span style={{fontFamily:'var(--mono)',fontSize:'.7rem',fontWeight:700,color:c}}>{g.p}%</span></div>
                  <div className="bar-track"><div className="bar-fill" style={{width:`${g.p}%`,background:c}}/></div>
                  {g.s==='crit'&&<div style={{marginTop:5,display:'flex',alignItems:'center',gap:5}}><Icon name="alert" size={11} color="var(--rojo)" sw={2.2}/><span style={{fontSize:'.62rem',color:'var(--rojo)',fontWeight:700}}>SATURACIÓN CRÍTICA — Desviar flujo</span></div>}
                </div>);
              })}
            </div>
            <div style={{background:'var(--rojo-lt)',borderRadius:'var(--r)',padding:'16px',marginBottom:14,border:'1px solid rgba(232,35,58,.15)'}}>
              <div className="sec-lbl" style={{color:'var(--rojo)'}}>Protocolos emergencia</div>
              <p style={{fontSize:'.74rem',color:'var(--txt3)',marginBottom:14,lineHeight:1.6}}>Mensajes enviados únicamente a la sección afectada — sin anuncios masivos.</p>
              {['Evacuación Sección Norte','Alerta médica Zona Sur','Corte flujo Puerta 6'].map((p,i)=>(
                <button key={i} onClick={()=>showToast(`Protocolo "${p}" activado`,'info')} style={{display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',background:'#fff',border:'1px solid rgba(232,35,58,.2)',borderRadius:10,padding:'10px 14px',cursor:'pointer',fontFamily:'var(--font)',marginBottom:8}}>
                  <span style={{fontSize:'.78rem',fontWeight:700,color:'var(--txt)'}}>{p}</span>
                  <Icon name="arrow" size={13} color="var(--txt3)" sw={2}/>
                </button>
              ))}
            </div>
            <div className="card card-p">
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}><Icon name="qr" size={13} color="var(--txt3)" sw={2}/><div className="sec-lbl" style={{marginBottom:0}}>QR Dinámico</div></div>
              <div style={{display:'flex',alignItems:'center',gap:8}}><div style={{width:8,height:8,borderRadius:'50%',background:'var(--verde)',animation:'pulse-dot 1.4s ease-in-out infinite'}}/><span style={{fontSize:'.78rem',color:'var(--txt2)'}}>Todos activos · Rotación cada 30s</span></div>
              <div style={{marginTop:8,fontFamily:'var(--mono)',fontSize:'.65rem',color:'var(--txt3)'}}>Escaneados: <span style={{color:'var(--verde-mid)'}}>24,841</span> · Rechazados: <span style={{color:'var(--rojo)'}}>3</span></div>
            </div>
            {/* ── AI Emergency Protocol indicator ── */}
            <div style={{background:'rgba(232,35,58,.06)',border:'1px solid rgba(232,35,58,.15)',borderRadius:'var(--r)',padding:'14px 16px',marginBottom:14}}>
              <div style={{fontSize:'.62rem',fontWeight:800,color:'var(--rojo)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:8}}>🤖 Protocolo IA · Detección de Anomalías</div>
              <div style={{fontSize:'.75rem',color:'var(--txt3)',lineHeight:1.6,marginBottom:10}}>El sistema combina FanScore + visión por computadora. Si detecta caída brusca de actividad + movimiento caótico en una zona, activa alerta quirúrgica — solo a la sección afectada.</div>
              <div style={{display:'flex',alignItems:'center',gap:8}}><div style={{width:8,height:8,borderRadius:'50%',background:'var(--verde)',animation:'pulse-dot 1.4s ease-in-out infinite'}}/><span style={{fontSize:'.75rem',fontWeight:700,color:'var(--verde-mid)'}}>Monitoreo activo · Sin incidentes detectados</span></div>
            </div>
          </>
        )}
        {/* ── POST-GAME REPORT (always visible at bottom of dash) ── */}
        {tab==='dash'&&(
          <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:'16px',marginTop:4}}>
            <div style={{fontSize:'.62rem',fontWeight:800,color:'var(--txt3)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:10}}>📊 Reporte Post-Partido</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:12}}>
              {[
                {label:'Pico de emoción',val:'94.2',sub:'min 76\'',col:'var(--rojo)'},
                {label:'Sección líder',val:'Norte',sub:'FanScore avg 91',col:'var(--azul)'},
                {label:'Tasa de reciclaje',val:'68%',sub:'+12% vs anterior',col:'var(--verde-mid)'},
                {label:'Revenue por zona',val:'$847k',sub:'Comida + Merch',col:'var(--ambar)'},
              ].map(s=>(
                <div key={s.label} style={{background:'var(--surface)',borderRadius:10,padding:'10px 12px',border:'1px solid var(--border)'}}>
                  <div style={{fontSize:'.58rem',fontWeight:700,color:'var(--txt3)',marginBottom:4,textTransform:'uppercase',letterSpacing:'.08em'}}>{s.label}</div>
                  <div style={{fontFamily:'var(--mono)',fontSize:'1.1rem',fontWeight:700,color:s.col,lineHeight:1}}>{s.val}</div>
                  <div style={{fontSize:'.6rem',color:'var(--txt3)',marginTop:3}}>{s.sub}</div>
                </div>
              ))}
            </div>
            <button onClick={()=>showToast('Reporte PDF generado y enviado a directiva','success')} style={{width:'100%',background:'var(--txt)',color:'#fff',border:'none',borderRadius:10,padding:'11px',fontFamily:'var(--font)',fontWeight:700,fontSize:'.78rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
              <Icon name="bolt" size={14} color="#fff" sw={2.5}/>
              Generar PDF para directiva
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
