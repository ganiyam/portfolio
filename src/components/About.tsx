"use client";
import { motion } from "framer-motion";

import { useReveal } from "@/components/useReveal";
import { useEffect, useRef } from "react";

export default function About() {
  const contactMailto =
    "mailto:ganiyam13@gmail.com?subject=%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4%20%EB%AC%B8%EC%9D%98&body=%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%2C%20%EC%9E%A5%EA%B0%80%EC%9D%80%EB%8B%98.";
  const ref = useRef<HTMLHeadingElement>(null);
  const headRef = useReveal<HTMLDivElement>();

  useEffect(() => {
    const el = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el?.classList.add("active");
        }
      },
      { threshold: 0.4 },
    );

    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);
  return (
    <motion.section id="about" className="about_sec">
      <div className="about_inner">
        <header className="about_heading">
          <p className="about_eyebrow">01 / INTRODUCTION</p>
          <h2 ref={headRef}>ABOUT.</h2>
        </header>

        <div className="aboutme_content">
          <div className="about_intro">
            <h3 ref={ref} className="about_desc">
              <b>React</b>와 <b>Next.js</b>를 주무기로,
              <br />
              사용자가 직접 맞닿는 화면을 만드는
              <br />
              <b>프론트엔드 개발자</b>입니다.
            </h3>
            <p className="about_subcopy">
              디자인을 구현하는 것에 머물지 않고, 컴포넌트 구조와 상태 관리,
              렌더링 성능까지 함께 고민합니다. 느린 페이지와 깨지는 레이아웃은
              사용자가 말하지 않아도 느낀다고 믿습니다.
            </p>
          </div>

          <div className="about_profile">
            <ul className="about_me">
              <li>
                <span>Name</span>
                <p>장가은 <small>Jang Gaeun</small></p>
              </li>
              <li>
                <span>Role</span>
                <p>Frontend Developer</p>
              </li>
              <li>
                <span>Email</span>
                <p><a href="mailto:ganiyam13@gmail.com">ganiyam13@gmail.com</a></p>
              </li>
              <li>
                <span>GitHub</span>
                <p>
                  <a href="https://github.com/ganiyam" target="_blank" rel="noreferrer">
                    github.com/ganiyam
                  </a>
                </p>
              </li>
            </ul>

            <div className="about_btns">
              <motion.a
              href={contactMailto}
                className="btn contact"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
              >
                Let&apos;s talk
                <span aria-hidden="true">↗</span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
