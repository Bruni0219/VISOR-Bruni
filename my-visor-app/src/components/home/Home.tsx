import React from 'react';
import Icon from '../Icon';

interface HomeProps {
  isSentryMode: boolean; //哨兵模式
  simulatedSpeed: number; //速度模擬
  simulatedTilt: number; //傾角模擬
  isConnected: boolean; //系統連線中
  setIsSentryMode: (value: boolean) => void; //哨兵模式開關
}

const Home: React.FC<HomeProps> = ({
  isSentryMode,
  simulatedSpeed,
  simulatedTilt,
  isConnected,
  setIsSentryMode,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn pb-24"> 
    {/* 頁面主容器：控制子元件間距、淡入動畫、底部留白(避免被導航欄遮擋) */}
    
      {/* System Status Card */} 
      <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 relative overflow-hidden group">
      {/* 系統卡片外框：深色背景、圓角、陰影、細邊框，並限制子元素不超出邊界 */}
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
        {/* 背景裝飾容器(盾牌圖)：定位於右上角，設定初始透明度與懸停時的淡入動畫 */}
          <Icon name="shield" size={120} className="text-cyan-400" />
          {/* 裝飾圖示：使用盾牌造型、設定大尺寸並套用青色主題色 */}
        </div>

        <div className="flex justify-between items-start mb-4 relative z-10">
          <div>
            <h2 className="text-slate-400 text-sm font-medium">系統狀態</h2>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}
              ></span>
              <span className="text-white font-bold text-lg">{isConnected ? '系統連線中' : '未連線'}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-slate-400 bg-slate-900/50 px-2 py-1 rounded-lg">
              <Icon name="battery" size={16} className="text-green-400" />
              <span className="font-mono">85%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 relative z-10">
          <div className="text-center p-3 bg-slate-900/50 rounded-xl backdrop-blur-sm border border-slate-700/50">
            <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Speed</div>
            <div className="text-4xl font-black text-cyan-400 font-mono tracking-tighter">
              {simulatedSpeed}
            </div>
            <div className="text-slate-500 text-xs">km/h</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl backdrop-blur-sm border border-slate-700/50">
            <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Tilt Angle</div>
            <div className="text-4xl font-black text-purple-400 font-mono tracking-tighter">
              {simulatedTilt}°
            </div>
            <div className="text-slate-500 text-xs">Left / Right</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setIsSentryMode(!isSentryMode)}
          className={`p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-300 border active:scale-95 ${
            isSentryMode
              ? 'bg-cyan-900/30 border-cyan-500/50 shadow-[0_0_20px_rgba(34,211,238,0.15)]'
              : 'bg-slate-800 border-slate-700 hover:bg-slate-750'
          }`}
        >
          <Icon name="eye" size={32} className={isSentryMode ? 'text-cyan-400' : 'text-slate-400'} />
          <span className={`font-medium ${isSentryMode ? 'text-cyan-100' : 'text-slate-400'}`}>
            {isSentryMode ? '哨兵：開啟' : '哨兵：關閉'}
          </span>
        </button>

        <button className="p-4 rounded-xl bg-gradient-to-br from-red-900/20 to-red-900/10 border border-red-500/30 flex flex-col items-center justify-center gap-2 active:bg-red-900/40 active:scale-95 transition-all">
          <Icon name="phone-call" size={32} className="text-red-500 animate-pulse" />
          <span className="text-red-200 font-bold">E-SOS 求救</span>
        </button>
      </div>

      {/* Location Card */}
      <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <h3 className="text-white font-bold mb-3 flex items-center gap-2 text-sm">
          <Icon name="navigation" size={16} className="text-blue-400" /> 目前位置
        </h3>
        <div className="h-32 bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden group border border-slate-700/50">
          {/* Fake Map Grid */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>

          <div className="absolute flex flex-col items-center z-10 animate-bounce">
            <Icon
              name="map-pin"
              size={32}
              className="text-red-500 mb-1 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] fill-red-500/20"
            />
            <span className="text-[10px] text-white bg-slate-900/90 px-2 py-1 rounded backdrop-blur border border-slate-600 shadow-lg">
              台北市大安區...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
