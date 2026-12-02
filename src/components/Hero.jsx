// src/components/Hero.jsx
import HimaniPic from "../assets/Himani.jpg";
import { scrollToSection } from "./useActiveSection.js";

const interests = [
  "LLM interpretability",
  "LLM alignment",
  "AI detection",
  "Computer vision",
];

const Hero = () => {
  return (
    <section className="hero" id="home">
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
            My research interests are LLM interpretability and alignment, AI
            detection, and computer vision.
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

        <div className="stage">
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
            {/* the cat takes a nap here after each lap */}
            <span className="sleeper" aria-hidden="true">
              <svg viewBox="0 0 160 62">
                <path
                  className="sleeper__cat"
                  d="M30,58 C20,58 17,50 22,43 C30,28 48,19 68,19 C88,19 104,24 115,31 C117,28 119,25 121,24 L125,15 L130,24 C133,23.5 136,23.5 139,24.5 L143,16 L147,27 C152,32 153,40 150,46 C154,47 158,49 159,52 C160,56 157,58 153,58 Z"
                />
                <path className="sleeper__tail" d="M30,54 C16,57 6,55 3,47" />
                <path className="sleeper__eye" d="M135,38 q3,2.4 6,0" />
              </svg>
              <span className="sleeper__z sleeper__z--1">z</span>
              <span className="sleeper__z sleeper__z--2">z</span>
              <span className="sleeper__z sleeper__z--3">z</span>
            </span>
          </div>
          <div className="float-card float-card--free">
            <span className="float-card__label">When I'm free</span>
            Travelling and painting
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
