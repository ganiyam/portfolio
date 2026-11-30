"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReveal } from "@/components/useReveal";

type ProjectType = {
  mainImg: string;
  title: string;
  category: "Side" | "Work";
  subtitle: string;
  desc: string;
  detail: string;
  skills: string[];
  notionUrl?: string;
  gitUrl?: string;
  pageUrl?: string;
};

const projects: ProjectType[] = [
  {
    mainImg: "/textbook_back.png",
    title: "미래엔 디지털 교과서",
    category: "Work",
    subtitle: "React 기반 디지털 학습 플랫폼",
    desc: "학습 콘텐츠 조회와 사용자 인터랙션 기반 프론트엔드 개발",
    detail: "초등학생 대상 디지털 교과서 웹 플랫폼 개발 프로젝트에 참여했습니다.\n\n학습 콘텐츠 조회, 문제 풀이, 듣기·말하기 등 교육 콘텐츠 인터페이스를 구현하고, 사용자가 학습 흐름에 맞게 자연스럽게 이용할 수 있도록 화면을 구성했습니다.\n\nReact 기반 컴포넌트를 설계하고 사용자 인터랙션에 따라 변화하는 UI를 구현했으며, 협업 환경에서의 프론트엔드 개발 프로세스를 경험했습니다.",
    skills: ["/logo/react.svg", "/logo/ts.svg", "/logo/lab.svg"],
  },
  {
    mainImg: "/coachmi_back.png",
    title: "코치미",
    category: "Work",
    subtitle: "코치 서비스 웹 및 관리자 페이지",
    desc: "React·Next.js 기반 UI 구현 및 관리자 기능 개발",
    detail: "코치미 웹 서비스의 사용자 페이지와 관리자 페이지 프론트엔드를 개발했습니다.\n\n회원, 코치, 매출 관리 등 관리자 기능과 데이터 리스트, 상세 조회, 필터링, 페이지네이션 UI를 설계했습니다.\n\n컴포넌트 단위 구조를 고려해 재사용성과 유지보수성을 높였으며, 실무 프로젝트를 통해 퍼블리싱을 넘어 프론트엔드 개발 영역까지 경험을 확장했습니다.",
    skills: ["/logo/react.svg", "/logo/next.svg", "/logo/github.svg"],
    pageUrl: "https://coachmi.ai/",
  },
  {
    mainImg: "/yalolza_back.png",
    title: "yaLoLza",
    category: "Side",
    subtitle: "League of Legends 전적 조회 서비스",
    desc: "전적 조회, 챔피언 통계와 커뮤니티 기능 구현",
    detail: "소환사 전적 조회, 챔피언 통계, 매치 히스토리 확인 기능을 구현한 팀 프로젝트입니다.\n\n사용자에게 필요한 정보를 한눈에 볼 수 있도록 UI를 구성하고 데이터 구조를 고려해 화면을 설계했습니다.\n\n커뮤니티 게시판을 포함해 사용자 간 소통이 가능한 흐름을 구현했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/spring.svg", "/logo/oracle.svg"],
    notionUrl: "https://wise-keyboard-85a.notion.site/Spring-boot-Team-project-yaLoLza-4734feb6072d40f1813cb6e99a851374?pvs=143",
  },
  {
    mainImg: "/oo_back.png",
    title: "O_O",
    category: "Side",
    subtitle: "토픽·스포츠 커뮤니티",
    desc: "커뮤니티 UI와 메인 상점·마이페이지 구현",
    detail: "토픽과 스포츠를 주제로 사용자들이 자유롭게 소통할 수 있는 커뮤니티 웹 프로젝트입니다.\n\n메인 화면과 게시판형 UI를 구현했고, 메인 상점, 마이페이지, 결제 연동 관련 개발과 전체 CSS 작업을 담당했습니다.\n\n팀 협업을 통해 서비스 흐름에 맞는 UI 구조와 화면 구현 방식도 경험했습니다.",
    skills: ["/logo/react.svg", "/logo/node.svg", "/logo/mongo.svg", "/logo/github.svg"],
    gitUrl: "https://github.com/dnwnsdud/O_O.com",
  },
  {
    mainImg: "/babydog_back.png",
    title: "Baby dog",
    category: "Side",
    subtitle: "강아지 용품 쇼핑 앱",
    desc: "카테고리 탐색과 상품 상세 중심 쇼핑 UI",
    detail: "강아지 용품을 카테고리별로 탐색할 수 있는 쇼핑 앱입니다.\n\n상품 리스트와 상세 화면을 구현하며 사용자가 직관적으로 화면을 탐색할 수 있도록 구성했습니다.\n\n이미지 중심 레이아웃과 간단한 인터랙션을 통해 쇼핑 앱의 기본적인 사용자 경험을 구현했으며 디자인부터 화면 구현까지 단독으로 진행했습니다.",
    skills: ["/logo/kotlin.svg", "/logo/android.svg"],
    gitUrl: "https://github.com/ganiyam/Baby-dog-shopping-app",
  },
  {
    mainImg: "/dalba_back.png",
    title: "달바 글로벌",
    category: "Work",
    subtitle: "화장품 브랜드 반응형 웹",
    desc: "디자인 시안 기반 퍼블리싱 100% 단독 담당",
    detail: "화장품 브랜드 홈페이지 퍼블리싱을 단독으로 담당했습니다.\n\n디자인 시안을 기반으로 메인 페이지를 포함한 전체 UI를 구현하고 브랜드 이미지에 맞는 레이아웃과 인터랙션을 반영했습니다.\n\n다양한 디바이스에서 일관된 화면이 유지되도록 반응형 웹으로 제작했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/js.svg"],
    pageUrl: "https://www.dalbaglobal.com/",
  },
  {
    mainImg: "/wenerd_back.png",
    title: "위너드 케어",
    category: "Work",
    subtitle: "의료 예약 서비스 반응형 웹",
    desc: "디자인 시안 기반 퍼블리싱 100% 단독 담당",
    detail: "의료 예약 홈페이지 퍼블리싱을 단독으로 담당했습니다.\n\n디자인 시안을 기반으로 전체 UI를 구현하고 브랜드 톤에 맞는 깔끔한 레이아웃과 인터랙션을 반영했습니다.\n\n다양한 디바이스 환경에서도 일관된 화면 구성이 유지되도록 반응형으로 제작했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/js.svg"],
    pageUrl: "https://www.wenerdcare.com/main.php",
  },
  {
    mainImg: "/aisa_back.png",
    title: "아이사",
    category: "Work",
    subtitle: "이사 서비스 반응형 웹",
    desc: "디자인 시안 기반 퍼블리싱 100% 단독 담당",
    detail: "이사 서비스 홈페이지 퍼블리싱을 단독으로 담당했습니다.\n\n디자인 시안을 기반으로 전체 UI를 구현하고 신뢰감 있는 브랜드 이미지에 맞는 레이아웃을 구성했습니다.\n\n구조화된 마크업과 재사용 가능한 스타일로 반응형 웹을 제작했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/js.svg"],
    pageUrl: "https://xn--vf4b17f91b.kr/",
  },
  {
    mainImg: "/sodong_back.png",
    title: "소동",
    category: "Work",
    subtitle: "소모임 모바일 적응형 웹",
    desc: "모바일 중심 퍼블리싱 100% 단독 담당",
    detail: "소모임 웹 서비스를 모바일 환경에 맞게 퍼블리싱했습니다.\n\n디자인 시안을 기반으로 주요 화면과 인터랙션을 구현하고 적응형 모바일 레이아웃을 구성했습니다.\n\n전체 퍼블리싱을 단독으로 진행하며 구조화된 마크업과 재사용 가능한 스타일을 적용했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/js.svg"],
    pageUrl: "https://sodong.co.kr/",
  },
  {
    mainImg: "/b2b_back.png",
    title: "B2B 사이트",
    category: "Work",
    subtitle: "B2B 홈페이지 퍼블리싱",
    desc: "복수 버전 반응형 웹 퍼블리싱 단독 담당",
    detail: "다양한 B2B 홈페이지 퍼블리싱을 단독으로 담당했습니다.\n\n디자인 시안에 맞춰 반응형 UI를 구현하고 구조화된 마크업과 재사용 가능한 스타일로 화면을 구성했습니다.\n\n복수 버전의 동일한 품질을 유지하며 제작 기간과 일관성을 고려해 작업했습니다.",
    skills: ["/logo/html5.svg", "/logo/css3.svg", "/logo/js.svg"],
    notionUrl: "https://www.notion.so/B2B-site1-32d395dac8268032a26fc84dc01fab19?source=copy_link",
  },
];

