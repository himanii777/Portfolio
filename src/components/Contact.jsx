// src/components/Contact.jsx
import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

const EMAIL = "himanipaudayal@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="band" id="contact">
      <div className="wrap">
        <Reveal className="contact">
          <span className="contact__rings" aria-hidden="true" />
          <svg
            className="cshape cshape--wave"
            viewBox="0 0 120 30"
            aria-hidden="true"
          >
            <path d="M4 15c10-12 18-12 28 0s18 12 28 0 18-12 28 0 18 12 28 0" />
          </svg>
          <span className="cshape cshape--half" aria-hidden="true" />
          <span className="cshape cshape--orbit" aria-hidden="true">
            <i />
          </span>
          <span className="cshape cshape--dots" aria-hidden="true" />
          <img
            src="/cat.png"
            alt=""
            className="cshape cshape--cat"
            aria-hidden="true"
          />
          <div className="contact__body">
            <p className="shead__label shead__label--light">
              <span className="shead__rule" />
              Contact
            </p>
            <h2 className="contact__title">Get in touch</h2>
            <p className="contact__text">
              I'm open to research collaborations. Email is the best way to
              reach me.
            </p>

            <div className="contact__row">
              <a className="btn btn--white" href={`mailto:${EMAIL}`}>
                <MailIcon />
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copy}
                className="btn btn--ghost-light"
              >
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>

            <div className="contact__links">
              <a
                href="https://github.com/himanii777"
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/himani-paudayal-226b602a9/"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
