
import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES_CONTENT } from './constants';
import SidebarMock from './components/SidebarMock';
import DashboardContentMock from './components/DashboardContentMock';
import AnalyticsMock from './components/AnalyticsMock';
import WhatsAppMock from './components/WhatsAppMock';
import { PhoneCall, Mail, Instagram, ChevronRight, Menu, X, Sparkles, Quote } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES_CONTENT.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES_CONTENT.length) % SLIDES_CONTENT.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(event.key)) {
        event.preventDefault();
        nextSlide();
      } else if (['ArrowLeft', 'Backspace', 'PageUp'].includes(event.key)) {
        event.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 12000); 
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = SLIDES_CONTENT[currentSlide];

  return (
    <div className="h-screen w-screen overflow-hidden slide-gradient flex flex-col relative text-slate-900 select-none">
      
      {/* Header - Compact and Informative */}
      <header className="h-16 md:h-20 px-6 md:px-12 flex justify-between items-center z-50 bg-white/70 backdrop-blur-md border-b border-white/20 shrink-0">
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-black text-[#1a2b5d] tracking-tighter">
            Smartlearners<span className="text-blue-600">.ai</span>
          </h1>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Agentic ED-TECH</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-4 xl:gap-8">
           <div className="flex flex-col items-end gap-1">
             <div className="flex items-center gap-4 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer">
                  <Mail size={14} className="text-blue-500" /> hello@smartlearners.ai
                </div>
                <div className="flex items-center gap-1.5 hover:text-pink-600 transition-colors cursor-pointer">
                  <Instagram size={14} className="text-pink-500" /> @smartlearners.ai
                </div>
             </div>
             <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-xs font-black border border-green-100 shadow-sm">
               <PhoneCall size={14} /> +91 6303974827
             </div>
           </div>
           
           <button className="bg-[#1a2b5d] text-white px-6 py-2.5 rounded-xl font-black text-sm shadow-xl shadow-blue-900/10 hover:scale-105 transition-transform uppercase tracking-wider">
             TRY FOR FREE NOW
           </button>
        </div>

        <button 
          className="lg:hidden p-2 text-[#1a2b5d]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-h-0 flex px-4 md:px-8 lg:px-12 pb-4 pt-4 relative overflow-hidden">
        <div className="w-full h-full glass-card rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_32px_128px_-32px_rgba(0,0,0,0.15)] flex flex-col lg:flex-row overflow-hidden border border-white relative transition-all duration-700">
          
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 h-1.5 bg-slate-100/50 w-full z-50">
            <div 
              className="h-full bg-blue-600 transition-all duration-[12000ms] ease-linear"
              key={currentSlide}
              style={{ width: '100%' }}
            />
          </div>

          {/* LEFT SIDE: Marketing & Quote */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center p-8 md:p-12 xl:p-14 order-2 lg:order-1 overflow-hidden min-h-0 bg-white/40">
            <div className="space-y-4 md:space-y-8 animate-in fade-in slide-in-from-left duration-700 max-w-2xl mx-auto lg:mx-0">
              <div className="space-y-2">
                 <h2 
                    className="text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-black leading-[1] tracking-tight" 
                    style={{ color: slide.accentColor }}
                 >
                   {slide.title}
                 </h2>
                 <p className="text-lg md:text-xl xl:text-2xl text-slate-500 font-medium leading-relaxed max-w-lg">
                   {slide.subtitle}
                 </p>
              </div>

              {/* Quote Section */}
              <div className="relative p-6 md:p-10 bg-white/60 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] border border-white flex flex-col items-start gap-4 floating group shrink-0 backdrop-blur-sm overflow-hidden">
                 {/* Decorative Quote Mark */}
                 <div className="absolute top-4 right-4 text-blue-100 group-hover:text-blue-200 transition-colors -z-10">
                   <Quote size={80} />
                 </div>
                 
                 <div className="space-y-4 flex-1 min-w-0">
                   <p className="text-xl xl:text-3xl italic font-bold text-slate-800 leading-tight tracking-tight">
                     "{slide.quote}"
                   </p>
                   <div className="flex items-center gap-3 pt-2">
                      <div className="h-[2px] w-8 bg-blue-600 opacity-40"></div>
                      <p className="font-black text-blue-600 text-sm md:text-xl tracking-wide uppercase">— {slide.author}</p>
                   </div>
                 </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 justify-center lg:justify-start">
                 <button className="bg-[#1a2b5d] text-white px-8 md:px-12 py-4 md:py-5 rounded-[2.5rem] text-lg md:text-xl font-black shadow-xl shadow-blue-900/20 flex items-center justify-center gap-4 hover:bg-blue-900 transition-all hover:scale-105 active:scale-95 group">
                   TRY FOR FREE NOW <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                 </button>
                 <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">
                       SLIDE {currentSlide + 1} OF {SLIDES_CONTENT.length}
                    </span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Platform Simulation or Background Image */}
          <div className="w-full lg:w-[55%] h-full bg-[#f8f9ff]/50 p-4 md:p-8 xl:p-10 flex items-center justify-center order-1 lg:order-2 overflow-hidden">
             <div className="w-full h-full bg-white rounded-[2rem] md:rounded-[3.5rem] shadow-[0_32px_64px_-24px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden relative flex transition-all duration-700 animate-in fade-in zoom-in-95">
               {slide.type === 'analytics' ? (
                 <div className="flex w-full h-full scale-100 origin-center transition-all duration-500 overflow-hidden">
                   <SidebarMock />
                   <AnalyticsMock />
                 </div>
               ) : slide.type === 'mockup' ? (
                 <div className="flex w-full h-full scale-100 origin-center transition-all duration-500 overflow-hidden">
                   <SidebarMock />
                   <DashboardContentMock />
                 </div>
               ) : slide.type === 'whatsapp' ? (
                 <div className="flex w-full h-full scale-100 origin-center transition-all duration-500 overflow-hidden">
                    <SidebarMock />
                    <WhatsAppMock />
                 </div>
               ) : (
                 <div className="w-full h-full relative overflow-hidden group bg-slate-200">
                    <img 
                      src={slide.bgImage} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[15s] group-hover:scale-110 z-0" 
                      alt="Platform Preview" 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b5d]/80 via-[#1a2b5d]/20 to-transparent z-10"></div>
                    <div className="absolute bottom-10 left-10 right-10 text-white space-y-4 z-20">
                       <div className="flex items-center gap-2">
                         {[1,2,3,4,5].map(i => <Sparkles key={i} size={24} className="text-yellow-400" />)}
                       </div>
                       <h3 className="text-3xl md:text-5xl font-black leading-tight tracking-tight uppercase">Advanced Agentic AI Platform</h3>
                       <p className="text-lg md:text-xl opacity-90 font-medium max-w-xl leading-relaxed">The smarter way for Grades 6-12 to learn, practice, and succeed.</p>
                    </div>
                 </div>
               )}
             </div>
          </div>
        </div>
      </main>

      {/* Decorative Orbs */}
      <div className="fixed -top-60 -right-60 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[180px] opacity-20 -z-10"></div>
      <div className="fixed -bottom-60 -left-60 w-[600px] h-[600px] bg-indigo-100 rounded-full blur-[180px] opacity-20 -z-10"></div>
    </div>
  );
};

export default App;
