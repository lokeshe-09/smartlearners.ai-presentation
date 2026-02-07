
import React from 'react';
// Fix: Added MessageCircle to the imports from lucide-react
import { Rocket, GraduationCap, Shapes, BookText, Sparkles, MessageCircle } from 'lucide-react';

const DashboardContentMock: React.FC = () => {
  return (
    <div className="flex-1 p-6 xl:p-10 bg-[#fafbff] overflow-y-auto rounded-r-[2rem] md:rounded-r-[3.5rem] relative min-h-0">
      <div className="max-w-5xl mx-auto space-y-6 xl:space-y-8">
        
        <header className="flex justify-between items-end mb-4">
           <div>
              <h3 className="text-2xl xl:text-4xl font-black text-[#1a2b5d] tracking-tight">Smart Dashboard</h3>
              <p className="text-slate-400 font-bold text-sm xl:text-lg">Your Agentic Learning Progress</p>
           </div>
           <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex gap-2">
              <div className="px-4 py-1.5 bg-blue-50 rounded-xl text-blue-600 font-bold text-[10px] uppercase tracking-tighter">12 Day Streak 🔥</div>
           </div>
        </header>

        <div className="grid grid-cols-2 gap-6 xl:gap-8">
          <div className="bg-white rounded-3xl p-6 xl:p-8 border border-slate-100 shadow-xl shadow-blue-900/5 relative group transition-all">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <GraduationCap className="w-3 h-3 text-blue-500" /> Class
                  </label>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-lg xl:text-2xl font-black text-[#1a2b5d]">Grade 12</div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Shapes className="w-3 h-3 text-indigo-500" /> Subject
                  </label>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-lg xl:text-2xl font-black text-[#1a2b5d]">Mathematics</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <BookText className="w-3 h-3 text-purple-500" /> Focus Area
                </label>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs xl:text-base font-bold text-[#1a2b5d] flex justify-between items-center">
                   Calculus & Vectors
                   <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-0.5 rounded-md uppercase">AI Guided</span>
                </div>
              </div>

              <div className="pt-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-4 rounded-2xl font-black text-base xl:text-lg flex items-center justify-center gap-3 shadow-2xl shadow-blue-600/30 transition-all hover:translate-y-[-2px]">
                  <Rocket className="w-5 h-5" /> BEGIN SESSION
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <div className="bg-[#1a2b5d] rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden h-[45%]">
                <div className="relative z-10">
                   <h4 className="text-sm font-black mb-1 uppercase tracking-tight text-blue-300">AI Personal Coach</h4>
                   <p className="text-white text-xs xl:text-sm font-medium leading-relaxed">"You are performing 20% better in Physics today. Let's finish Calculus next!"</p>
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl"></div>
             </div>

             <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg h-[55%]">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Activity Stream</h4>
                <div className="grid grid-cols-2 gap-3 h-full pb-4">
                   {['Exams', 'Study', 'Goals', 'Doubt'].map((item, i) => (
                     <div key={item} className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${i === 1 ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-slate-50 border-transparent hover:bg-slate-100'}`}>
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${i === 1 ? 'bg-blue-600 text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
                           <Sparkles size={16} />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${i === 1 ? 'text-blue-600' : 'text-slate-400'}`}>{item}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Friendly Chat Bot HUD */}
      <div className="absolute bottom-6 right-8 z-20">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-white px-4 py-2 rounded-xl shadow-2xl border border-blue-50 text-[10px] font-bold text-[#1a2b5d] floating group-hover:scale-105 transition-all">
            Ready for your JEE goals?
          </div>
          <div className="w-12 h-12 xl:w-16 xl:h-16 bg-gradient-to-tr from-[#1a2b5d] to-blue-600 rounded-2xl shadow-xl flex items-center justify-center border-2 border-white">
            <MessageCircle className="text-white w-6 h-6 xl:w-8 xl:h-8" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContentMock;
