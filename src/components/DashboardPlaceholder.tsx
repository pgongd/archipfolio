import React from 'react';
import { Layout } from "lucide-react";

export const DashboardPlaceholder: React.FC = () => {
  return (
    <section className="space-y-12">
      <div className="flex items-center gap-4">
        <Layout className="text-[#4F46E5] w-6 h-6" />
        <h2 className="text-2xl font-bold uppercase tracking-tight italic">Upcoming</h2>
        <div className="h-px flex-1 bg-gray-200"></div>
      </div>
      
      <div className="aspect-video bg-[#111827] rounded-[3rem] p-8 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden group shadow-2xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-8 grid-rows-6 gap-4 p-8">
          {[...Array(48)].map((_, i) => (
            <div key={i} className="border border-white/40 rounded-sm"></div>
          ))}
        </div>
        <div className="z-10 space-y-3">
          <h4 className="text-white text-3xl font-black tracking-tighter italic uppercase underline decoration-[#4F46E5]">Coming Soon</h4>
          <p className="text-gray-400 text-lg max-w-md">준비 중인 대시보드 및 시스템UI 작업물이 곧 업데이트될 예정입니다.</p>
        </div>
        <div className="w-16 h-1.5 bg-[#4F46E5] rounded-full group-hover:w-32 transition-all duration-700 items-center"></div>
      </div>
    </section>
  );
};
