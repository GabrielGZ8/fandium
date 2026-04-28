// src/pages/StoreScreen.js
import React, { useState } from 'react';
import { useApp, MENU, MERCH } from '../context/AppContext';
import Icon from '../components/Icons';

const TABS = ['MENÚ', 'MERCH', 'PEDIDOS'];
const FILTERS = ['Todos', 'Comida', 'Bebidas'];

const SURGE_ITEM = {
  name: 'Cerveza Modelo 2×1',
  sub: 'Solo por los próximos 5 min · FanScore alto activa la oferta',
  label: 'SURGE PRICING · CERVEZA MODELO',
  timeLeft: '4:58',
  img: '/food-cerveza.png',
};

export default function StoreScreen() {
  const { cart, addToCart, removeFromCart, cartTotal, placeOrder, orders } = useApp();
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState('Todos');
  const [showCart, setShowCart] = useState(false);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const filteredMenu = MENU.filter(item => {
    if (filter === 'Todos') return true;
    if (filter === 'Comida') return item.cat === 'comida';
    if (filter === 'Bebidas') return item.cat === 'bebidas';
    return true;
  });

  const getQty = (id) => cart.find(c => c.id === id)?.qty || 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: 'var(--nav-h)', paddingBottom: 'var(--bot-h)', background: 'var(--bg)', fontFamily: 'var(--font)' }}>

      {/* ── HEADER ── */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-.03em', color: 'var(--txt)', lineHeight: 1.1 }}>
            Pedidos<br />al asiento
          </h1>
          <span style={{ fontSize: '.62rem', fontWeight: 800, letterSpacing: '.08em', color: 'var(--rojo)', textTransform: 'uppercase', marginTop: 6, background: 'var(--rojo-lt)', padding: '4px 10px', borderRadius: 100 }}>
            ALTA DEMANDA
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--verde)', boxShadow: '0 0 6px var(--verde)' }} />
          <span style={{ fontSize: '.65rem', fontWeight: 800, letterSpacing: '.1em', color: 'var(--verde-mid)', textTransform: 'uppercase' }}>ZONA A-12 · ACTIVO</span>
        </div>
      </div>

      {/* ── SURGE PROMO CARD ── */}
      <div style={{ margin: '14px 16px 0', background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)', border: '1.5px solid #FDE68A', borderRadius: 18, padding: '14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src={SURGE_ITEM.img} alt="promo" style={{ width: 54, height: 54, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '.58rem', fontWeight: 800, letterSpacing: '.08em', color: '#B45309', textTransform: 'uppercase', marginBottom: 2 }}>{SURGE_ITEM.label}</div>
          <div style={{ fontSize: '.9rem', fontWeight: 800, color: 'var(--txt)', marginBottom: 2 }}>{SURGE_ITEM.name}</div>
          <div style={{ fontSize: '.65rem', color: '#92400E', fontWeight: 500, lineHeight: 1.4 }}>{SURGE_ITEM.sub}</div>
        </div>
        <div style={{ background: '#D97706', color: '#fff', borderRadius: 10, padding: '5px 10px', fontSize: '.75rem', fontWeight: 800, flexShrink: 0, fontFamily: 'var(--mono)' }}>{SURGE_ITEM.timeLeft}</div>
      </div>

      {/* ── TAB BAR ── */}
      <div style={{ display: 'flex', margin: '16px 16px 0', background: 'var(--surface)', borderRadius: 14, padding: 4, border: '1px solid var(--border)' }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            style={{ flex: 1, padding: '9px 0', borderRadius: 11, border: 'none', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 800, fontSize: '.7rem', letterSpacing: '.06em', transition: 'all .2s', background: tab === i ? 'var(--txt)' : 'transparent', color: tab === i ? '#fff' : 'var(--txt3)' }}>
            {t}
          </button>
        ))}
      </div>

      {/* ── MENÚ TAB ── */}
      {tab === 0 && (
        <div style={{ padding: '16px 16px 0' }}>
          {/* Filter pills */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: '7px 18px', borderRadius: 100, border: filter === f ? '2px solid var(--verde)' : '1.5px solid var(--border)', background: filter === f ? 'var(--verde-lt)' : 'var(--surface)', color: filter === f ? 'var(--verde-mid)' : 'var(--txt2)', fontFamily: 'var(--font)', fontWeight: 700, fontSize: '.75rem', cursor: 'pointer', transition: 'all .2s' }}>
                {f}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filteredMenu.map(item => {
              const qty = getQty(item.id);
              return (
                <div key={item.id} style={{ background: 'var(--surface)', borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                  {/* Food image */}
                  <div style={{ position: 'relative', height: 180 }}>
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    {item.popular && (
                      <div style={{ position: 'absolute', top: 12, left: 12, background: 'var(--rojo)', color: '#fff', borderRadius: 100, padding: '4px 12px', fontSize: '.6rem', fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase' }}>
                        POPULAR
                      </div>
                    )}
                    <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(11,20,55,.85)', color: '#fff', borderRadius: 10, padding: '5px 12px', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '.85rem', backdropFilter: 'blur(10px)' }}>
                      ${item.price}
                    </div>
                  </div>
                  {/* Info row */}
                  <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--txt)', marginBottom: 2 }}>{item.name}</div>
                      <div style={{ fontSize: '.72rem', color: 'var(--txt3)', fontWeight: 500 }}>{item.desc}</div>
                    </div>
                    {qty === 0 ? (
                      <button onClick={() => addToCart(item)}
                        style={{ background: 'var(--verde)', color: '#fff', border: 'none', borderRadius: 100, padding: '10px 22px', fontFamily: 'var(--font)', fontWeight: 800, fontSize: '.8rem', cursor: 'pointer', flexShrink: 0, boxShadow: '0 4px 14px rgba(0,185,107,.35)', transition: 'all .2s' }}>
                        Agregar
                      </button>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                        <button onClick={() => removeFromCart(item.id)}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid var(--verde)', background: 'var(--verde-lt)', color: 'var(--verde-mid)', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          −
                        </button>
                        <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '.95rem', color: 'var(--txt)', minWidth: 16, textAlign: 'center' }}>{qty}</span>
                        <button onClick={() => addToCart(item)}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: 'var(--verde)', color: '#fff', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,185,107,.35)' }}>
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ height: 20 }} />
        </div>
      )}

      {/* ── MERCH TAB ── */}
      {tab === 1 && (
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {MERCH.map(item => {
              const qty = getQty(item.id);
              return (
                <div key={item.id} style={{ background: 'var(--surface)', borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ position: 'relative', height: 200, background: '#f0f2fa' }}>
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 20 }} />
                    {item.limited && (
                      <div style={{ position: 'absolute', top: 12, left: 12, background: 'var(--violeta)', color: '#fff', borderRadius: 100, padding: '4px 12px', fontSize: '.6rem', fontWeight: 800, letterSpacing: '.06em' }}>
                        ⚡ LIMITED
                      </div>
                    )}
                    <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(11,20,55,.85)', color: '#fff', borderRadius: 10, padding: '5px 12px', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '.85rem' }}>
                      ${item.price}
                    </div>
                    {item.stock <= 5 && (
                      <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'var(--ambar)', color: '#fff', borderRadius: 100, padding: '3px 10px', fontSize: '.6rem', fontWeight: 800 }}>
                        Solo {item.stock} disponibles
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--txt)', marginBottom: 2 }}>{item.name}</div>
                      <div style={{ fontSize: '.72rem', color: 'var(--txt3)', fontWeight: 500 }}>#{item.player}</div>
                    </div>
                    {qty === 0 ? (
                      <button onClick={() => addToCart(item)}
                        style={{ background: 'var(--txt)', color: '#fff', border: 'none', borderRadius: 100, padding: '10px 22px', fontFamily: 'var(--font)', fontWeight: 800, fontSize: '.8rem', cursor: 'pointer', flexShrink: 0 }}>
                        Agregar
                      </button>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                        <button onClick={() => removeFromCart(item.id)}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid var(--border)', background: 'var(--bg2)', color: 'var(--txt)', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          −
                        </button>
                        <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '.95rem', color: 'var(--txt)', minWidth: 16, textAlign: 'center' }}>{qty}</span>
                        <button onClick={() => addToCart(item)}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: 'var(--txt)', color: '#fff', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ height: 20 }} />
        </div>
      )}

      {/* ── PEDIDOS TAB ── */}
      {tab === 2 && (
        <div style={{ padding: '16px 16px 0' }}>
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--txt3)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>🛍️</div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--txt2)', marginBottom: 6 }}>Sin pedidos aún</div>
              <div style={{ fontSize: '.75rem' }}>Tus pedidos aparecerán aquí</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {orders.map(order => (
                <div key={order.id} style={{ background: 'var(--surface)', borderRadius: 20, padding: '16px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontWeight: 800, fontSize: '.8rem', color: 'var(--txt)', fontFamily: 'var(--mono)' }}>#{order.id.slice(-6).toUpperCase()}</span>
                    <span style={{
                      padding: '4px 12px', borderRadius: 100, fontSize: '.65rem', fontWeight: 800,
                      background: order.status === 'Entregado' ? 'var(--verde-lt)' : order.status === 'En camino' ? 'var(--azul-lt)' : 'var(--ambar-lt)',
                      color: order.status === 'Entregado' ? 'var(--verde-mid)' : order.status === 'En camino' ? 'var(--azul-mid)' : '#B45309',
                    }}>{order.status}</span>
                  </div>
                  {order.items.map(it => (
                    <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', color: 'var(--txt2)', marginBottom: 4, fontWeight: 500 }}>
                      <span>{it.name} ×{it.qty}</span>
                      <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, color: 'var(--txt)' }}>${it.price * it.qty}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '.72rem', color: 'var(--txt3)', fontWeight: 600 }}>
                      {order.eta ? `⏱ ${order.eta}` : '✅ Entregado'}
                    </span>
                    <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '.85rem', color: 'var(--txt)' }}>${order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div style={{ height: 20 }} />
        </div>
      )}

      {/* ── FLOATING CART BUTTON ── */}
      {cartCount > 0 && tab !== 2 && (
        <div style={{ position: 'fixed', bottom: 'calc(var(--bot-h) + 12px)', left: '50%', transform: 'translateX(-50%)', width: 'min(calc(100% - 32px), 398px)', zIndex: 200 }}>
          <button onClick={() => setShowCart(true)}
            style={{ width: '100%', background: 'var(--txt)', color: '#fff', border: 'none', borderRadius: 18, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'var(--font)', cursor: 'pointer', boxShadow: '0 8px 32px rgba(11,20,55,.35)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ background: 'var(--verde)', color: '#fff', borderRadius: 8, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '.8rem' }}>{cartCount}</div>
              <span style={{ fontWeight: 700, fontSize: '.85rem' }}>Ver carrito</span>
            </div>
            <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '.9rem' }}>${cartTotal}</span>
          </button>
        </div>
      )}

      {/* ── CART MODAL ── */}
      {showCart && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 600, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div onClick={() => setShowCart(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(11,20,55,.45)', backdropFilter: 'blur(6px)' }} />
          <div style={{ position: 'relative', background: 'var(--surface)', borderRadius: '24px 24px 0 0', padding: '20px 20px 32px', maxHeight: '75vh', overflowY: 'auto', boxShadow: '0 -12px 60px rgba(11,20,55,.2)' }}>
            {/* Handle */}
            <div style={{ width: 36, height: 4, background: 'var(--border)', borderRadius: 2, margin: '0 auto 20px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: 16 }}>Tu pedido</div>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <img src={item.img} alt={item.name} style={{ width: 46, height: 46, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '.85rem' }}>{item.name}</div>
                  <div style={{ fontSize: '.7rem', color: 'var(--txt3)', fontFamily: 'var(--mono)' }}>${item.price} c/u</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button onClick={() => removeFromCart(item.id)}
                    style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid var(--border)', background: 'var(--bg2)', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--txt)' }}>−</button>
                  <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '.85rem', minWidth: 14, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => addToCart(item)}
                    style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: 'var(--verde)', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>+</button>
                </div>
                <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '.85rem', color: 'var(--txt)', minWidth: 52, textAlign: 'right' }}>${item.price * item.qty}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--txt2)' }}>Total</span>
              <span style={{ fontFamily: 'var(--mono)', fontWeight: 800, fontSize: '1.2rem' }}>${cartTotal}</span>
            </div>
            <button onClick={() => { placeOrder(); setShowCart(false); setTab(2); }}
              style={{ width: '100%', background: 'var(--verde)', color: '#fff', border: 'none', borderRadius: 16, padding: '16px', fontFamily: 'var(--font)', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 6px 24px rgba(0,185,107,.4)' }}>
              Confirmar pedido · ~10 min 🛵
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
