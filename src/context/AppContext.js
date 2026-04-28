// src/context/AppContext.js
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const Ctx = createContext(null);

export const MENU = [
  { id:'m1', name:'Cerveza',    desc:'Barril nacional 473ml',           price:120, cat:'bebidas', img:'/food-cerveza.png', popular:true  },
  { id:'m2', name:'Tacos x3',   desc:'Al pastor con piña y salsa',      price:180, cat:'comida',  img:'/food-tacos.png',   popular:false },
  { id:'m3', name:'Nachos',     desc:'Extra queso + jalapeños',          price:145, cat:'comida',  img:'/food-nachos.png',  popular:false },
  { id:'m4', name:'Hot Dog',    desc:'Salchicha con cebolla encurtida',  price:95,  cat:'comida',  img:'/food-hotdog.png',  popular:true  },
  { id:'m5', name:'Agua 500ml', desc:'Agua pura fría',                   price:35,  cat:'bebidas', img:'/food-agua.png',    popular:false },
  { id:'m6', name:'Café',       desc:'Americano caliente o frío',        price:65,  cat:'bebidas', img:'/food-cafe.png',    popular:false },
];

export const MERCH = [
  { id:'j1', name:'Jersey Titular #10', price:1290, stock:7,  img:'/merch-jersey-local.png',  player:'Ramírez', limited:true  },
  { id:'j2', name:'Jersey Visitante',   price:1190, stock:12, img:'/merch-jersey-visita.png', player:'Equipo',  limited:false },
  { id:'j3', name:'Bufanda Oficial',    price:350,  stock:24, img:'/merch-bufanda.png',        player:'Club',    limited:false },
  { id:'j4', name:'Gorra Elite',        price:480,  stock:3,  img:'/merch-gorra.png',          player:'Limited', limited:true  },
];

export const CHALLENGES = [
  { id:'c1', title:'RUGIDO COLECTIVO', desc:'Grita junto a tu sección durante 5 segundos',    reward:150, duration:30, type:'sound' },
  { id:'c2', title:'CANTA EL HIMNO',   desc:'Únete al coro — todos al mismo tiempo',           reward:200, duration:45, type:'sing'  },
  { id:'c3', title:'OLA EN CASCADA',   desc:'Levanta los brazos y únete a la ola del estadio', reward:100, duration:20, type:'wave'  },
];

export const GREEN_ACTIONS = [
  { id:'g1', title:'Reciclar vaso',      pts:20, desc:'Deposita en punto verde' },
  { id:'g2', title:'Llegaste en metro',  pts:50, desc:'Transporte sustentable'  },
  { id:'g3', title:'Bolsa reutilizable', pts:30, desc:'Sin bolsa de plástico'   },
  { id:'g4', title:'Botella propia',     pts:40, desc:'Refill en dispensador'   },
];

const INIT_SECTIONS = [
  { id:'A', name:'Norte Brava',    score:92, pct:18 },
  { id:'B', name:'Sur Fiel',       score:85, pct:15 },
  { id:'C', name:'Este Premium',   score:78, pct:12 },
  { id:'D', name:'Oeste Familiar', score:65, pct:8  },
  { id:'E', name:'VIP Central',    score:70, pct:10 },
];

export const ZONE_MAP = [
  { id:'bath-n',  cx:195, cy:42,  name:'Baños Norte',       sat:'green', info:'Disponible'  },
  { id:'bath-s',  cx:195, cy:285, sat:'amber', name:'Baños Sur',         info:'Cola ~5 min' },
  { id:'food-e',  cx:330, cy:163, sat:'red',   name:'Comida Este',       info:'Saturado'    },
  { id:'food-w',  cx:58,  cy:163, sat:'green', name:'Comida Oeste',      info:'Disponible'  },
  { id:'gate-7',  cx:148, cy:28,  sat:'green', name:'Puerta 7 Norte',    info:'Flujo libre' },
  { id:'gate-ap', cx:292, cy:36,  sat:'green', name:'Acceso Principal',  info:'Flujo libre' },
  { id:'gate-2',  cx:292, cy:290, sat:'green', name:'Puerta 2 SE',       info:'Flujo libre' },
  { id:'gate-6',  cx:42,  cy:210, sat:'green', name:'Puerta 6 Sur',      info:'Flujo libre' },
  { id:'medical', cx:308, cy:62,  sat:'green', name:'Primeros Auxilios', info:'Disponible'  },
  { id:'seat',    cx:195, cy:163, sat:'green', name:'Tu Asiento A-12',   info:'Asiento 204B'},
];