export default function Projects() {
  const headRef = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<"All" | "Work" | "Side">("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  const filtered = projects.filter((project) => filter === "All" || project.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" style={{ padding: "96px 52px", borderBottom: "1px solid var(--rule)" }}>
      <div className="title_wrap_b">
        <h2 ref={headRef}>PROJECTS.</h2>
        <p>프로젝트를 선택해 상세 내용을 확인해보세요.</p>
      </div>

      <div className="project_toolbar">
        {(["All", "Work", "Side"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "active" : ""}
            onClick={() => {
              setFilter(item);
              setShowAll(false);
            }}
          >
            {item === "All" ? "전체" : item === "Work" ? "실무" : "사이드"}
            <span>{item === "All" ? projects.length : projects.filter((project) => project.category === item).length}</span>
          </button>
        ))}
      </div>

      <div className="project_list">
        {visible.map((project, index) => (
          <button
            type="button"
            className="project_item"
            key={project.title}
            onClick={() => setSelectedProject(project)}
            aria-label={`${project.title} 프로젝트 상세 보기`}
          >
            <span className="project_number">{String(index + 1).padStart(2, "0")}</span>
            <div className="project_thumb">
              <Image src={project.mainImg} alt="" fill sizes="(max-width: 768px) 50vw, 260px" />
            </div>
            <span className="project_category">{project.category === "Work" ? "WORK PROJECT" : "SIDE PROJECT"}</span>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <span className="project_open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {!showAll && visible.length < filtered.length && (
        <div className="btn_area">
          <button className="more_btn" type="button" onClick={() => setShowAll(true)}>
            프로젝트 더보기
            <span className="plus" aria-hidden="true" />
          </button>
        </div>
      )}

      {selectedProject && (
        <div className="project_modal" role="dialog" aria-modal="true" onClick={() => setSelectedProject(null)}>
          <div className="project_modal_inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal_close" aria-label="모달 닫기" onClick={() => setSelectedProject(null)} />
            <div className="project_modal_header">
              <span>{selectedProject.category === "Work" ? "WORK PROJECT" : "SIDE PROJECT"}</span>
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.subtitle}</p>
            </div>
            <div className="modal_content">
              <div className="project_modal_copy">
                <p className="desc">{selectedProject.desc}</p>
                <p className="detail">{selectedProject.detail}</p>
                <p className="sub_tit mt20">사용 스택</p>
                <div className="skills">
                  {selectedProject.skills.map((skill) => (
                    <div className="skill" key={skill}>
                      <Image src={skill} alt="" fill />
                    </div>
                  ))}
                </div>
                <div className="project_links">
                  {selectedProject.pageUrl && <a href={selectedProject.pageUrl} target="_blank" rel="noreferrer">Website ↗</a>}
                  {selectedProject.gitUrl && <a href={selectedProject.gitUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
                  {selectedProject.notionUrl && <a href={selectedProject.notionUrl} target="_blank" rel="noreferrer">Notion ↗</a>}
                </div>
              </div>
              <div className="main_img">
                <Image src={selectedProject.mainImg} alt={`${selectedProject.title} 프로젝트 이미지`} fill sizes="(max-width: 768px) 100vw, 400px" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
