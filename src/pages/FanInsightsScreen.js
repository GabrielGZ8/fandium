// src/pages/FanInsightsScreen.js
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icons';

const MY_STATS = {
  fanScore: { val:87, avg:61, label:'FanScore final', col:'var(--verde-mid)' },
  retos:    { val:3,  avg:1.2,label:'Retos completados', col:'var(--azul)' },
  pedidos:  { val:2,  avg:1.8,label:'Pedidos al asiento', col:'var(--ambar)' },
  green:    { val:140,avg:80, label:'FanGreen pts', col:'var(--verde-mid)' },
};

const MATCH_TIMELINE = [
  { min:15, score:62, event:null },
  { min:20, score:58, event:null },
  { min:25, score:65, event:null },
  { min:30, score:60, event:null },
  { min:35, score:55, event:null },
  { min:40, score:63, event:null },
  { min:45, score:68, event:null },
  { min:50, score:72, event:null },
  { min:55, score:69, event:null },
  { min:60, score:74, event:'⚽ Gol min 60' },
  { min:65, score:94, event:null },
  { min:70, score:88, event:null },
  { min:75, score:82, event:null },
  { min:76, score:94, event:'⚽ Gol min 76' },
  { min:78, score:87, event:null },
];

const SECTION_DATA = [
  { name:'Norte Brava',    score:92, sales:48200, fans:3200, trend:'+12%' },
  { name:'Sur Fiel',       score:85, sales:31400, fans:2800, trend:'+6%'  },
  { name:'Este Premium',   score:78, sales:52800, fans:1400, trend:'+4%'  },
  { name:'VIP Central',    score:70, sales:68400, fans:800,  trend:'+9%'  },
  { name:'Oeste Familiar', score:65, sales:22100, fans:2200, trend:'+2%'  },
];

const COHORTS = [
  { label:'Fan Ultra',    pct:18, count:'~4,800', color:'var(--rojo)',      desc:'Alta actividad todo el partido. Principal driver de FanScore.' },
  { label:'Fan Regular',  pct:45, count:'~12,200',color:'var(--azul)',      desc:'Activo en momentos clave. Mayor potencial de conversión.' },
  { label:'Fan Casual',   pct:27, count:'~7,200', color:'var(--ambar)',     desc:'Bajo engagement. Oportunidad para activaciones de primer partido.' },
  { label:'Familia',      pct:10, count:'~2,600', color:'var(--verde-mid)', desc:'Perfil accesible/familiar. Ticket promedio más alto en comida.' },
];

function SparkBar({ data }) {
  const max = Math.max(...data.map(d => d.score));
  const min = Math.min(...data.map(d => d.score));
  return (
    <div style={{ display:'flex', alignItems:'flex-end', gap:2, height:60, marginBottom:6 }}>
      {data.map((d, i) => {
        const h = Math.round(((d.score - min) / (max - min + 1)) * 50) + 10;
        const hasEvent = !!d.event;
        return (
          <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:2 }}>
            {hasEvent && <div style={{ width:5, height:5, borderRadius:'50%', background:'var(--rojo)', flexShrink:0 }} />}
            <div style={{ width:'100%', height:h, borderRadius:'2px 2px 0 0',
              background: hasEvent ? 'var(--verde)' : 'var(--azul)',
              opacity: hasEvent ? 1 : 0.5 + (i / data.length) * 0.5,
            }} />
          </div>
        );
      })}
    </div>
  );
}

