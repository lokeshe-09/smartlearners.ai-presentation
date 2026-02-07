
import React from 'react';
import { SIDEBAR_ITEMS } from '../constants';
import { Mail, Instagram, Phone } from 'lucide-react';

const SidebarMock: React.FC = () => {
  return (
    <div className="w-40 xl:w-56 h-full bg-[#1a2b5d] text-white flex flex-col p-4 xl:p-6 rounded-l-[2rem] md:rounded-l-[3rem] shrink-0 border-r border-white/5 overflow-hidden">
      
      <div className="pt-4 mb-8">
        <h2 className="text-[11px] xl:text-[13px] font-black tracking-[0.25em] text-blue-100 text-center uppercase">Agentic AI</h2>
        <div className="h-0.5 w-8 bg-blue-500 mx-auto mt-2 rounded-full"></div>
      </div>

      <nav className="flex-1 space-y-2 xl:space-y-3 overflow-y-auto no-scrollbar min-h-0">
        {SIDEBAR_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer border ${
              item.id === 'dashboard' 
                ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-600/20 text-white' 
                : 'bg-white/5 border-transparent text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="scale-75 xl:scale-90">{item.icon}</span>
            <span className="font-bold text-[8px] xl:text-[11px] tracking-wide uppercase">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-4 shrink-0 space-y-4">
        <div className="bg-white/5 border border-white/5 p-3 xl:p-4 rounded-xl">
          <div className="flex items-center gap-2 xl:gap-3">
            <div className="w-8 h-8 xl:w-10 xl:h-10 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden border border-white/20 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=100" 
                className="w-full h-full object-cover" 
                alt="Profile" 
              />
            </div>
            <div className="min-w-0">
              <div className="text-[7px] xl:text-[9px] text-blue-200 font-bold tracking-widest uppercase truncate">Grade XII</div>
              <div className="text-[9px] xl:text-xs font-bold text-white truncate">Aditi Verma</div>
            </div>
          </div>
        </div>

        {/* Contact info at bottom of sidebar */}
        <div className="space-y-2.5 px-1 pb-2 shrink-0">
           <div className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors cursor-pointer group">
              <Phone size={12} className="shrink-0" />
              <span className="text-[8px] xl:text-[9px] font-bold group-hover:tracking-wider transition-all truncate">+91 6303974827</span>
           </div>
           <div className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors cursor-pointer group">
              <Mail size={12} className="shrink-0" />
              <span className="text-[8px] xl:text-[9px] font-bold group-hover:tracking-wider transition-all truncate">hello@smartlearners.ai</span>
           </div>
           <div className="flex items-center gap-2 text-blue-200/60 hover:text-white transition-colors cursor-pointer group">
              <Instagram size={12} className="shrink-0" />
              <span className="text-[8px] xl:text-[9px] font-bold group-hover:tracking-wider transition-all truncate">smartlearners.ai</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarMock;
