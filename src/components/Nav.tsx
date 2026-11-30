"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "SKILLS" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#edu", label: "EDU" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#contact", label: "CONTACT" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .map((link) => ({ href: link.href, element: document.querySelector(link.href) }))
      .filter((section): section is { href: string; element: Element } => section.element !== null);

    const onScroll = () => {
      setSolid(window.scrollY > 60);

      const marker = window.innerHeight * 0.35;
      let current = "";

      sections.forEach((section) => {
        const rect = section.element.getBoundingClientRect();
        if (rect.top <= marker) current = section.href;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "#contact";
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeLabel = links.find((link) => link.href === active)?.label ?? "";

  useEffect(() => {
    document.documentElement.classList.toggle("nav-solid", solid);
  }, [solid]);

  return (
    <nav className="header_nav" aria-label="Primary navigation">
      <Link href="#" className="header_logo">
        PORTFOLIO
      </Link>

      {activeLabel && <span className="nav_mobile_active" aria-live="polite">{activeLabel}</span>}

      <ul className="header_nav_list">
        {links.map((l) => (
          <li key={l.href}>
            <button
              type="button"
              className={active === l.href ? "active" : ""}
              aria-current={active === l.href ? "location" : undefined}
              onClick={() => {
                const el = document.querySelector(l.href);
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {l.label}
            </button>
          </li>
        ))}
        {/* <li>
          <Link
            href="mailto:your@email.com"
            style={{
              fontFamily: "var(--font-syne-mono)",
              fontSize: 10,
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "var(--ink)",
              background: "var(--butter)",
              padding: "10px 22px",
              textDecoration: "none",
            }}
          >
            Hire Me
          </Link>
        </li> */}
      </ul>
    </nav>
  );
}
