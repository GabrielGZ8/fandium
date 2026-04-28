// src/components/BottomNav.js
import React from 'react';
import { useApp } from '../context/AppContext';
import Icon from './Icons';

const TABS = [
  { id:'home',      label:'Inicio',   icon:'home'  },
  { id:'challenge', label:'Live',     icon:'bolt'  },
  { id:'store',     label:'Tienda',   icon:'store', fab:true },
  { id:'momentos',  label:'Momentos', icon:'star'  },
  { id:'assistant', label:'IA',       icon:'mic'   },
];

export default function BottomNav() {
  const { screen, setScreen, cartCount } = useApp();

  return (
    <nav
      role="navigation"
      aria-label="Navegación principal"
      style={{
        position:'fixed', bottom:0, left:0, right:0, zIndex:500,
        height:'var(--bot-h)',
        background:'rgba(255,255,255,.97)',
        backdropFilter:'blur(20px) saturate(1.8)',
        WebkitBackdropFilter:'blur(20px) saturate(1.8)',
        borderTop:'1px solid var(--border)',
        display:'flex', alignItems:'center',
        paddingBottom:'env(safe-area-inset-bottom)',
        maxWidth:430, margin:'0 auto',
        boxShadow:'0 -4px 20px rgba(11,20,55,.06)',
      }}>
      {TABS.map(({ id, label, icon, fab }) => {
        const active = screen === id;
        if (fab) return (
          <button
            key={id}
            onClick={() => setScreen(id)}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', border:'none', background:'none', cursor:'pointer', position:'relative' }}
          >
            <div style={{
              width:52, height:52, borderRadius:16,
              background: active ? 'var(--verde)' : 'var(--txt)',
              display:'flex', alignItems:'center', justifyContent:'center',
              marginBottom:2,
              boxShadow: active ? '0 4px 20px rgba(0,185,107,.35)' : '0 4px 16px rgba(11,20,55,.2)',
              transition:'all .25s',
              transform: active ? 'scale(1.08)' : 'scale(1)',
            }}>
              <Icon name={icon} size={22} color="#fff" sw={2.2}/>
              {cartCount > 0 && (
                <div style={{
                  position:'absolute', top:-4, right:-4,
                  background:'var(--rojo)', color:'#fff',
                  borderRadius:'50%', width:18, height:18,
                  fontSize:'.58rem', fontWeight:700,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  border:'2px solid #fff',
                }}>
                  {cartCount > 9 ? '9+' : cartCount}
                </div>
              )}
            </div>
            <span style={{ fontSize:'.5rem', fontWeight:700, letterSpacing:'.05em', textTransform:'uppercase', color: active ? 'var(--verde-mid)' : 'var(--txt3)' }}>{label}</span>
          </button>
        );
        return (
          <button
            key={id}
            onClick={() => setScreen(id)}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:4, border:'none', background:'none', cursor:'pointer', padding:'8px 0', position:'relative' }}
          >
            {active && <div style={{ position:'absolute', top:6, width:4, height:4, borderRadius:'50%', background:'var(--verde)' }}/>}
            <div style={{
              width:36, height:30,
              display:'flex', alignItems:'center', justifyContent:'center',
              borderRadius:10,
              background: active ? 'var(--verde-lt)' : 'transparent',
              transition:'background .2s',
            }}>
              <Icon name={icon} size={20} color={active ? 'var(--verde-mid)' : 'var(--txt3)'} sw={active ? 2.2 : 1.8}/>
            </div>
            <span style={{ fontSize:'.5rem', fontWeight:700, letterSpacing:'.05em', textTransform:'uppercase', color: active ? 'var(--verde-mid)' : 'var(--txt3)', transition:'color .2s' }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
