// src/App.js
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import TopNav      from './components/TopNav';
import BottomNav   from './components/BottomNav';
import Toast       from './components/Toast';
import HomeScreen         from './pages/HomeScreen';
import ChallengeScreen    from './pages/ChallengeScreen';
import RankingScreen      from './pages/RankingScreen';
import StoreScreen        from './pages/StoreScreen';
import MapScreen          from './pages/MapScreen';
import GreenScreen        from './pages/GreenScreen';
import TicketScreen       from './pages/TicketScreen';
import ProfileScreen      from './pages/ProfileScreen';
import OperatorScreen     from './pages/OperatorScreen';
import BlindScreen        from './pages/BlindScreen';
import SmartEntryScreen   from './pages/SmartEntryScreen';
import FanInsightsScreen  from './pages/FanInsightsScreen';
import LLMAssistantScreen from './pages/LLMAssistantScreen';
import MomentosScreen    from './pages/MomentosScreen';
import './index.css';

const SCREENS = {
  home: HomeScreen, challenge: ChallengeScreen, ranking: RankingScreen,
  store: StoreScreen, map: MapScreen, green: GreenScreen,
  ticket: TicketScreen, profile: ProfileScreen,
  operator: OperatorScreen, blind: BlindScreen,
  smartentry: SmartEntryScreen, insights: FanInsightsScreen,
  assistant: LLMAssistantScreen, momentos: MomentosScreen,
};

function Layout() {
  const { screen } = useApp();
  const isOp = screen === 'operator';
  const isFullScreen = screen === 'operator' || screen === 'blind';
  const Screen = SCREENS[screen] || HomeScreen;
  return (
    <div style={{ maxWidth:430, margin:'0 auto', position:'relative', minHeight:'100vh', background:'var(--bg)' }}>
      {!isFullScreen && <TopNav />}
      <div key={screen} style={{ animation:'fadeUp .22s ease' }}>
        <Screen />
      </div>
      {!isFullScreen && <BottomNav />}
      <Toast />
    </div>
  );
}

export default function App() {
  return <AppProvider><Layout /></AppProvider>;
}
