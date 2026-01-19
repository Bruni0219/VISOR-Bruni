import React, { useState, useEffect } from 'react';
import Icon from './components/Icon';
import Home from './components/home/Home';
import Events from './components/Events';
import Stats from './components/Stats';
import Settings from './components/Settings';
import Nav from './components/Nav';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [settingsView, setSettingsView] = useState('main');
  const [isSentryMode, setIsSentryMode] = useState(false);
  const [simulatedSpeed, setSimulatedSpeed] = useState(0);
  const [simulatedTilt, setSimulatedTilt] = useState(0);
  const [isConnected] = useState(true);

  // HUD State
  const [hudOptions, setHudOptions] = useState([
    { id: 'speed', label: '顯示即時時速', enabled: true },
    { id: 'nav', label: '顯示導航箭頭', enabled: true },
    { id: 'time', label: '顯示目前時間', enabled: true },
    { id: 'camera', label: '測速照相提醒', enabled: true },
    { id: 'calls', label: '顯示來電通知', enabled: false },
    { id: 'music', label: '顯示音樂資訊', enabled: false },
  ]);

  const toggleHudOption = (id: string) => {
    setHudOptions((prev) => prev.map((opt) => (opt.id === id ? { ...opt, enabled: !opt.enabled } : opt)));
  };

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedSpeed(Math.floor(Math.random() * (65 - 35 + 1) + 35));
      setSimulatedTilt(Math.floor(Math.random() * (15 - -5 + 1) + -5));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home
            isSentryMode={isSentryMode}
            simulatedSpeed={simulatedSpeed}
            simulatedTilt={simulatedTilt}
            isConnected={isConnected}
            setIsSentryMode={setIsSentryMode}
          />
        );
      case 'events':
        return <Events />;
      case 'stats':
        return <Stats />;
      case 'settings':
        return (
          <Settings
            hudOptions={hudOptions}
            toggleHudOption={toggleHudOption}
            settingsView={settingsView}
            setSettingsView={setSettingsView}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black font-sans p-0 sm:p-6 lg:p-8">
      {/* Device Frame */}
      <div className="w-full max-w-[420px] h-[100vh] sm:h-[880px] bg-slate-950 sm:rounded-[3.5rem] sm:border-[8px] sm:border-slate-800 overflow-hidden relative shadow-2xl flex flex-col ring-1 ring-white/10">
        {/* Dynamic Island Area / Status Bar */}
        <div className="bg-slate-950 px-6 pt-5 pb-2 flex justify-between items-center z-20 select-none">
          <div className="flex items-center gap-2">
            <Icon name="shield-check" size={18} className="text-cyan-400" />
            <h1 className="text-lg font-black text-white tracking-widest italic font-mono">V.I.S.O.R.</h1>
          </div>
          <div className="flex gap-3">
            <Icon name="bluetooth" size={16} className={isConnected ? 'text-blue-400' : 'text-slate-600'} />
            <Icon name="wifi" size={16} className={isConnected ? 'text-green-400' : 'text-slate-600'} />
            <div className="relative">
              <Icon name="bell" size={16} className="text-slate-400" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-5 scrollbar-hide relative z-10">{renderContent()}</div>

        {/* Bottom Navigation Dock */}
        <Nav activeTab={activeTab} setActiveTab={setActiveTab} setSettingsView={setSettingsView} />

        {/* Home Bar Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-slate-600/50 rounded-full z-30 pointer-events-none"></div>

        {/* Glassmorphism Gradient Overlay */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none z-0"></div>
      </div>
    </div>
  );
}

export default App;