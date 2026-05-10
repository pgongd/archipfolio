import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center text-sm space-y-8">
      {/* <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#4F46E5]/10 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
      
      <p className="font-black text-white tracking-[0.4em] text-3xl px-8 italic uppercase">LET'S CONNECT</p>
      <div className="space-y-2">
        <p className="text-indigo-400 font-black text-2xl tracking-tight">myoya300@gmail.com</p>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Passion for Perfect Publishing</p>
      </div> */}
      
      <div className="pt-12">
        <div className="inline-block px-10 py-5 border border-white/10 rounded-full text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">
          © 2026 kimhyunjoo PORTFOLIO. DESIGNED & BUILT WITH INTENT.
        </div>
      </div>
    </footer>
  );
};
