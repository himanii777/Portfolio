// src/components/Skills.jsx
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

const rows = [
  {
    label: "Research",
    items: [
      { name: "LLM fine-tuning" },
      { name: "LoRA" },
      { name: "Model compression" },
      { name: "Quantization and pruning" },
      { name: "Interpretability" },
      { name: "3D reconstruction" },
      { name: "Generative models" },
      { name: "Object detection" },
    ],
  },
  {
    label: "ML frameworks",
    items: [
      { name: "PyTorch" },
      { name: "TensorFlow" },
      { name: "bitsandbytes" },
      { name: "Intel Neural Compressor" },
      { name: "YOLO" },
      { name: "Gaussian Splatting" },
      { name: "Depth Anything" },
      { name: "StyleGAN and CLIP" },
      { name: "scikit-learn" },
      { name: "OpenCV" },
    ],
  },
  {
    label: "Languages",
    items: [
      { name: "Python" },
      { name: "Rust" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "C" },
      { name: "SQL" },
      { name: "MATLAB" },
    ],
  },
  {
    label: "Tools and web",
    items: [
      { name: "Docker" },
      { name: "Git" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "React" },
      { name: "Node.js" },
      { name: "Spring Boot" },
    ],
  },
];

const Skills = () => (
  <section className="band" id="skills">
    <div className="wrap">
      <SectionHead label="Skills" title="What I work with" />

      <Reveal className="tree">
        <div className="tree__root" aria-hidden="true">
          <img src="/cat.png" alt="" />
        </div>
        <ul className="tree__branches">
          {rows.map((row, i) => (
            <li
              key={row.label}
              className={`branch ${i === 0 ? "branch--lead" : ""}`}
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <span className="branch__label">{row.label}</span>
              <ul className="branch__leaves">
                {row.items.map((s) => (
                  <li key={s.name}>{s.name}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default Skills;