const BLIND_FEED_INIT = [
  { t:"79'", type:'play',   msg:'Pase en profundidad de Chávez para Ramírez. El delantero controla en el área y dispara cruzado. El portero despeja con dificultad.' },
  { t:"77'", type:'danger', msg:'Córner para el equipo local. El balón llega al segundo palo, remate de cabeza que sale rozando el poste derecho.' },
  { t:"76'", type:'goal',   msg:'GOL del equipo local. Ramírez recibe en el área, se gira sobre el defensa y remata al palo largo. El portero no llega. 2-1.' },
  { t:"74'", type:'card',   msg:'Tarjeta amarilla al defensa visitante número 5 por entrada por detrás sobre el mediocampista local en el centro del campo.' },
  { t:"72'", type:'play',   msg:'Secuencia de toque corto en el mediocampo local. Siete pases consecutivos antes de la presión visitante.' },
];

export function AppProvider({ children }) {
  const [screen, setScreen]           = useState('home');
  const [match,  setMatch]            = useState({ min:78, home:2, away:1 });
  const [fanScore, setFanScore]       = useState(87);
  const [prevScore, setPrevScore]     = useState(87);
  const [goalProb, setGoalProb]       = useState(68);
  const [sections, setSections]       = useState(INIT_SECTIONS);
  const [chalIdx, setChalIdx]         = useState(0);
  const [cart, setCart]               = useState([]);
  const [orders, setOrders]           = useState([]);
  const [fanPts, setFanPts]           = useState(5420);
  const [greenPts, setGreenPts]       = useState(340);
  const [completedGreen, setCompleted]= useState([]);
  const [greenCollective, setGreenCollective] = useState(1840); // colectivo estadio
  const [golEvent, setGolEvent]       = useState(false);
  const [toast, setToast]             = useState(null);
  const [zones, setZones]             = useState(ZONE_MAP);
  const [blindFeed, setBlindFeed]     = useState(BLIND_FEED_INIT);
  const [inclusion, setInclusion]     = useState({
    movilidad:false, auditiva:false, ciego:false, primera:false, familiar:false, contraste:false,
  });
  const [opAlerts, setOpAlerts] = useState([
    { id:1, type:'warn',    msg:'Zona Sur: saturación alta (87%)',      time:"78'" },
    { id:2, type:'info',    msg:'FanScore subiendo — lanzar reto',      time:"76'" },
    { id:3, type:'success', msg:'Pedidos +34% vs. partido anterior',    time:"75'" },
  ]);
  const [logs, setLogs] = useState([
    { t:"78'", msg:'Reto #3 completado × 1,240 fans'   },
    { t:"76'", msg:'FanScore alcanzó pico histórico 94' },
    { t:"74'", msg:'Gol detectado — trigger merch ON'  },
    { t:"71'", msg:'Alerta zona D: saturación comida'  },
  ]);

  const minRef = useRef(match.min);
  minRef.current = match.min;

  /* ── Simulation ── */
  useEffect(() => {
    const iv = setInterval(() => {
      setFanScore(p => { const n=Math.round(Math.min(100,Math.max(10,p+(Math.random()*8-4)))); setPrevScore(p); return n; });
      setMatch(m => ({ ...m, min: m.min+(Math.random()>.85?1:0) }));
      setGoalProb(p => Math.round(Math.min(99,Math.max(10,p+(Math.random()*6-3)))));
      setSections(p => [...p].map(s => ({ ...s, score:Math.min(100,Math.max(30,s.score+(Math.random()*4-2))) })).sort((a,b)=>b.score-a.score));
      if (Math.random()>.88) {
        const opts = ['Pico actividad Norte Brava','Reto respondido × 900 fans','Pedidos comida +15%','Sección Sur supera a Norte'];
        setLogs(l => [{ t:minRef.current+"'", msg:opts[Math.floor(Math.random()*opts.length)] }, ...l.slice(0,9)]);
      }
    }, 2500);
    return ()=>clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      if (Math.random()>.92) {
        setGolEvent(true);
        setMatch(m => ({ ...m, home:m.home+1 }));
        showToast('GOL DE RAMIREZ · +22 FanScore', 'goal');
        setFanScore(s => Math.min(100,s+22));
        setLogs(l => [{ t:minRef.current+"'", msg:'GOL — merch trigger activo, FanScore +22' },...l.slice(0,9)]);
        setOpAlerts(a => [{ id:Date.now(), type:'info', msg:'Gol registrado — boost FanScore activado', time:minRef.current+"'" },...a.slice(0,4)]);
        setBlindFeed(f => [{ t:minRef.current+"'", type:'goal', msg:`GOL. Ramírez remata al ángulo desde el borde del área. El portero no puede llegar. El marcador queda ${minRef.current}' para el equipo local.` },...f.slice(0,8)]);
        setTimeout(()=>setGolEvent(false), 7000);
      }
    }, 20000);
    return ()=>clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(()=>setChalIdx(i=>(i+1)%CHALLENGES.length), 45000);
    return ()=>clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setZones(p => p.map(z => {
        if (z.id==='seat') return z;
        const r=Math.random();
        const sat=r<.2?'red':r<.5?'amber':'green';
        return { ...z, sat, info:sat==='red'?'Saturado':sat==='amber'?'Cola ~5 min':'Disponible' };
      }));
    }, 8000);
    return ()=>clearInterval(iv);
  }, []);

  /* ── Helpers ── */
  const showToast = useCallback((msg,type='info') => {
    setToast({ msg,type,id:Date.now() });
    setTimeout(()=>setToast(null), 3500);
  },[]);

  const updateInclusion = useCallback((key,val) => {
    setInclusion(p => ({ ...p, [key]:val }));
    const msgs = { ciego:'Narración visual activada', auditiva:'Haptic Goals activado', movilidad:'Rutas accesibles activadas', contraste:'Alto contraste activado' };
    if (msgs[key] && val) showToast(msgs[key],'success');
  },[showToast]);

  const addToCart = useCallback(item => {
    setCart(p => { const ex=p.find(c=>c.id===item.id); if(ex) return p.map(c=>c.id===item.id?{...c,qty:c.qty+1}:c); return [...p,{...item,qty:1}]; });
    showToast(`${item.name} agregado`,'success');
  },[showToast]);

  const removeFromCart = useCallback(id => {
    setCart(p => { const it=p.find(c=>c.id===id); if(it&&it.qty>1) return p.map(c=>c.id===id?{...c,qty:c.qty-1}:c); return p.filter(c=>c.id!==id); });
  },[]);

  const clearCart = useCallback(()=>setCart([]),[]);
  const cartTotal = cart.reduce((s,c)=>s+c.price*c.qty,0);
  const cartCount = cart.reduce((s,c)=>s+c.qty,0);

  const placeOrder = useCallback(() => {
    if (!cart.length) return;
    const o = { id:`ord-${Date.now()}`, items:[...cart], total:cartTotal, status:'En preparación', eta:'9-13 min', ts:Date.now() };
    setOrders(p=>[o,...p]); clearCart();
    showToast('Pedido confirmado · ~10 min','success');
    setTimeout(()=>setOrders(p=>p.map(x=>x.id===o.id?{...x,status:'En camino'}:x)), 15000);
    setTimeout(()=>setOrders(p=>p.map(x=>x.id===o.id?{...x,status:'Entregado',eta:null}:x)), 35000);
  },[cart,cartTotal,clearCart,showToast]);

  const addFanPts = useCallback(pts => {
    setFanPts(p=>p+pts);
    setFanScore(s=>Math.min(100,s+Math.round(pts/15)));
  },[]);

  const doGreenAction = useCallback(id => {
    if (completedGreen.includes(id)) return;
    const a = GREEN_ACTIONS.find(x=>x.id===id); if(!a) return;
    setGreenPts(p=>p+a.pts); setFanPts(p=>p+a.pts); setGreenCollective(p=>p+a.pts*8);
    setCompleted(p=>[...p,id]);
    showToast(`+${a.pts} FanGreen pts`,'success');
  },[completedGreen,showToast]);

  return (
    <Ctx.Provider value={{
      screen,setScreen, match, fanScore,prevScore,goalProb,
      sections, chalIdx, cart,orders,cartTotal,cartCount,
      fanPts,greenPts,completedGreen, golEvent,toast,zones,
      opAlerts,logs, inclusion,updateInclusion, blindFeed,
      addToCart,removeFromCart,clearCart,placeOrder,
      addFanPts,doGreenAction,showToast,greenCollective,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp outside provider');
  return c;
};
