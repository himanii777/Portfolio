// src/components/ProjectModal.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../data/projects.js";
import { ArrowUpRight } from "./Icons.jsx";

const ProjectModal = ({ projectId }) => {
  const navigate = useNavigate();
  const index = projects.findIndex((p) => p.id === projectId);
  const p = projects[index];
  // Which figure is showing, remembered per project so it resets when you move on.
  const [shot, setShot] = useState({ id: projectId, i: 0 });
  const img = shot.id === projectId ? shot.i : 0;
  const setImg = (i) => setShot({ id: projectId, i });
  const panel = useRef(null);

  const close = () => navigate("/", { preventScrollReset: true });
  const step = (dir) => {
    const next = projects[(index + dir + projects.length) % projects.length];
    navigate(`/projects/${next.id}`, { preventScrollReset: true, replace: true });
  };

  useEffect(() => {
    panel.current?.scrollTo?.(0, 0);
  }, [projectId]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!p) return null;

  return (
    <div className="modal" onClick={close}>
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        ref={panel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__top">
          <span className={`chip chip--${p.area}`}>
            {p.area === "language" ? "Language" : p.area === "vision" ? "Vision" : "Other"}
          </span>
          <div className="modal__nav">
            <span className="modal__count">
              {index + 1} / {projects.length}
            </span>
            <button onClick={() => step(-1)} aria-label="Previous project">←</button>
            <button onClick={() => step(1)} aria-label="Next project">→</button>
            <button onClick={close} aria-label="Close" className="modal__close">Close</button>
          </div>
        </div>

        <h2 id="modal-title" className="modal__title">{p.title}</h2>
        <p className="modal__sub">{p.subtitle}</p>

        {p.images.length > 0 && (
          <figure className="modal__figure">
            <div className="modal__img-wrap">
              <img src={p.images[img].src} alt={p.images[img].caption} key={img} />
            </div>
            <figcaption>
              {p.images.length > 1 && (
                <span className="modal__dots">
                  {p.images.map((im, i) => (
                    <button
                      key={im.caption}
                      className={i === img ? "is-active" : ""}
                      onClick={() => setImg(i)}
                      aria-label={`Show figure ${i + 1}`}
                    />
                  ))}
                </span>
              )}
              {p.images[img].caption}
            </figcaption>
          </figure>
        )}

        <div className="modal__cols">
          {p.question && (
            <div className="modal__block modal__block--q">
              <h3>The question</h3>
              <p>{p.question}</p>
            </div>
          )}
          {p.did?.length > 0 && (
            <div className="modal__block">
              <h3>{p.found ? "What I did" : "What it does"}</h3>
              <ul>
                {p.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
          {p.found?.length > 0 && (
            <div className="modal__block">
              <h3>What I found</h3>
              <ul>
                {p.found.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal__foot">
          <div className="modal__tech">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {p.links.length > 0 && (
            <div className="modal__links">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="modal__link">
                  {l.label} <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
