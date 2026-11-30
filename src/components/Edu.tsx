"use client";
import { useReveal } from "@/components/useReveal";
export default function Edu() {
  const headRef = useReveal<HTMLHeadingElement>();
  return (
    <section id="edu" className="edu_sec">
      <div className="edu_inner">
        <div className="edu_heading">
          <p>04 / EDUCATION</p>
          <h2 ref={headRef}>EDUCATION.</h2>
        </div>
        <div className="edu_list">
          <article className="edu_card">
            <span className="edu_period">2020.03 — 2024.08</span>
            <div className="edu_card_main">
              <p className="edu_kind">University</p>
              <h3>대진대학교</h3>
              <h4>컴퓨터공학 전공</h4>
              <p>웹 프로그래밍 · 스마트앱 개발 · React 기반 프론트엔드</p>
            </div>
          </article>
          <article className="edu_card">
            <span className="edu_period">2022.05 — 2024.02</span>
            <div className="edu_card_main">
              <p className="edu_kind">Bootcamp</p>
              <h3>코리아IT 노원점</h3>
              <h4>웹 개발 과정 수료</h4>
              <p>Java · JSP · JavaScript · Spring MVC · Database</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
