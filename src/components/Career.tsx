"use client";
import { useReveal } from "@/components/useReveal";
import { useState } from "react";

export default function Career() {
  const headRef = useReveal<HTMLHeadingElement>();
  const [open, setOpen] = useState<string | false>("corpus");

  return (
    <section id="experience" className="career_sec">
      <div className="career_inner">
        <div className="career_heading">
          <p>03 / EXPERIENCE</p>
          <h2 ref={headRef}>EXPERIENCE.</h2>
        </div>

        <article className="career_card">
          <div className="career_period">
            <span>2024.06 — 2026.03</span>
            <b>Previous</b>
          </div>

          <div className="career_content">
            <div className="career_company">
              <p>Frontend · Publishing</p>
              <h3>(주)비엔시스템</h3>
              <h4>퍼블리셔 · React 프론트엔드</h4>
            </div>

            <div className="career_stack" aria-label="사용 기술">
              <span>React</span>
              <span>Next.js</span>
              <span>TypeScript</span>
            </div>

            <div className="career_detail">
              <button type="button" onClick={() => setOpen(open === "bien" ? false : "bien")} aria-expanded={open === "bien"}>
                주요 업무
                <span aria-hidden="true">{open === "bien" ? "−" : "+"}</span>
              </button>
              {open === "bien" && (
                <ul>
                  <li>React.js, Next.js, TypeScript 기반 개발 및 유지보수</li>
                  <li>디지털 교과서 React 프론트엔드 개발</li>
                  <li>영상 강의 서비스 Next.js 관리자 페이지 개발</li>
                  <li>성형외과 채팅 관리 사이트 React UI 퍼블리싱</li>
                </ul>
              )}
            </div>
          </div>
        </article>

        <article className="career_card">
          <div className="career_period">
            <span>2026.04 — 현재</span>
            <b>Current</b>
          </div>

          <div className="career_content">
            <div className="career_company">
              <p>Frontend · Textbook</p>
              <h3>코퍼스랩</h3>
              <h4>프론트엔드 · 교재 제작</h4>
            </div>

            <div className="career_stack" aria-label="담당 업무">
              <span>Frontend</span>
              <span>교재 제작</span>
            </div>

            <div className="career_detail">
              <button type="button" onClick={() => setOpen(open === "corpus" ? false : "corpus")} aria-expanded={open === "corpus"}>
                주요 업무
                <span aria-hidden="true">{open === "corpus" ? "−" : "+"}</span>
              </button>
              {open === "corpus" && (
                <ul>
                  <li>파인애플앱 교재 제작 및 콘텐츠 구성</li>
                  <li>프론트엔드 개발 업무 참여</li>
                </ul>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
