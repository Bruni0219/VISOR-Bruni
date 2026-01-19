import React from 'react';
import Icon from './Icon';

interface HUDPreviewProps {
  options: { id: string; enabled: boolean }[];
}

const HUDPreview: React.FC<HUDPreviewProps> = ({ options }) => {
  const isEnabled = (id: string) => options.find((o) => o.id === id)?.enabled;

  return (
    <div className="w-full bg-black border-4 border-slate-700 rounded-lg p-2 relative mb-6 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] px-2 rounded-b text-slate-400 font-mono tracking-wider">
        HUD PREVIEW (128x64)
      </div>

      <div className="aspect-[2/1] w-full bg-black relative overflow-hidden font-pixel flex flex-col justify-between p-4">
        {/* Top Bar */}
        <div className="flex justify-between items-start border-b border-white/30 pb-1 mb-1">
          <span className="text-cyan-400 text-xs font-bold tracking-widest">V.I.S.O.R.</span>
          {isEnabled('time') && <span className="text-white text-xs">10:42 AM</span>}
        </div>

        {/* Middle Content */}
        <div className="flex-1 flex items-center justify-between gap-2">
          {/* Speed & Nav */}
          <div className="flex flex-col items-start justify-center">
            {isEnabled('speed') && (
              <div className="text-white">
                <span className="text-4xl font-bold leading-none text-cyan-50 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                  58
                </span>
                <span className="text-[10px] ml-1 text-slate-400">km/h</span>
              </div>
            )}
            {isEnabled('nav') && (
              <div className="flex items-center gap-1 mt-1 text-yellow-400 animate-pulse">
                <Icon name="arrow-up-right" size={16} />
                <span className="text-xs">200m R-TURN</span>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="flex flex-col items-end gap-1">
            {isEnabled('camera') && (
              <div className="bg-red-900/50 text-red-400 px-1 border border-red-500/50 text-[10px] flex items-center gap-1">
                <Icon name="camera" size={10} />
                <span>SPEED CAM</span>
              </div>
            )}
            {isEnabled('calls') && (
              <div className="text-green-400 text-[10px] flex items-center gap-1 border border-green-500/30 px-1 rounded">
                <Icon name="phone" size={10} />
                <span>Incoming: Mom</span>
              </div>
            )}
            {isEnabled('music') && (
              <div className="text-blue-300 text-[10px] flex items-center gap-1 max-w-[80px] truncate">
                <Icon name="music" size={10} />
                <span className="truncate">Synthwave Mix...</span>
              </div>
            )}
          </div>
        </div>
        <div className="w-full h-[1px] bg-white/20 mt-1"></div>
      </div>
    </div>
  );
};

export default HUDPreview;
