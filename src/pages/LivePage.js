// src/pages/LivePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import FanScoreGauge from '../components/FanScoreGauge';

function ChallengeCard({ challenge, onRespond }) {
  const [timeLeft, setTimeLeft] = useState(challenge.timeLeft);
  const [responding, setResponding] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setTimeLeft(p => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, [done]);

  const handleRespond = () => {
    setResponding(true);
    setTimeout(() => { setDone(true); onRespond(challenge.reward); }, 1200);
  };

  if (done) return (
    <div style={{ background: 'linear-gradient(135deg,var(--dark2),var(--dark3))', borderRadius: 'var(--radius)', padding: '20px', color: 'white', textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏆</div>
      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--green)' }}>+{challenge.reward} FanPoints</div>
      <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>¡Reto completado!</div>
    </div>
  );

  return (
    <div style={{ background: 'linear-gradient(135deg,var(--dark2),var(--dark3))', borderRadius: 'var(--radius)', padding: '20px', color: 'white', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: `${(timeLeft / challenge.timeLeft) * 100}%`, background: 'rgba(0,232,122,0.06)', transition: 'width 1s linear' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <span className="pill pill-green" style={{ fontSize: '0.62rem' }}>⚡ RETO ACTIVO</span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.4rem', fontWeight: 700, color: timeLeft < 10 ? 'var(--red)' : 'var(--green)' }}>
            {timeLeft}s
          </div>
        </div>
        <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>{challenge.title}</div>
        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', marginBottom: 16 }}>{challenge.desc}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--green)', fontWeight: 600 }}>+{challenge.reward} pts</span>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleRespond}
            disabled={responding || timeLeft === 0}
            style={{ minWidth: 100 }}
          >
            {responding ? '...' : timeLeft === 0 ? 'Tiempo' : '¡Participar!'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionBar({ label, value }) {
  const color = value >= 85 ? 'var(--red)' : value >= 70 ? '#FF8C00' : 'var(--green)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ width: 28, fontSize: '0.72rem', fontWeight: 600, color: 'var(--gray)', fontFamily: 'var(--font-mono)' }}>{label}</span>
      <div style={{ flex: 1, height: 8, background: 'var(--off)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 4, transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)', boxShadow: `0 0 8px ${color}60` }} />
      </div>
      <span style={{ width: 28, fontSize: '0.72rem', fontWeight: 700, fontFamily: 'var(--font-mono)', textAlign: 'right' }}>{Math.round(value)}</span>
    </div>
  );
}

export default function LivePage() {
  const { match, fanScore, challenges, addFanPoints, showToast } = useApp();
  const navigate = useNavigate();

  const handleChallengeRespond = (pts) => {
    addFanPoints(pts);
    showToast(`+${pts} FanPoints ganados 🎉`, 'success');
  };

  return (
    <div className="page" style={{ padding: 'calc(var(--nav-h) + 16px) 16px calc(var(--bottom-h) + 16px)' }}>

      {/* Scoreboard */}
      <div className="card" style={{ padding: '20px', marginBottom: 16, background: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase', marginBottom: 4 }}>LOCAL</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.8rem', fontWeight: 700, lineHeight: 1 }}>{match.homeScore}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '0 16px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,200,80,0.1)', padding: '4px 12px', borderRadius: 100, marginBottom: 8 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--green-dark)' }}>LIVE {match.minute}'</span>
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--gray)' }}>VS</div>
          </div>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase', marginBottom: 4 }}>VISITANTE</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.8rem', fontWeight: 700, lineHeight: 1 }}>{match.awayScore}</div>
          </div>
        </div>
      </div>

      {/* FanScore */}
      <div className="card" style={{ padding: '24px 20px', marginBottom: 16, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FanScoreGauge score={Math.round(fanScore.overall)} size={190} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,232,122,0.08)', padding: '6px 14px', borderRadius: 100 }}>
            <span style={{ color: 'var(--green)', fontSize: '0.75rem' }}>↗</span>
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--green-dark)' }}>+{fanScore.peak}% Peak</span>
          </div>
        </div>
      </div>

      {/* AI Predictor */}
      <div className="card" style={{ padding: '18px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase' }}>AI PREDICTOR</span>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--off)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>🤖</div>
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--gray)', marginBottom: 6 }}>Probabilidad de gol</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--blue)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          {Math.round(fanScore.goalProbability)}%
          <span style={{ fontSize: '1rem' }}>↗</span>
        </div>
        <div style={{ height: 6, background: 'var(--off)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${fanScore.goalProbability}%`, background: 'var(--blue)', borderRadius: 3, transition: 'width 1s' }} />
        </div>
      </div>

      {/* Most Active Zone */}
      <div className="card" style={{ padding: '18px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase', marginBottom: 6 }}>ZONA MÁS ACTIVA</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--red)' }}>{fanScore.topSection}</div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', color: 'var(--gray)' }}>{fanScore.topDb}DB NOISE LEVEL</div>
          </div>
          <div style={{ position: 'relative', width: 44, height: 44 }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.1rem', position: 'relative', zIndex: 1 }}>📍</div>
            <div className="pulse-ring" style={{ width: '100%', height: '100%', top: 0, left: 0, borderColor: 'var(--red)' }} />
          </div>
        </div>
      </div>

      {/* Section Scores */}
      <div className="card" style={{ padding: '18px', marginBottom: 16 }}>
        <div className="section-title">SCORE POR SECCIÓN</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Object.entries(fanScore.sections).map(([section, val]) => (
            <SectionBar key={section} label={section} value={val} />
          ))}
        </div>
      </div>

      {/* Active Challenge */}
      {challenges.filter(c => c.active).map(ch => (
        <div key={ch.id} style={{ marginBottom: 16 }}>
          <ChallengeCard challenge={ch} onRespond={handleChallengeRespond} />
        </div>
      ))}

      {/* Live Heatmap card */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: 8 }}>
        <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gray)' }}>LIVE HEATMAP</span>
          <button onClick={() => {}} style={{ border: 'none', background: 'none', fontSize: '0.72rem', fontWeight: 600, color: 'var(--green-dark)', cursor: 'pointer' }}>FULL MAP VIEW</button>
        </div>
        <div style={{ height: 160, background: 'linear-gradient(180deg,var(--dark2) 0%,var(--dark3) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          {/* Simulated stadium heatmap */}
          <svg width="260" height="140" viewBox="0 0 260 140">
            <ellipse cx="130" cy="70" rx="120" ry="60" fill="none" stroke="rgba(0,232,122,0.2)" strokeWidth="2" />
            <ellipse cx="130" cy="70" rx="80" ry="40" fill="none" stroke="rgba(0,232,122,0.15)" strokeWidth="1.5" />
            <rect x="90" y="40" width="80" height="60" rx="6" fill="rgba(0,200,80,0.15)" stroke="rgba(0,232,122,0.3)" strokeWidth="1" />
            <circle cx="130" cy="70" r="12" fill="none" stroke="rgba(0,232,122,0.3)" strokeWidth="1" />
            {/* Heat dots */}
            {[[40,30],[220,30],[40,110],[220,110],[130,20],[130,120]].map(([x,y],i) => (
              <circle key={i} cx={x} cy={y} r={12} fill={`rgba(255,${i<2?60:i<4?140:200},50,0.35)`} />
            ))}
            <circle cx="40" cy="30" r="16" fill="rgba(255,59,92,0.4)" />
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%,100%{opacity:1;transform:scale(1)}
          50%{opacity:0.6;transform:scale(0.8)}
        }
      `}</style>
    </div>
  );
}
