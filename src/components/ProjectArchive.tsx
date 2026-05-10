import React from 'react';
import { motion } from "motion/react";
import { Smartphone, ShieldCheck, Clock, User } from "lucide-react";
import { MobileArchive } from "../types";

interface ProjectArchiveProps {
  works: MobileArchive[];
}

export const ProjectArchive: React.FC<ProjectArchiveProps> = ({ works }) => {
  return (
    <section className="space-y-12">
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <Smartphone className="text-[#4F46E5] w-6 h-6" />
          <h2 className="text-2xl font-bold uppercase tracking-tight">Project Archive</h2>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>
        <p className="text-[#6B7280] font-medium">실무 웹뷰 프로젝트 성과물입니다. 폰 내부를 스크롤 해주세요</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 lg:gap-20 items-start justify-center">
        {/* Left: Phone Mockup - Centered on mobile, Sticky on Desktop */}
        <div className="w-full md:w-auto flex justify-center sticky md:top-24">
          <div className="relative w-[280px] h-[560px] bg-[#111827] rounded-[2.5rem] p-2.5 shadow-2xl border-[8px] border-[#374151] flex-shrink-0 scale-95 md:scale-100">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#374151] rounded-b-xl z-20"></div>
            
            {/* Scrollable Area */}
            <div className="relative w-full h-full overflow-hidden rounded-[1.8rem] bg-gray-100">
              <div className="absolute inset-0 overflow-y-auto scrollbar-hide snap-y snap-mandatory bg-white text-black">
                {works.map(work => (
                  <div key={work.id} className="w-full h-full snap-start flex-shrink-0 border-b border-gray-100 relative group py-7">
                    <img 
                      src={work.imageUrl} 
                      className="w-full h-full object-cover" 
                      alt={work.title} 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute top-8 left-4 right-4 bg-[#111827]/80 backdrop-blur-sm text-white p-2 rounded-lg text-[10px] font-bold uppercase tracking-widest text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {work.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interaction Hint */}
            <div className="absolute -bottom-10 left-0 right-0 text-center text-[10px] font-black text-indigo-500 animate-bounce tracking-widest leading-tight">
              SCROLL INSIDE THE PHONE ↓
            </div>
          </div>
        </div>

        {/* Right: Descriptions List */}
        <div className="flex-1 max-w-2xl space-y-6 pt-8 md:pt-0">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-100px", once: true }}
              className="group space-y-4 p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#111827] text-white flex-shrink-0 flex items-center justify-center text-xs font-black group-hover:bg-[#4F46E5] transition-all">
                  {index + 1}
                </span>
                <div className="space-y-3 flex-1">
                  <div className="space-y-2">
                    <h4 className="text-xl font-extrabold text-[#111827] group-hover:text-[#4F46E5] transition-colors leading-tight">
                      {work.title}
                    </h4>
                    <div className="flex gap-2 flex-wrap">
                      {work.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-indigo-50 text-[#4F46E5] rounded text-[10px] font-bold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[#4B5563] text-sm leading-relaxed group-hover:text-[#111827] transition-colors">
                    {work.description}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 border-t border-gray-50">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
                      <Clock className="w-3 h-3 text-[#4F46E5]/60" />
                      {work.period}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-400/80">
                      <User className="w-3 h-3" />
                      {work.contribution}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Extra context for missing links */}
          <div className="pt-4">
            <div className="p-5 bg-white border border-gray-100 rounded-2xl flex gap-4 text-xs text-gray-400 leading-relaxed shadow-sm italic text-center justify-center">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 text-gray-300" />
              <p>보안 정책상 상세 코드 및 실제 서비스 화면은 공개하지 않으며, 일부 작업물은 캡처 이미지로 대체하였습니다.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
