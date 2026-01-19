import React from 'react';
import Icon from './Icon';

interface NavButtonProps {
  iconName: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ iconName, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1.5 p-2 rounded-lg transition-all duration-300 w-16 ${
      isActive ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
    }`}
  >
    <div className={`transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
      <Icon name={iconName} size={24} strokeWidth={isActive ? 2.5 : 2} />
    </div>
    <span className={`text-[10px] font-medium transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-70'}`}>
      {label}
    </span>
  </button>
);

interface NavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setSettingsView: (view: string) => void;
}

const Nav: React.FC<NavProps> = ({ activeTab, setActiveTab, setSettingsView }) => {
  return (
    <div className="bg-slate-900/80 backdrop-blur-xl p-2 pb-6 border-t border-white/5 absolute bottom-0 w-full z-20 rounded-t-3xl">
      <div className="flex justify-around items-center px-2">
        <NavButton
          iconName="shield"
          label="監控"
          isActive={activeTab === 'home'}
          onClick={() => {
            setActiveTab('home');
            setSettingsView('main');
          }}
        />
        <NavButton
          iconName="video"
          label="事件"
          isActive={activeTab === 'events'}
          onClick={() => {
            setActiveTab('events');
            setSettingsView('main');
          }}
        />
        <NavButton
          iconName="activity"
          label="戰情"
          isActive={activeTab === 'stats'}
          onClick={() => {
            setActiveTab('stats');
            setSettingsView('main');
          }}
        />
        <NavButton
          iconName="settings-2"
          label="設定"
          isActive={activeTab === 'settings'}
          onClick={() => {
            setActiveTab('settings');
            setSettingsView('main');
          }}
        />
      </div>
    </div>
  );
};

export default Nav;
