// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";
import useActiveSection, { sections, scrollToSection } from "./useActiveSection.js";

const Navbar = () => {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__inner">
        <button className="nav__brand" onClick={() => go("home")}>
          <img src="/cat.png" alt="" className="nav__cat" />
          <span>LoRA The Explorer</span>
        </button>

        <nav className="nav__links" aria-label="Sections">
          {sections
            .filter((s) => s.id !== "contact")
            .map((s) => (
              <button
                key={s.id}
                className={`nav__link ${active === s.id ? "is-active" : ""}`}
                onClick={() => go(s.id)}
              >
                {s.label}
              </button>
            ))}
          <button className="nav__link nav__link--mobile-only" onClick={() => go("contact")}>
            Contact
          </button>
        </nav>

        <div className="nav__right">
          <a href="https://github.com/himanii777" target="_blank" rel="noreferrer" aria-label="GitHub" className="nav__icon">
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/himani-paudayal-226b602a9/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="nav__icon"
          >
            <LinkedInIcon />
          </a>
          <button className="btn btn--small" onClick={() => go("contact")}>
            Contact
          </button>
        </div>

        <button
          className="nav__burger"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
