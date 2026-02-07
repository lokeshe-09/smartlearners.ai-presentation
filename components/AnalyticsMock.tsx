
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Bell, Sparkles } from 'lucide-react';

const data = [
  { name: '1', progress: 25, target: 40 },
  { name: '2', progress: 35, target: 45 },
  { name: '3', progress: 30, target: 50 },
  { name: '4', progress: 55, target: 55 },
  { name: '5', progress: 78, target: 60 },
  { name: '6', progress: 85, target: 65 },
  { name: '7', progress: 92, target: 70 },
];

const AnalyticsMock: React.FC = () => {
  return (
    <div className="flex-1 h-full bg-[#f8faff] flex flex-col relative overflow-hidden">
      {/* Platform Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-white shrink-0">
        <div className="flex items-center gap-2 bg-[#1a2b5d] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg">
          <TrendingUp size={16} className="text-blue-400" /> Smart Exam Tracker
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Days in a row!</p>
          <p className="text-cyan-500 font-black text-lg tracking-tighter uppercase">Rising</p>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col lg:flex-row gap-6 overflow-hidden min-h-0">
        {/* Main Chart Card */}
        <div className="flex-[3] bg-[#1a2b5d] rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col min-h-0">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Sparkles size={20} className="text-blue-300" />
            </div>
            <h3 className="text-white font-black text-xl uppercase tracking-tight">Your Epic Journey</h3>
            <div className="w-8 h-1.5 bg-red-500 rounded-full"></div>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3e7a" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a2b5d', border: 'none', borderRadius: '12px', color: '#fff' }}
                />
                <ReferenceLine y={60} stroke="#10b981" strokeDasharray="5 5" label={{ value: 'SAFE ZONE', position: 'insideTopRight', fill: '#10b981', fontSize: 10, fontWeight: 'bold' }} />
                <Line type="monotone" dataKey="progress" stroke="#00f2fe" strokeWidth={5} dot={{ r: 6, fill: '#00f2fe', stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex justify-center gap-6 shrink-0">
             <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <div className="w-4 h-1 bg-[#00f2fe] rounded"></div> Progress
             </div>
             <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <div className="w-2 h-2 rounded-full bg-[#10b981]"></div> Safe Zone
             </div>
          </div>
        </div>

        {/* Notifications Sidebar */}
        <div className="flex-1 bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 flex flex-col shrink-0 lg:shrink">
           <div className="flex items-center gap-2 mb-6 shrink-0">
              <Bell className="text-blue-500" size={20} />
              <h4 className="font-black text-[#1a2b5d] text-sm uppercase">Notifications</h4>
           </div>
           
           <div className="flex-1 flex flex-col items-center justify-center space-y-4 min-h-0">
              <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center text-cyan-500 shrink-0">
                 <div className="w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                 </div>
              </div>
              <div className="text-center shrink-0">
                 <p className="font-bold text-[#1a2b5d] text-xs uppercase tracking-tight">No new notifications</p>
                 <p className="text-gray-400 text-[10px] font-medium">You're all caught up!</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsMock;
