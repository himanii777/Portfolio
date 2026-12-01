// src/components/Experience.jsx
// LinkedIn style: one block per organisation, every role I held there listed inside.
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import { experience } from "../data/experience.js";

const Experience = () => (
  <section className="band" id="experience">
    <div className="wrap exp">
      <div className="exp__side">
        <SectionHead label="Experience" title="Where I've worked" />
        <p className="exp__intro">
          Research labs and industry teams in Korea, Nepal and Canada, across
          language models, 3D vision and medical AI.
        </p>
        <div className="orbit" aria-hidden="true">
          <span className="orbit__ring orbit__ring--1" />
          <span className="orbit__ring orbit__ring--2" />
          <span className="orbit__ring orbit__ring--3" />
          <img src="/cat.png" alt="" className="orbit__cat" />
        </div>
      </div>

      <ol className="orgs">
        {experience.map((o, i) => (
          <Reveal as="li" key={o.id} delay={i * 60} className="org">
            <div className="org__body">
              <header className="org__head">
                <h3 className="org__name">{o.org}</h3>
                <p className="org__meta">
                  {o.orgFull ? `${o.orgFull} · ` : ""}
                  {o.place}
                </p>
              </header>

              <ol
                className={`roles ${o.roles.length > 1 ? "roles--many" : ""}`}
              >
                {o.roles.map((r) => (
                  <li className="role" key={r.title}>
                    <h4 className="role__title">{r.title}</h4>
                    <p className="role__when">
                      {r.type && (
                        <span
                          className={`role__type role__type--${r.type.toLowerCase().replace(" ", "-")}`}
                        >
                          {r.type}
                        </span>
                      )}
                      {r.when}
                      {r.current && <span className="role__now">Current</span>}
                    </p>
                    {r.line && <p className="role__line">{r.line}</p>}
                    {r.tags && (
                      <ul className="tags">
                        {r.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
