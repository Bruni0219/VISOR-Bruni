import React from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from './Icon';

const rideData = [
  { time: '10:00', speed: 20, gForce: 0.1 },
  { time: '10:05', speed: 45, gForce: 0.3 },
  { time: '10:10', speed: 60, gForce: 0.5 },
  { time: '10:15', speed: 55, gForce: 0.4 },
  { time: '10:20', speed: 30, gForce: 0.8 },
  { time: '10:25', speed: 0, gForce: 0.1 },
  { time: '10:30', speed: 40, gForce: 0.2 },
];

const Stats: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn pb-24">
      <h2 className="text-xl font-bold text-white">騎乘戰情室</h2>

      <div className="bg-gradient-to-br from-cyan-950 to-blue-950 p-6 rounded-2xl text-white flex justify-between items-center shadow-lg border border-cyan-500/20">
        <div>
          <div className="text-cyan-200 text-xs uppercase tracking-wider font-semibold">今日安全評分</div>
          <div className="text-6xl font-black mt-2 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            92<span className="text-lg text-cyan-200/50">/100</span>
          </div>
        </div>
        <div className="text-right space-y-2 border-l border-white/10 pl-6">
          <div className="text-xs text-blue-200 flex items-center justify-end gap-2">
            急煞次數 <span className="font-bold text-white text-base">1</span>
          </div>
          <div className="text-xs text-blue-200 flex items-center justify-end gap-2">
            危險超車 <span className="font-bold text-white text-base">0</span>
          </div>
          <div className="text-xs text-blue-200 flex items-center justify-end gap-2">
            今日里程 <span className="font-bold text-white text-base">12.5</span> km
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 className="text-slate-300 font-bold mb-4 text-sm flex items-center gap-2">
          <Icon name="activity" size={16} className="text-cyan-400" /> 速度與G值分析
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={rideData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                itemStyle={{ color: '#22d3ee' }}
              />
              <Area
                type="monotone"
                dataKey="speed"
                stroke="#22d3ee"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorSpeed)"
                activeDot={{ r: 6, fill: '#22d3ee' }}
              />
              <Line
                type="monotone"
                dataKey="gForce"
                stroke="#f87171"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2">
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div> 速度 (km/h)
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <div className="w-2 h-1 bg-red-400"></div> G值 (G)
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
