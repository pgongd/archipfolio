import React from 'react';
import { Tablet } from "lucide-react";
import { TabletWork } from "../types";

interface TabletShowcaseProps {
  works: TabletWork[];
}

export const TabletShowcase: React.FC<TabletShowcaseProps> = ({ works }) => {
  return (
    <section className="space-y-16 pt-10 border-t border-gray-200">
      <div className="space-y-3 text-right md:text-left">
        <div className="flex flex-row-reverse md:flex-row items-center gap-4">
          <Tablet className="text-[#4F46E5] w-6 h-6" />
          <h2 className="text-2xl font-bold uppercase tracking-tight">Tablet Showcase</h2>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>
        <p className="text-[#6B7280] font-medium">태블릿 환경에 최적화된 대시보드 및 관리자 페이지 작업물입니다.</p>
      </div>

      <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
        {/* Tablet Mockup */}
        <div className="relative w-full max-w-[500px] aspect-[4/3] bg-[#111827] rounded-[2rem] p-4 shadow-2xl border-[10px] border-[#374151] flex-shrink-0">
          <div className="relative w-full h-full overflow-hidden rounded-[1.2rem] bg-white">
            <div className="absolute inset-0 overflow-y-auto scrollbar-hide bg-white text-black">
              {works.map(work => (
                <img key={work.id} src={work.imageUrl} className="w-full h-auto" alt={work.title} referrerPolicy="no-referrer" />
              ))}
            </div>
          </div>
          <div className="absolute -bottom-10 left-0 right-0 text-center text-[10px] font-black text-gray-400 tracking-widest">
            TAB VIEWPORT INTERFACE
          </div>
        </div>

        {/* Description */}
        <div className="space-y-6 lg:text-right flex-1">
          <h4 className="text-2xl font-extrabold text-[#111827] leading-tight">{works[0].title}</h4>
          <p className="text-base text-[#4B5563] leading-relaxed max-w-md lg:ml-auto">
            {works[0].description} <br /><br />
            대용량 데이터를 시각화하고 복잡한 관리 프로세스를 직관적인 UI로 구현한 실무 퍼블리싱 사례입니다.
          </p>
          <div className="flex flex-wrap gap-2 justify-end pt-4">
            {["Admin UI", "Data Grid", "Responsive"].map(tag => (
              <span key={tag} className="px-4 py-1 bg-white border border-gray-200 text-[10px] font-black text-[#4F46E5] rounded-full uppercase tracking-tighter shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
