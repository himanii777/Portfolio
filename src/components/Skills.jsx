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
    label: "Engineering",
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

const Chip = ({ s }) => <span className="skill">{s.name}</span>;

const Skills = () => (
  <section className="band" id="skills">
    <div className="wrap">
      <SectionHead label="Skills" title="What I work with" />

      <div className="marquees">
        {rows.map((row, i) => (
          <Reveal key={row.label} delay={i * 80} className="marquee-row">
            <span className="marquee-row__label">{row.label}</span>
            <div className={`marquee ${i % 2 ? "marquee--reverse" : ""}`}>
              <div className="marquee__track">
                {row.items.map((s) => (
                  <Chip s={s} key={s.name} />
                ))}
                <span className="marquee__copy" aria-hidden="true">
                  {row.items.map((s) => (
                    <Chip s={s} key={s.name} />
                  ))}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
