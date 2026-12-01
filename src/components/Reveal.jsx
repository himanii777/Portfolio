// src/components/Reveal.jsx
// Fades children in the first time they scroll into view.
import { useEffect, useRef, useState } from "react";

const Reveal = ({ as = "div", delay = 0, from = "up", className = "", children, ...rest }) => {
  const Tag = as;
  const ref = useRef(null);
  // Without IntersectionObserver (very old browsers) just show everything.
  const [shown, setShown] = useState(() => !("IntersectionObserver" in window));

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${from} ${shown ? "is-shown" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
