// src/components/Hero.jsx
import { useRef } from "react";
import HimaniPic from "../assets/Himani.jpg";
import { scrollToSection } from "./useActiveSection.js";

const interests = [
  "LLM interpretability",
  "LLM alignment",
  "AI detection",
  "Computer vision",
];

const Hero = () => {
  const stage = useRef(null);

  // The layers around the photo drift at different depths as the mouse moves.
  const onMove = (e) => {
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--px",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    el.style.setProperty(
      "--py",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--px", 0);
    stage.current?.style.setProperty("--py", 0);
  };

  return (
    <section
      className="hero"
      id="home"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob" />
        <span className="hero__dots hero__dots--a" />
        <span className="hero__dots hero__dots--b" />
      </div>

      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__hello">
            <span className="hero__rule" />
            Hello, I'm
          </p>

          <h1 className="hero__name">
            Himani
            <br />
            Paudayal
          </h1>

          <div className="bbox">
            <span className="bbox__text">
              LLM Research &amp; Computer Vision
            </span>
            <i className="bbox__h bbox__h--tl" />
            <i className="bbox__h bbox__h--tr" />
            <i className="bbox__h bbox__h--bl" />
            <i className="bbox__h bbox__h--br" />
          </div>

          <p className="hero__summary">
            I'm starting my master's in Computing at Simon Fraser University in
            January 2027, supervised by Professor Marzena Karpinska. My research
            interests are LLM interpretability and alignment, AI detection, and
            computer vision.
          </p>

          <div className="interests-row">
            <span className="interests-row__label">Research interests</span>
            <ul>
              {interests.map((it, i) => (
                <li key={it} style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                  {it}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__actions">
            <button
              className="btn btn--dark"
              onClick={() => scrollToSection("projects")}
            >
              View projects
            </button>
            <a
              className="btn btn--light"
              href="https://www.linkedin.com/in/himani-paudayal-226b602a9/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="stage" ref={stage}>
          <span className="stage__halo" />
          <span className="stage__rings" />
          <span className="stage__outline" />
          <div className="stage__photo">
            <img src={HimaniPic} alt="Himani Paudayal" />
          </div>

          {/* decorative shapes */}
          <svg
            className="shape shape--arc"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="96" />
          </svg>
          <span className="walker" aria-hidden="true">
            <img src="/cat.png" alt="" />
          </span>
          <span className="stage__grid" aria-hidden="true" />

          <div className="float-card float-card--school">
            <span className="float-card__label">Graduated</span>
            KAIST, 2026
          </div>
          <div className="float-card float-card--free">
            <span className="float-card__label">When I'm free</span>
            Travelling and painting
          </div>
        </div>
      </div>

      <button
        className="hero__scroll"
        onClick={() => scrollToSection("experience")}
        aria-label="Scroll down"
      >
        <span />
      </button>
    </section>
  );
};

export default Hero;
