import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="space-y-4 border-l-4 border-[#4F46E5] pl-8">
      <h1 className="text-5xl font-black tracking-tight text-[#111827]">
        PUBLISHING <br /> PORTFOLIO
      </h1>
      <p className="text-xl text-[#6B7280] font-medium max-w-xl leading-relaxed">
        UI 퍼블리싱 및 인터랙션 구현 경험
      </p>
    </header>
  );
};
