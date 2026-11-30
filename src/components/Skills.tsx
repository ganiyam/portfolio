"use client";
import { useReveal } from "@/components/useReveal";
import Image from "next/image";
import { useState } from "react";

const SKILL_ITEMS = [
  { name: "HTML5", src: "/logo/html5.svg", category: "frontend" },
  { name: "CSS3", src: "/logo/css3.svg", category: "frontend" },
  { name: "JavaScript", src: "/logo/js.svg", category: "frontend" },
  { name: "TypeScript", src: "/logo/ts.svg", category: "frontend" },
  { name: "Sass", src: "/logo/sass.svg", category: "library" },
  { name: "Bootstrap", src: "/logo/bootstrap.svg", category: "library" },
  { name: "Tailwind CSS", src: "/logo/tailwind.svg", category: "library" },
  { name: "Styled Components", src: "/logo/styled.svg", category: "library" },
  { name: "React", src: "/logo/react.svg", category: "frontend" },
  { name: "Next.js", src: "/logo/next.svg", category: "frontend" },
  { name: "GitHub", src: "/logo/github.svg", category: "env" },
  { name: "GitLab", src: "/logo/lab.svg", category: "env" },
];

export default function Skills() {
  const headRef = useReveal<HTMLDivElement>();
  const [active, setActive] = useState("frontend");

  return (
    <section id="skills" style={{ padding: "96px 52px" }}>
      <div className="inner">
        <div className="title_wrap_b">
          <h2 ref={headRef}>SKILLS.</h2>
          <p>아래의 기술을 사용할 수 있습니다.</p>
        </div>
        <div className="skill_area">
          <ul className="skill_ul">
            <li>
              <button className={active === "frontend" ? "on" : ""} onClick={() => setActive("frontend")}>
                프론트엔드
              </button>
            </li>
            <li>
              <button className={active === "library" ? "on" : ""} onClick={() => setActive("library")}>
                라이브러리
              </button>
            </li>
            <li>
              <button className={active === "env" ? "on" : ""} onClick={() => setActive("env")}>
                환경 및 배포
              </button>
            </li>
          </ul>
          <div className="skill_badges">
            {SKILL_ITEMS.map((skill) => (
              <div
                key={skill.name}
                className={`skills ${active === skill.category ? "active" : "blur"}`}
                tabIndex={0}
                aria-label={skill.name}
              >
                <Image src={skill.src} alt={skill.name} fill />
                <span className="skill_tooltip" role="tooltip">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <div ref={topRef} className="rv" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingRight: 52, marginBottom: 52 }}>
        <div>
          <div
            style={{
              fontFamily: "var(--font-syne-mono)",
              fontSize: 9,
              letterSpacing: ".35em",
              textTransform: "uppercase",
              color: "var(--butter)",
              marginBottom: 12,
            }}
          >
            02 — Skills
          </div>
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(44px,6vw,80px)",
              fontWeight: 600,
              lineHeight: 0.9,
              letterSpacing: "-.03em",
            }}
          >
            Tech <em style={{ fontStyle: "italic", color: "var(--butter)" }}>Stack.</em>
          </h2>
        </div>
        <span
          style={{
            fontFamily: "var(--font-syne-mono)",
            fontSize: 9,
            letterSpacing: ".25em",
            textTransform: "uppercase",
            color: "rgba(245,240,228,.18)",
          }}
        >
          3 Areas · 22+ Tools
        </span>
      </div> */}

      {/* <div ref={rowRef} className="rv" style={{ display: "flex", gap: 2 }}>
        {SKILLS.map((skill) => (
          <SkillCard key={skill.n} {...skill} />
        ))}
      </div> */}
    </section>
  );
}
