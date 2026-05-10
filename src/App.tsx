import React from 'react';
import { Header } from "./components/Header";
import { LiveProjects } from "./components/LiveProjects";
import { ProjectArchive } from "./components/ProjectArchive";
import { TabletShowcase } from "./components/TabletShowcase";
import { DashboardPlaceholder } from "./components/DashboardPlaceholder";
import { Footer } from "./components/Footer";
import { LiveProject, MobileArchive, TabletWork } from "./types";

// 1. Live Projects (Clones or Public Sites)
const LIVE_PROJECTS: LiveProject[] = [
  {
    id: "l1",
    title: "apple 메인 클론 코딩",
    tags: ["HTML", "CSS", "JavaScript"],
    description: "Apple 공식 홈페이지의 인터랙션과 레이아웃을 기반으로 구현한 클론 코딩 프로젝트로, 고해상도 비주얼과 스크롤 기반 애니메이션, 반응형 UI 구현에 중점을 두었습니다.",
    contribution: "퍼블리싱 100%",
    link: "/apple/index.html",
  },
  {
    id: "l2",
    title: "POOMGO 메인 클론 코딩",
    tags: ["HTML", "CSS", "JavaScript"],
    description: "물류·커머스 플랫폼 품고의 메인 페이지를 기반으로 제작한 클론 코딩 프로젝트로, 브랜드 중심의 레이아웃 구성과 다양한 콘텐츠 섹션 인터페이스를 구현했습니다.",
    contribution: "퍼블리싱 100%",
    link: "/poomgo/index.html",
  },
  {
    id: "l3",
    title: "네이버 메인 클론 코딩",
    tags: ["HTML", "CSS", "JavaScript"],
    description: "NAVER 메인 페이지의 복합 콘텐츠 구조와 반응형 레이아웃을 구현한 클론 코딩 프로젝트로, 다양한 정보 영역 구성과 동적인 UI 배치 구현에 집중했습니다.",
    contribution: "퍼블리싱 100%",
    link: "/naver/index.html",
  }
];

// 2. Project Archive (Mobile Webview focus)
const MOBILE_ARCHIVE: MobileArchive[] = [
  {
    id: "m1",
    imageUrl: "/img/img1.jpg", 
    title: "신한 슈퍼SOL(신한은행)",
    tags: ["HTML5", "SCSS", "JavaScript", "React"],
    description: "신한 슈퍼SOL은 금융 서비스를 통합 제공하는 모바일 플랫폼으로, 다양한 금융 정보 조회와 관리 기능을 WebView 기반 인터페이스로 제공하는 프로젝트입니다.",
    period: "2025.09 - 2026.05",
    contribution: "주요 카테고리 퍼블리싱(조회관리, 공통, 이벤트 등) 및 공통 컴포넌트 가이드 작업(탭, 체크박스, 카드, 팝업 등), 웹접근성·다크모드·큰글씨모드 대응",
  },
  {
    id: "m2",
    imageUrl: "/img/img2.png",
    title: "경남은행 증명발급 구축",
    tags: ["HTML5", "CSS3", "JavaScript"],
    description: "모바일 WebView 기반의 증명서 발급 서비스와 운영 관리 화면을 구축한 프로젝트로, 사용자 접근성과 업무 효율성을 고려한 금융 업무 플랫폼입니다.",
    period: "2023.09 - 2024.03",
    contribution: "증명서 발급 WebView와 내부 운영 관리 시스템 퍼블리싱, 데이터 중심 업무 인터페이스 및 공통 컴포넌트 구축, 웹접근성 기반 UI 개선 작업 진행",
  },
  {
    id: "m3",
    imageUrl: "/img/img3.png",
    title: "우리금융 우리 WON카플랫폼 구축",
    tags: ["HTML5", "CSS3", "JavaScript"],
    description: " 금융상품과 차량 서비스를 연계하여 제공하는 모바일 플랫폼으로, 다양한 자동차 금융 서비스와 렌터카 기능을 사용자 친화적인 인터페이스로 제공하는 프로젝트입니다.",
    period: "2021.11 - 2022.02",
    contribution: "모바일 플랫폼 퍼블리싱, 금융상품 및 렌터카 카테고리 UI 구현, 공통 인터페이스 및 반응형 화면 최적화 작업",
  }
];

// 3. Tablet & Dashboard (For future use)
const TABLET_WORKS: TabletWork[] = [
  {
    id: "t1",
    imageUrl: "https://picsum.photos/seed/tablet1/800/1000",
    title: "사내 ERP 시스템 고도화",
    description: "태블릿 업무 환경에 최적화된 사이드바 레이아웃과 데이터 그리드를 재설계한 관리 시스템입니다.",
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#1F2937] font-sans">
      <div className="max-w-5xl mx-auto py-24 px-6 space-y-12">
        <Header />

        <ProjectArchive works={MOBILE_ARCHIVE} />
        
        <LiveProjects projects={LIVE_PROJECTS} />
        
        {/* <TabletShowcase works={TABLET_WORKS} /> */}
        
        {/* <DashboardPlaceholder /> */}
        
        <Footer />
      </div>
    </div>
  );
}



