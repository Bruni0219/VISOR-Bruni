import React from 'react';
import Icon from './Icon';
import HUDPreview from './HUDPreview';

interface HudOption {
  id: string;
  label: string;
  enabled: boolean;
}

interface SettingsProps {
  hudOptions: HudOption[];
  toggleHudOption: (id: string) => void;
  settingsView: string;
  setSettingsView: (view: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ hudOptions, toggleHudOption, settingsView, setSettingsView }) => {
  if (settingsView === 'hud') {
    return (
      <div className="space-y-6 animate-fadeIn pb-24">
        <div className="flex items-center gap-3 mb-4 sticky top-0 bg-slate-900/90 p-2 -mx-2 backdrop-blur z-10">
          <button
            onClick={() => setSettingsView('main')}
            className="p-2 rounded-full hover:bg-slate-800 transition-colors"
          >
            <Icon name="arrow-left" size={20} className="text-white" />
          </button>
          <h2 className="text-xl font-bold text-white">HUD 顯示配置</h2>
        </div>

        <HUDPreview options={hudOptions} />

        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-cyan-400 text-sm font-bold mb-3 uppercase tracking-wider">顯示內容開關</h3>
            {hudOptions.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center py-3 border-b border-slate-700/50 last:border-0"
              >
                <span className="text-white text-sm">{item.label}</span>
                <div
                  onClick={() => toggleHudOption(item.id)}
                  className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                    item.enabled ? 'bg-cyan-600' : 'bg-slate-600'
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                      item.enabled ? 'translate-x-6' : ''
                    }`}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4">
            <h3 className="text-cyan-400 text-sm font-bold mb-3 uppercase tracking-wider">OLED 亮度</h3>
            <div className="flex items-center gap-3">
              <Icon name="sun" size={16} className="text-slate-400" />
              <input
                type="range"
                className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                defaultValue="80"
              />
              <Icon name="sun" size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-24">
      <h2 className="text-xl font-bold text-white">個人化設定</h2>

      <div className="space-y-4">
        {/* AI Parameters Card */}
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-cyan-400 text-sm font-bold mb-4 uppercase tracking-wider flex items-center gap-2">
              <Icon name="cpu" size={16} /> AI 防護參數
            </h3>

            <div className="mb-6">
              <div className="flex justify-between text-white text-sm mb-2">
                <span>後方逼車警示距離</span>
                <span className="text-cyan-400 font-mono">8.0m</span>
              </div>
              <input
                type="range"
                className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                defaultValue="40"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>近</span>
                <span>遠</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-white text-sm mb-2">
                <span>傾角警示閾值</span>
                <span className="text-cyan-400 font-mono">35°</span>
              </div>
              <input
                type="range"
                className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                defaultValue="70"
              />
            </div>
          </div>
        </div>

        {/* HUD Settings Entry */}
        <button
          onClick={() => setSettingsView('hud')}
          className="w-full bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center group hover:border-cyan-500/50 hover:bg-slate-750 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="bg-cyan-900/30 p-3 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform">
              <Icon name="monitor" size={24} />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-sm">HUD 顯示配置</div>
              <div className="text-slate-400 text-xs mt-0.5">自定義頭盔顯示內容</div>
            </div>
          </div>
          <Icon name="chevron-right" className="text-slate-500 group-hover:text-white transition-colors" />
        </button>

        <button className="w-full bg-slate-800 text-red-400 py-4 rounded-xl font-bold border border-slate-700 hover:bg-slate-700/80 hover:border-red-500/30 transition-all flex items-center justify-center gap-2">
          <Icon name="log-out" size={18} />
          登出 V.I.S.O.R.
        </button>
      </div>
    </div>
  );
};

export default Settings;
