// src/pages/LLMAssistantScreen.js
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icons';

const SUGGESTIONS = [
  '¿Cuándo llega mi pedido?',
  '¿Dónde está el baño más cercano?',
  '¿Cuál es el FanScore de la sección Norte?',
  '¿Qué puerta tiene menos espera ahora?',
  '¿Cómo gano más FanPoints?',
  '¿Cuántos FanGreen puntos tengo?',
];

const HARDCODED = [
  {
    patterns: ['pedido', 'llega', 'entrega', 'orden', 'comi', 'cerveza', 'taco', 'nachos', 'hot dog', 'agua', 'café'],
    responses: [
      (ctx) => `Tu pedido está en preparación y llegará en aproximadamente 9-13 minutos a tu asiento A-12. El repartidor sale desde Comida Oeste, el punto más cercano y sin saturación. ¡Ya casi! 🛵`,
      (ctx) => `Veo que tienes un pedido activo. En días de alta demanda puede tardar hasta 15 minutos, pero hoy vamos bien. Te avisaremos por aquí cuando esté en camino. ¡Aguanta! 🍺`,
    ]
  },
  {
    patterns: ['baño', 'sanitario', 'wc', 'servicio'],
    responses: [
      (ctx) => `Los baños más cercanos a tu Zona A-12 son los de Norte: disponibles ahora sin espera. Los de Sur tienen ~5 minutos de cola. Están a unos 90 metros caminando hacia la entrada norte. 🚻`,
    ]
  },
  {
    patterns: ['puerta', 'salida', 'entrada', 'acceso', 'gate'],
    responses: [
      (ctx) => `La Puerta 7 Norte está completamente libre ahora mismo. El Acceso Principal y la Puerta 2 SE también con flujo normal. Evita la Puerta 6 Sur que tiene algo de cola. 🚪`,
    ]
  },
  {
    patterns: ['fanscore', 'score', 'puntos', 'fanpoints', 'cuántos puntos', 'mis puntos'],
    responses: [
      (ctx) => `Tu FanScore actual es ${ctx.fanScore}/100, ¡muy bien! La sección Norte Brava lidera con 92. Para subir más: participa en retos del partido, haz pedidos y registra acciones verdes. ⚡`,
      (ctx) => `Tienes ${ctx.fanPts?.toLocaleString()} FanPoints acumulados. Úsalos en momentos o canjéalos en merch. Con tu FanScore de ${ctx.fanScore} tienes acceso a las mejores ofertas Surge. 🏆`,
    ]
  },
  {
    patterns: ['green', 'verde', 'sustentable', 'ecología', 'recicl', 'metro', 'greenpoints'],
    responses: [
      (ctx) => `Tienes ${ctx.greenPts} FanGreen puntos. Para ganar más: recicla tu vaso (+20 pts), viaja en metro la próxima vez (+50 pts), o usa botella propia en el dispensador (+40 pts). ¡Planeta feliz y score más alto! 🌿`,
    ]
  },
  {
    patterns: ['marcador', 'resultado', 'gol', 'partido', 'minuto', 'juego', 'cómo vamos'],
    responses: [
      (ctx) => `Marcador actual: ${ctx.match?.home}-${ctx.match?.away} en el minuto ${ctx.match?.min}'. ¡Vamos ganando! La probabilidad de gol en los próximos minutos es alta, no te despegues del asiento. ⚽🔥`,
    ]
  },
  {
    patterns: ['merch', 'jersey', 'camiseta', 'ropa', 'gorra', 'bufanda', 'tienda', 'comprar'],
    responses: [
      (ctx) => `En Merch tienes jerseys, gorras y bufandas con entrega en tu asiento. El Jersey Titular #10 de Ramírez está LIMITADO y quedan solo 7 unidades. ¡Aprovecha antes de que se agoten! 👕`,
    ]
  },
  {
    patterns: ['hola', 'buenas', 'hey', 'hi', 'qué tal', 'como estas', 'cómo estás', 'buenos'],
    responses: [
      (ctx) => `¡Hola! Estamos en un partido increíble, minuto ${ctx.match?.min}' con marcador ${ctx.match?.home}-${ctx.match?.away}. Puedo ayudarte con pedidos, información del estadio, tu FanScore y más. ¿En qué te ayudo? 🎉`,
    ]
  },
  {
    patterns: ['ayuda', 'qué puedes', 'para qué', 'funciones', 'cómo funciona', 'qué haces'],
    responses: [
      (ctx) => `Puedo ayudarte con: 🛵 estado de pedidos al asiento · 🚻 baños y puertas sin espera · ⚡ FanScore y cómo subirlo · 🌿 puntos FanGreen · ⚽ info del partido · 🛍️ merch y menú. ¡Pregunta lo que necesites!`,
    ]
  },
  {
    patterns: ['comida', 'comer', 'hambre', 'menú', 'menu', 'qué hay', 'qué tienen'],
    responses: [
      (ctx) => `El menú tiene: Cerveza $120, Tacos x3 $180, Nachos $145, Hot Dog $95, Agua $35 y Café $65. ¡Ahora hay promo 2×1 en Cerveza Modelo por tiempo limitado! Todo llega directo a tu Asiento A-12. 🍺🌮`,
    ]
  },
  {
    patterns: ['gracias', 'thanks', 'perfecto', 'genial', 'excelente', 'bien', 'ok'],
    responses: [
      (ctx) => `¡Con mucho gusto! Disfruta el partido, vamos ${ctx.match?.home}-${ctx.match?.away} en el minuto ${ctx.match?.min}'. Si necesitas algo más, aquí estoy. ¡VAMOS! 🔥`,
    ]
  },
];

