// src/components/Projects.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import { ArrowUpRight, GitHubIcon } from "./Icons.jsx";
import { projects, projectFilters } from "../data/projects.js";

const areaName = { language: "Language", vision: "Vision", other: "Other" };

// For projects with no figure, a small drawing so the card isn't empty.
const GraphArt = () => (
  <svg className="pcard__art" viewBox="0 0 200 120" aria-hidden="true">
    {[
      [30, 30, 80, 60],
      [80, 60, 140, 30],
      [80, 60, 120, 95],
      [140, 30, 175, 70],
      [120, 95, 175, 70],
      [30, 30, 45, 90],
      [45, 90, 120, 95],
      [80, 60, 45, 90],
    ].map(([x1, y1, x2, y2], i) => (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
    ))}
    {[
      [30, 30],
      [80, 60],
      [140, 30],
      [120, 95],
      [175, 70],
      [45, 90],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={i === 1 ? 9 : 6} />
    ))}
  </svg>
);

const CodeArt = () => (
  <svg
    className="pcard__art pcard__art--code"
    viewBox="0 0 200 120"
    aria-hidden="true"
  >
    {[
      [24, 24, 60],
      [36, 38, 90],
      [36, 52, 70],
      [48, 66, 84],
      [48, 80, 52],
      [36, 94, 40],
    ].map(([x, y, w], i) => (
      <rect
        key={i}
        x={x}
        y={y}
        width={w}
        height="7"
        rx="3.5"
        style={{ animationDelay: `${i * 0.15}s` }}
      />
    ))}
    <text x="150" y="78">
      {"{ }"}
    </text>
  </svg>
);

const ProjectCard = ({ p, index }) => {
  const navigate = useNavigate();
  const open = () =>
    navigate(`/projects/${p.id}`, { preventScrollReset: true });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal
      delay={(index % 2) * 70}
      className={`pcard-wrap ${p.featured ? "pcard-wrap--wide" : ""}`}
    >
      <button
        type="button"
        className="pcard"
        onClick={open}
        onPointerMove={onMove}
      >
        <span className="pcard__media">
          {p.images[0] ? (
            <img src={p.images[0].src} alt="" loading="lazy" />
          ) : p.art === "code" ? (
            <CodeArt />
          ) : (
            <GraphArt />
          )}
        </span>
        <span className="pcard__body">
          <span className="pcard__meta">
            <span className={`chip chip--${p.area}`}>{areaName[p.area]}</span>
            {p.year && <span className="pcard__year">{p.year}</span>}
          </span>
          <span className="pcard__title">
            {p.title}
            <ArrowUpRight />
          </span>
          <span className="pcard__sub">{p.subtitle}</span>
          <span className="pcard__tech">
            {p.tech.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </span>
        </span>
      </button>
    </Reveal>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.area === filter);

  return (
    <section className="band band--blush" id="projects">
      <div className="wrap">
        <SectionHead label="Research and code" title="Projects">
          <div
            className="segmented"
            role="tablist"
            aria-label="Filter projects"
          >
            {projectFilters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`segmented__btn ${filter === f.id ? "is-active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span className="segmented__count">
                  {f.id === "all"
                    ? projects.length
                    : projects.filter((p) => p.area === f.id).length}
                </span>
              </button>
            ))}
          </div>
        </SectionHead>

        <div className="pgrid" key={filter}>
          {shown.map((p, i) => (
            <ProjectCard p={p} index={i} key={p.id} />
          ))}
        </div>

        <Reveal>
          <a
            className="gh-strip"
            href="https://github.com/himanii777"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon />
            <span>
              <strong>More on GitHub</strong>
              <span className="gh-strip__sub">
                Smaller experiments and notebooks
              </span>
            </span>
            <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