export default function FanInsightsScreen() {
  const { fanPts, fanScore, sections } = useApp();
  const [tab, setTab] = useState('personal');

  return (
    <div className="page">
      <div style={{ marginBottom:16 }}>
        <h1 className="page-title">Fan Insights</h1>
        <p className="page-sub">Análisis del partido · Datos post-partido</p>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:0, marginBottom:14, background:'var(--bg2)', padding:3, borderRadius:12 }}>
        {[['personal','MIS STATS'],['stadium','ESTADIO'],['cohorts','COHORTS']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer',
              fontFamily:'var(--font)', fontWeight:700, fontSize:'.68rem',
              background:tab===t?'#fff':'transparent',
              color:tab===t?'var(--txt)':'var(--txt3)',
              boxShadow:tab===t?'var(--shadow-sm)':'none', transition:'all .2s' }}>
            {l}
          </button>
        ))}
      </div>

      {/* ── MIS STATS ── */}
      {tab === 'personal' && (
        <>
          {/* FanScore summary card */}
          <div style={{ background:'var(--txt)', borderRadius:'var(--r)', padding:'20px', marginBottom:14, boxShadow:'0 8px 28px rgba(11,20,55,.18)' }}>
            <div style={{ fontSize:'.6rem', fontWeight:700, letterSpacing:'.12em', color:'rgba(255,255,255,.35)', textTransform:'uppercase', marginBottom:8 }}>TU PARTIDO</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:12, marginBottom:12 }}>
              <span style={{ fontFamily:'var(--mono)', fontSize:'3rem', fontWeight:700, color:'var(--verde)', lineHeight:1 }}>{fanScore}</span>
              <div>
                <div style={{ fontSize:'.78rem', color:'rgba(255,255,255,.7)', fontWeight:700 }}>FanScore</div>
                <div style={{ fontSize:'.65rem', color:'rgba(255,255,255,.35)' }}>promedio del estadio: 61</div>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:6 }}>
              <div style={{ flex:1, height:5, background:'rgba(255,255,255,.1)', borderRadius:3, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${fanScore}%`, background:'var(--verde)', borderRadius:3 }} />
              </div>
              <span style={{ fontSize:'.65rem', color:'var(--verde)', fontWeight:700 }}>Top 22%</span>
            </div>
          </div>

          {/* Stats grid */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
            {Object.entries(MY_STATS).map(([k, s]) => {
              const better = s.val > s.avg;
              return (
                <div key={k} className="card card-p">
                  <div style={{ fontSize:'.58rem', fontWeight:700, color:'var(--txt3)', letterSpacing:'.1em', textTransform:'uppercase', marginBottom:8 }}>{s.label}</div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'1.6rem', fontWeight:700, color:s.col, marginBottom:4 }}>{s.val}</div>
                  <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                    <span style={{ fontSize:'.6rem', color:better ? 'var(--verde-mid)' : 'var(--txt3)', fontWeight:700 }}>
                      {better ? '▲' : '▼'} vs prom {s.avg}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FanScore timeline */}
          <div className="card card-p" style={{ marginBottom:14 }}>
            <div style={{ fontSize:'.72rem', fontWeight:700, marginBottom:4 }}>Tu FanScore durante el partido</div>
            <div style={{ fontSize:'.65rem', color:'var(--txt3)', marginBottom:12 }}>Los puntos rojos indican goles</div>
            <SparkBar data={MATCH_TIMELINE} />
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <span style={{ fontSize:'.6rem', color:'var(--txt3)' }}>Min 15</span>
              <span style={{ fontSize:'.6rem', color:'var(--txt3)' }}>Min 78</span>
            </div>
          </div>

          {/* FanPoints earned */}
          <div className="card card-p" style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:44, height:44, borderRadius:13, background:'var(--azul-lt)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <Icon name="bolt" size={20} color="var(--azul)" sw={2} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:'.65rem', color:'var(--txt3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:3 }}>FANPOINTS GANADOS HOY</div>
              <div style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:'1.3rem' }}>+{Math.round(fanScore * 4.2).toLocaleString()}</div>
            </div>
            <div style={{ fontFamily:'var(--mono)', fontSize:'.85rem', color:'var(--txt3)' }}>{fanPts.toLocaleString()} total</div>
          </div>
        </>
      )}

      {/* ── ESTADIO ── */}
      {tab === 'stadium' && (
        <>
          <div className="sec-lbl">FanScore por sección · Partido de hoy</div>
          {SECTION_DATA.map((sec, i) => (
            <div key={i} className="card card-p" style={{ marginBottom:8 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:'.9rem', marginBottom:2 }}>{sec.name}</div>
                  <div style={{ fontSize:'.68rem', color:'var(--txt3)' }}>{sec.fans.toLocaleString()} fans activos</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:'1.1rem', color:'var(--verde-mid)' }}>{sec.score}</div>
                  <div style={{ fontSize:'.62rem', color:'var(--verde-mid)', fontWeight:600 }}>{sec.trend}</div>
                </div>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div style={{ flex:1, height:5, background:'var(--bg2)', borderRadius:3, overflow:'hidden', marginRight:10 }}>
                  <div style={{ height:'100%', width:`${sec.score}%`, background:'var(--verde)', borderRadius:3 }} />
                </div>
                <span style={{ fontFamily:'var(--mono)', fontSize:'.72rem', color:'var(--txt3)' }}>${sec.sales.toLocaleString()} ventas</span>
              </div>
            </div>
          ))}

          {/* Correlación goles vs ventas */}
          <div className="card card-p" style={{ marginTop:6 }}>
            <div style={{ fontSize:'.72rem', fontWeight:700, marginBottom:4 }}>Insight de negocio</div>
            <div style={{ fontSize:'.78rem', color:'var(--txt3)', lineHeight:1.65 }}>
              Los goles del partido generaron un <span style={{ fontWeight:700, color:'var(--verde-mid)' }}>+34%</span> en pedidos al asiento en los siguientes 3 minutos. La cerveza fue el producto más vendido post-gol.
            </div>
          </div>
        </>
      )}

      {/* ── COHORTS ── */}
      {tab === 'cohorts' && (
        <>
          <div style={{ background:'var(--azul-lt)', border:'1px solid rgba(26,86,232,.15)', borderRadius:'var(--r)', padding:'12px 14px', marginBottom:14 }}>
            <div style={{ fontSize:'.62rem', fontWeight:700, color:'var(--azul)', letterSpacing:'.08em', textTransform:'uppercase', marginBottom:4 }}>FAN COHORTS · B2B REPORT</div>
            <div style={{ fontSize:'.78rem', color:'var(--txt3)', lineHeight:1.6 }}>
              Segmentación anónima por comportamiento — disponible para sponsors y el club como parte del Fan-dium Data Report.
            </div>
          </div>

          {/* Donut simple usando barras */}
          <div className="sec-lbl">Distribución de fans · hoy</div>
          <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:14 }}>
            {COHORTS.map((c, i) => (
              <div key={i} className="card card-p" style={{ borderLeft:`3px solid ${c.color}` }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
                  <div style={{ fontWeight:700, fontSize:'.88rem' }}>{c.label}</div>
                  <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                    <span style={{ fontSize:'.72rem', color:'var(--txt3)' }}>{c.count}</span>
                    <span style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:'1rem', color:c.color }}>{c.pct}%</span>
                  </div>
                </div>
                <div style={{ height:5, background:'var(--bg2)', borderRadius:3, overflow:'hidden', marginBottom:6 }}>
                  <div style={{ height:'100%', width:`${c.pct * 2.5}%`, background:c.color, borderRadius:3 }} />
                </div>
                <div style={{ fontSize:'.7rem', color:'var(--txt3)', lineHeight:1.55 }}>{c.desc}</div>
              </div>
            ))}
          </div>

          {/* CTA Data Report */}
          <div style={{ background:'var(--txt)', borderRadius:'var(--r)', padding:'18px', textAlign:'center' }}>
            <div style={{ fontSize:'.62rem', fontWeight:700, color:'rgba(255,255,255,.35)', letterSpacing:'.1em', textTransform:'uppercase', marginBottom:6 }}>FAN-DIUM DATA REPORT</div>
            <div style={{ fontWeight:700, color:'#fff', marginBottom:8 }}>Reporte completo disponible para el club y sponsors</div>
            <button className="btn btn-verde btn-sm" style={{ width:'100%' }}>Solicitar reporte B2B</button>
          </div>
        </>
      )}
    </div>
  );
}
