import React from 'react';
import Icon from './Icon';

const eventData = [
  { id: 1, type: 'danger', title: '後方逼車警示', time: '10:14 AM', loc: '市民大道四段', duration: '0:15' },
  { id: 2, type: 'warning', title: '異常傾角偵測', time: '10:08 AM', loc: '建國高架', duration: '0:10' },
  { id: 3, type: 'info', title: '哨兵模式：移動偵測', time: '昨天 18:30', loc: '住家停車場', duration: '0:30' },
];

const Events: React.FC = () => {
  return (
    <div className="space-y-4 animate-fadeIn pb-24">
      <h2 className="text-xl font-bold text-white mb-2">智慧事件簿</h2>
      {eventData.map((event) => (
        <div
          key={event.id}
          className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex gap-4 hover:border-slate-600 transition-colors"
        >
          <div className="w-24 h-24 bg-slate-900 rounded-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden group cursor-pointer border border-slate-700/50">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
            <Icon
              name="play-circle"
              size={32}
              className="text-white/80 z-10 group-hover:scale-110 group-hover:text-cyan-400 transition-all"
            />
            <span className="absolute bottom-1 right-1 text-[9px] bg-black/80 text-white px-1.5 py-0.5 rounded font-mono">
              {event.duration}
            </span>
          </div>
          <div className="flex-1 flex flex-col justify-between py-1">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="text-white font-bold text-md leading-tight">{event.title}</h3>
                {event.type === 'danger' && (
                  <Icon name="alert-triangle" size={16} className="text-red-500 flex-shrink-0" />
                )}
              </div>
              <p className="text-slate-400 text-xs mt-1.5 flex items-center gap-1">
                <Icon name="map-pin" size={10} /> {event.loc}
              </p>
              <p className="text-slate-500 text-[10px] mt-0.5">{event.time}</p>
            </div>
            <div className="flex gap-2 mt-2">
              <button className="flex-1 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 text-xs py-1.5 rounded transition-colors font-medium">
                回放
              </button>
              <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-xs py-1.5 rounded transition-colors font-medium">
                下載
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Events;
