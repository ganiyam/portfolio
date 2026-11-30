"use client";
import { useReveal } from "@/components/useReveal";

export default function Thanke() {
  const contactMailto =
    "mailto:ganiyam13@gmail.com?subject=%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4%20%EB%AC%B8%EC%9D%98&body=%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%2C%20%EC%9E%A5%EA%B0%80%EC%9D%80%EB%8B%98.";
  const headRef = useReveal<HTMLSpanElement>();

  return (
    <section id="contact" className="contact_sec">
      <div className="contact_inner">
        <div className="contact_heading">
          <p>05 / CONTACT</p>
          <span ref={headRef}>감사합니다.</span>
        </div>

        <div className="contact_main">
          <p className="contact_kicker">함께 일할 준비가 되어 있습니다</p>
          <h2>
            새로운 기회를 기다리고 있습니다.
            <a href={contactMailto}>
              이야기를 나눠요
              <span aria-hidden="true">↗</span>
            </a>
          </h2>
        </div>

        <div className="contact_links">
          <a href={contactMailto} className="contact_card">
            <span>Email</span>
            <strong>ganiyam13@gmail.com</strong>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="tel:+821099159199" className="contact_card">
            <span>Phone</span>
            <strong>010-9915-9199</strong>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="https://github.com/ganiyam" target="_blank" rel="noreferrer" className="contact_card">
            <span>GitHub</span>
            <strong>github.com/ganiyam</strong>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </div>
    </section>
  );
}
