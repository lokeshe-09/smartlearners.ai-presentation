
import React from 'react';
import { Send, MoreVertical, Phone, Video, CheckCheck, Smile, Paperclip } from 'lucide-react';

const WhatsAppMock: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#efeae2] flex flex-col rounded-r-[2rem] md:rounded-r-[3rem] overflow-hidden relative border-l border-gray-100 min-h-0">
      {/* WhatsApp Header */}
      <div className="bg-[#075e54] text-white p-3 xl:p-4 flex items-center justify-between shadow-md z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold overflow-hidden border border-white/20">
             <img src="https://images.unsplash.com/photo-1544717297-fa95b9ee9623?q=80&w=100&auto=format&fit=crop" alt="Support" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Smartlearners Support</h4>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-[10px] opacity-80 font-medium">Online 24/7</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4 opacity-80 items-center">
          <Video size={18} />
          <Phone size={18} />
          <MoreVertical size={18} />
        </div>
      </div>

      {/* Chat Area - Scrollable but contained */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat bg-[length:400px_auto]">
        
        <div className="flex justify-center mb-6">
          <span className="bg-[#dcf8c6] text-[10px] px-3 py-1 rounded-lg shadow-sm font-bold text-gray-600 uppercase tracking-widest">Today</span>
        </div>

        {/* User Message */}
        <div className="flex justify-end items-start gap-2">
          <div className="bg-[#dcf8c6] p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] relative border border-green-200/50">
            <p className="text-xs xl:text-sm font-medium text-gray-800 leading-relaxed">Hi! I'm struggling with JEE Physics. Can this app help me find my weak topics?</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-gray-500 font-medium">10:45 AM</span>
              <CheckCheck size={14} className="text-blue-500" />
            </div>
          </div>
        </div>

        {/* Support Reply */}
        <div className="flex justify-start items-start gap-2">
          <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] relative border border-gray-100">
            <p className="text-xs xl:text-sm font-medium text-gray-800 leading-relaxed">Definitely! Our Agentic AI analyzes your practice tests and maps out exactly where you need to focus. 🚀</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-gray-500 font-medium">10:46 AM</span>
            </div>
          </div>
        </div>

        {/* User Message 2 */}
        <div className="flex justify-end items-start gap-2">
          <div className="bg-[#dcf8c6] p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] relative border border-green-200/50">
            <p className="text-xs xl:text-sm font-medium text-gray-800 leading-relaxed">That's exactly what I need! How do I get started?</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-gray-500 font-medium">10:47 AM</span>
              <CheckCheck size={14} className="text-blue-500" />
            </div>
          </div>
        </div>

        {/* Support Reply 2 */}
        <div className="flex justify-start items-start gap-2">
          <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] relative border border-gray-100">
            <p className="text-xs xl:text-sm font-medium text-gray-800 leading-relaxed">It's FREE for our visitors today! Just scan the QR code at our stall or WhatsApp us at +91 6303974827. 🔥</p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-gray-500 font-medium">10:48 AM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Input Area - Fixed height */}
      <div className="bg-[#f0f2f5] p-3 flex items-center gap-3 shrink-0">
        <Smile className="text-gray-500 cursor-pointer hover:text-gray-700" size={24} />
        <Paperclip className="text-gray-500 cursor-pointer hover:text-gray-700 -rotate-45" size={24} />
        <div className="flex-1 bg-white rounded-xl px-4 py-2.5 flex items-center justify-between shadow-sm border border-gray-200">
          <span className="text-xs xl:text-sm text-gray-400 font-medium">Ask us anything about Smartlearners...</span>
        </div>
        <div className="w-10 h-10 bg-[#128c7e] rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:bg-[#075e54] transition-colors">
          <Send size={18} />
        </div>
      </div>
    </div>
  );
};

export default WhatsAppMock;
