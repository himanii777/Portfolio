// src/components/SectionHead.jsx
import Reveal from "./Reveal.jsx";

const SectionHead = ({ label, title, children, light = false }) => (
  <Reveal className={`shead ${light ? "shead--light" : ""}`}>
    <p className="shead__label">
      <span className="shead__rule" />
      {label}
    </p>
    <h2 className="shead__title">{title}</h2>
    {children}
  </Reveal>
);

export default SectionHead;
