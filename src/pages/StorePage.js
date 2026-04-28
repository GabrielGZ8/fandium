// src/pages/StorePage.js
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['todos', 'comida', 'bebidas'];

function MenuCard({ item, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    onAdd(item);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="card" style={{ marginBottom: 14, overflow: 'hidden' }}>
      {/* Image area */}
      <div style={{
        height: 140, background: 'linear-gradient(135deg,var(--dark2),var(--dark3))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '4rem', position: 'relative',
      }}>
        <span>{item.emoji}</span>
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: 'white', borderRadius: 100, padding: '4px 12px',
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem',
        }}>
          ${item.price}
        </div>
      </div>
      <div style={{ padding: '14px' }}>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{item.name}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--gray)', marginBottom: 14, lineHeight: 1.5 }}>{item.desc}</div>
        <button
          className={`btn btn-full ${added ? 'btn-dark' : 'btn-primary'}`}
          style={{ fontSize: '0.78rem', transition: 'all 0.2s' }}
          onClick={handleAdd}
        >
          {added ? '✓ Agregado' : 'PEDIR AHORA'}
        </button>
      </div>
    </div>
  );
}

function CartSheet({ cart, total, onRemove, onPlace, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 800,
      background: 'rgba(8,18,8,0.6)', backdropFilter: 'blur(4px)',
    }} onClick={onClose}>
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'white', borderRadius: '20px 20px 0 0',
          padding: '24px 20px calc(24px + env(safe-area-inset-bottom))',
          maxHeight: '80vh', overflowY: 'auto',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ width: 36, height: 4, background: 'var(--off)', borderRadius: 2, margin: '0 auto 20px' }} />
        <div style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: 20 }}>Tu pedido</div>

        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--gray)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🛒</div>
            <div style={{ fontSize: '0.9rem' }}>Tu carrito está vacío</div>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--off)' }}>
                <div style={{ width: 40, height: 40, background: 'var(--off)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>{item.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>x{item.qty} · ${item.price * item.qty}</div>
                </div>
                <button onClick={() => onRemove(item.id)} style={{ border: 'none', background: 'none', color: 'var(--gray)', cursor: 'pointer', fontSize: '1.1rem', padding: 4 }}>✕</button>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', fontWeight: 700, fontSize: '1rem', borderTop: '2px solid var(--dark)' }}>
              <span>Total</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>${total}</span>
            </div>

            <div style={{ background: 'rgba(0,232,122,0.08)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: 16, fontSize: '0.78rem', color: 'var(--green-dark)', fontWeight: 500 }}>
              📍 Entrega en tu asiento · Zona A-12 · 8-12 min
            </div>

            <button className="btn btn-primary btn-full" onClick={onPlace} style={{ fontSize: '0.9rem', fontWeight: 700 }}>
              Confirmar pedido · ${total}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function OrderStatus({ order }) {
  const statuses = ['Recibido', 'En preparación', 'En camino', 'Entregado'];
  const current = statuses.indexOf(order.status);

  return (
    <div className="card" style={{ padding: '16px', marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Pedido #{order.id.slice(-4)}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem' }}>${order.total}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
        {statuses.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
              background: i <= current ? 'var(--green)' : 'var(--off)',
              transition: 'background 0.3s',
            }} />
            {i < statuses.length - 1 && (
              <div style={{ flex: 1, height: 2, background: i < current ? 'var(--green)' : 'var(--off)', transition: 'background 0.3s' }} />
            )}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="pill pill-green" style={{ fontSize: '0.62rem' }}>{order.status}</span>
        {order.eta && <span style={{ fontSize: '0.72rem', color: 'var(--gray)' }}>ETA {order.eta}</span>}
      </div>
    </div>
  );
}

export default function StorePage() {
  const { menu, cart, orders, addToCart, removeFromCart, placeOrder, cartTotal, cartCount, fanScore } = useApp();
  const [category, setCategory] = useState('todos');
  const [showCart, setShowCart] = useState(false);
  const [tab, setTab] = useState('menu'); // 'menu' | 'orders'

  const filtered = category === 'todos' ? menu : menu.filter(m => m.category === category);
  const isLowScore = Math.round(fanScore.overall) < 50;

  const handlePlaceOrder = () => {
    placeOrder();
    setShowCart(false);
  };

  return (
    <div className="page" style={{ padding: 'calc(var(--nav-h) + 0px) 0 calc(var(--bottom-h) + 16px)' }}>

      {/* Header */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
          <div>
            <h1 style={{ fontWeight: 800, fontSize: '1.6rem', letterSpacing: '-0.03em', lineHeight: 1.1 }}>PEDIDOS AL<br />ASIENTO</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--green-dark)', letterSpacing: '0.06em' }}>SERVICIO ACTIVO · ZONA A-12</span>
            </div>
          </div>
          {cartCount > 0 && (
            <button
              className="btn btn-dark btn-sm"
              onClick={() => setShowCart(true)}
              style={{ position: 'relative', flexShrink: 0 }}
            >
              🛒 {cartCount}
            </button>
          )}
        </div>

        {/* Flash offer when low FanScore */}
        {isLowScore && (
          <div style={{ background: 'linear-gradient(135deg,var(--red),#ff6b35)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', marginTop: 12, color: 'white' }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 4, opacity: 0.9 }}>⚡ ¡OFERTA RELÁMPAGO!</div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>30% Off en Hot Dogs</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: 2 }}>Solo por los próximos 15 minutos mientras el juego está en pausa.</div>
            <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>FANSCORE</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem' }}>{Math.round(fanScore.overall)}</span>
              <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>(TRANQUILIDAD)</span>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginTop: 16, marginBottom: 12 }}>
          {['menu', 'orders'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 18px', borderRadius: 100, border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.05em',
                background: tab === t ? 'var(--dark)' : 'var(--off)',
                color: tab === t ? 'var(--green)' : 'var(--gray)',
                transition: 'all 0.2s',
              }}
            >
              {t === 'menu' ? 'MENÚ' : `PEDIDOS${orders.length ? ` (${orders.length})` : ''}`}
            </button>
          ))}
        </div>

        {/* Category filter */}
        {tab === 'menu' && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 2, scrollbarWidth: 'none' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '6px 14px', borderRadius: 100, border: '1.5px solid', cursor: 'pointer',
                  fontFamily: 'var(--font)', fontWeight: 600, fontSize: '0.72rem',
                  whiteSpace: 'nowrap', flexShrink: 0,
                  borderColor: category === cat ? 'var(--green)' : 'var(--card-border)',
                  background: category === cat ? 'rgba(0,232,122,0.08)' : 'white',
                  color: category === cat ? 'var(--green-dark)' : 'var(--gray)',
                  transition: 'all 0.2s',
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '0 16px' }}>
        {tab === 'menu' ? (
          <>
            {filtered.map(item => (
              <MenuCard key={item.id} item={item} onAdd={addToCart} />
            ))}

            {/* Jersey post-gol suggestion */}
            <div className="card" style={{ overflow: 'hidden', marginBottom: 14 }}>
              <div style={{ height: 160, background: 'linear-gradient(180deg,#0a1a2e 0%,#1a0a0a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ fontSize: '5rem', filter: 'drop-shadow(0 0 20px rgba(255,59,92,0.4))' }}>👕</div>
                <div style={{ position: 'absolute', bottom: 12, left: 14 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'white', fontSize: '1.4rem', opacity: 0.15 }}>10</div>
                </div>
              </div>
              <div style={{ padding: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <span style={{ color: 'var(--red)', fontSize: '0.8rem' }}>⚽</span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--red)', textTransform: 'uppercase' }}>Sugerencia post-gol</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 8 }}>JERSEY OFICIAL<br />JUGADOR #10</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray)', marginBottom: 16 }}>¡Qué clase de gol! Celebra la victoria con la piel del capitán. Disponible para entrega inmediata en tu asiento.</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>DETALLES</button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>COMPRAR</button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--gray)' }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>📦</div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Sin pedidos aún</div>
                <div style={{ fontSize: '0.82rem' }}>Ve al menú y haz tu primer pedido</div>
              </div>
            ) : (
              orders.map(order => <OrderStatus key={order.id} order={order} />)
            )}
          </>
        )}
      </div>

      {showCart && (
        <CartSheet
          cart={cart}
          total={cartTotal}
          onRemove={removeFromCart}
          onPlace={handlePlaceOrder}
          onClose={() => setShowCart(false)}
        />
      )}
    </div>
  );
}