function getHardcodedResponse(text, ctx) {
  const lower = text.toLowerCase();
  for (const entry of HARDCODED) {
    if (entry.patterns.some(p => lower.includes(p))) {
      const fn = entry.responses[Math.floor(Math.random() * entry.responses.length)];
      return fn(ctx);
    }
  }
  return null;
}

function buildSystemPrompt(ctx) {
  return `Eres el asistente de Fan-dium, una app para fans en el estadio Guadalajara.
Responde en español, de forma breve y útil (máximo 3 oraciones).
Usa un tono amigable y entusiasta (estás en un partido de fútbol).
No uses markdown, bullets ni formato especial solo texto plano.

Contexto actual del usuario:
- Partido: ${ctx.match.home} local vs ${ctx.match.away} visitante (minuto ${ctx.match.min})
- FanScore del usuario: ${ctx.fanScore}/100
- FanPoints: ${ctx.fanPts?.toLocaleString()}
- Asiento: A-12, Sección Norte Brava, Puerta 7 Norte
- Pedidos activos: ${ctx.orders.length > 0 ? ctx.orders.map(o => `${o.status} (${o.eta || 'entregado'})`).join(', ') : 'ninguno'}
- GreenPoints: ${ctx.greenPts}
- Sección más activa: ${ctx.sections[0]?.name || 'Norte Brava'} con score ${Math.round(ctx.sections[0]?.score || 92)}
- Estado puertas: Puerta 7 sin espera, Puerta 6 con cola de 8 min
- Baños Norte: disponibles, Baños Sur: 5 min de espera`;
}

export default function LLMAssistantScreen() {
  const ctx = useApp();
  const { fanScore, fanPts, greenPts, match, orders, sections } = ctx;
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `¡Hola! Soy tu asistente Fan-dium ✨ Estamos en el min ${match.min}' con marcador ${match.home}–${match.away}. ¿En qué te ayudo?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMsg = text.trim();
    if (!userMsg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    const hardcoded = getHardcodedResponse(userMsg, { fanScore, fanPts, greenPts, match, orders, sections });

    if (hardcoded) {
      await new Promise(r => setTimeout(r, 700 + Math.random() * 700));
      setMessages(prev => [...prev, { role: 'assistant', content: hardcoded }]);
      setLoading(false);
      return;
    }

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: buildSystemPrompt({ fanScore, fanPts, greenPts, match, orders, sections }),
          messages: [...history, { role: 'user', content: userMsg }],
        }),
      });
      const data = await response.json();
      const reply = data.content?.find(b => b.type === 'text')?.text || 'No pude obtener respuesta.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Ups, tuve un problema de conexión. Intenta de nuevo.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--nav-h) - var(--bot-h))', marginTop: 'var(--nav-h)', background: 'var(--bg)', fontFamily: 'var(--font)' }}>
      {/* Header */}
      <div style={{ background: 'rgba(255,255,255,.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13, background: 'linear-gradient(135deg, var(--azul), var(--violeta))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '1.1rem' }}>✨</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: '1rem' }}>Asistente Fan-dium</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--verde)', animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
            <span style={{ fontSize: '.65rem', color: 'var(--verde-mid)', fontWeight: 700 }}>IA contextual · Min {match.min}'</span>
          </div>
        </div>
        <div style={{ background: 'var(--azul-lt)', color: 'var(--azul-mid)', borderRadius: 10, padding: '5px 10px', fontSize: '.62rem', fontWeight: 800 }}>
          Score {fanScore}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            {m.role === 'assistant' && (
              <div style={{ fontSize: '.6rem', fontWeight: 700, color: 'var(--txt3)', marginBottom: 4, paddingLeft: 4 }}>Fan-dium IA</div>
            )}
            <div style={{
              maxWidth: '85%', padding: '12px 15px',
              borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              background: m.role === 'user' ? 'var(--verde)' : 'var(--surface)',
              color: m.role === 'user' ? '#fff' : 'var(--txt)',
              border: m.role === 'user' ? 'none' : '1px solid var(--border)',
              fontSize: '.85rem', lineHeight: 1.6, fontWeight: 400,
              boxShadow: 'var(--shadow-sm)',
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ padding: '12px 16px', borderRadius: '18px 18px 18px 4px', background: 'var(--surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--verde)', animation: 'pulse-dot 1.2s ease-in-out infinite', animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length < 3 && (
        <div style={{ padding: '0 16px 10px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} onClick={() => sendMessage(s)}
              style={{ padding: '8px 15px', borderRadius: 100, border: '1.5px solid var(--border)', background: 'var(--surface)', color: 'var(--txt2)', fontFamily: 'var(--font)', fontWeight: 600, fontSize: '.72rem', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '8px 16px 10px', background: 'rgba(255,255,255,.97)', backdropFilter: 'blur(20px)', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', background: 'var(--bg2)', borderRadius: 16, padding: '8px 8px 8px 14px', border: '1.5px solid var(--border)' }}>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
            placeholder="Pregúntame lo que quieras..."
            style={{ flex: 1, border: 'none', background: 'transparent', fontFamily: 'var(--font)', fontSize: '.88rem', color: 'var(--txt)', outline: 'none', resize: 'none', lineHeight: 1.4 }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            style={{ width: 36, height: 36, borderRadius: 12, border: 'none', background: input.trim() ? 'var(--verde)' : 'var(--border)', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background .2s' }}>
            <Icon name="arrow" size={16} color={input.trim() ? '#fff' : 'var(--txt3)'} sw={2.2} />
          </button>
        </div>
        <div style={{ fontSize: '.6rem', color: 'var(--txt3)', textAlign: 'center', marginTop: 6 }}>
          Contexto: partido en vivo · tu sección · pedidos · gates
        </div>
      </div>
    </div>
  );
}
