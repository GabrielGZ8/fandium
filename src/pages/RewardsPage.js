// src/pages/RewardsPage.js
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

function TrophyCard({ trophy }) {
  return (
    <div style={{
      background: trophy.unlocked ? 'white' : 'var(--off)',
      border: `1px solid ${trophy.unlocked ? 'var(--card-border)' : 'transparent'}`,
      borderRadius: 'var(--radius-sm)',
      padding: '16px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 8, textAlign: 'center',
      opacity: trophy.unlocked ? 1 : 0.55,
      transition: 'all 0.2s',
    }}>
      <div style={{ fontSize: '1.8rem', filter: trophy.unlocked ? 'none' : 'grayscale(1)' }}>{trophy.icon}</div>
      <div style={{ fontWeight: 700, fontSize: '0.78rem', lineHeight: 1.2 }}>{trophy.name}</div>
      <div style={{ fontSize: '0.65rem', color: 'var(--gray)', lineHeight: 1.3 }}>
        {trophy.unlocked ? trophy.desc : `LOCKED: ${trophy.desc}`}
      </div>
      {trophy.progress && (
        <div style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--green-dark)' }}>{trophy.progress}</div>
      )}
    </div>
  );
}

function AchievementRow({ achievement }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--off)', cursor: 'pointer' }}>
      <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: `${achievement.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>🏆</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{achievement.title}</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--gray)', marginTop: 2 }}>{achievement.desc}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ background: `${achievement.color}15`, padding: '4px 10px', borderRadius: 100, fontSize: '0.7rem', fontWeight: 700, color: achievement.color }}>
          +{achievement.pts}
        </div>
        <span style={{ color: 'var(--gray)', fontSize: '0.8rem' }}>›</span>
      </div>
    </div>
  );
}

export default function RewardsPage() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = ['overview', 'trophies', 'history'];

  return (
    <div className="page" style={{ padding: 'calc(var(--nav-h) + 16px) 16px calc(var(--bottom-h) + 16px)' }}>

      {/* Profile Header */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg,var(--dark2),var(--dark3))',
            border: '3px solid var(--green)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2rem',
          }}>👤</div>
          <div style={{
            position: 'absolute', bottom: 0, right: -4,
            background: 'var(--green)', color: 'var(--dark)',
            fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.06em',
            padding: '3px 7px', borderRadius: 100,
          }}>LEGEND</div>
        </div>
        <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase', marginBottom: 4 }}>PROFILE OVERVIEW</div>
        <div style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.02em', marginBottom: 6 }}>{user.name.toUpperCase()}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--gray)', maxWidth: 260, margin: '0 auto', lineHeight: 1.5 }}>Season ticket holder. Bleeding green from the North Stand.</div>
      </div>

      {/* FanPoints Balance */}
      <div style={{
        background: 'linear-gradient(135deg,var(--dark2) 0%,var(--dark3) 100%)',
        borderRadius: 'var(--radius)', padding: '22px', marginBottom: 16,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(0,232,122,0.07)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem' }}>⚡</div>
          <span style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>FANPOINTS BALANCE</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2.8rem', fontWeight: 700, color: 'white', letterSpacing: '-0.04em' }}>
            {user.fanPoints.toLocaleString()}
          </span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>PTS</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>Redeem Store →</button>
          <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}>History</button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', marginBottom: 6, textTransform: 'uppercase' }}>GLOBAL RANK</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--green)' }}>#{user.globalRank}</div>
        </div>
        <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', marginBottom: 6, textTransform: 'uppercase' }}>ATTENDANCE</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.8rem', fontWeight: 700 }}>{user.attendanceRate}%</div>
        </div>
      </div>

      {/* Streak + Tier */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        <div className="card" style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gray)', textTransform: 'uppercase', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            📅 STREAK
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.8rem', fontWeight: 700 }}>{user.streak}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--gray)' }}>Consecutive Matches</div>
        </div>
        <div style={{ background: 'var(--green)', borderRadius: 'var(--radius)', padding: '16px' }}>
          <div style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(8,18,8,0.6)', textTransform: 'uppercase', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            🛡 TIER
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--dark)', lineHeight: 1.2, marginBottom: 4 }}>{user.tier}</div>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(8,18,8,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>GOLD STATUS UNLOCKED</div>
        </div>
      </div>

      {/* Trophy Room */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.01em' }}>TROPHY ROOM</div>
          <button style={{ border: 'none', background: 'none', fontSize: '0.72rem', fontWeight: 600, color: 'var(--green-dark)', cursor: 'pointer' }}>VIEW ALL</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {user.trophies.map(t => <TrophyCard key={t.id} trophy={t} />)}
        </div>
      </div>

      {/* Recent Achievements */}
      <div>
        <div style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.01em', marginBottom: 4 }}>RECENT ACHIEVEMENTS</div>
        {user.recentAchievements.map(a => <AchievementRow key={a.id} achievement={a} />)}
      </div>
    </div>
  );
}
