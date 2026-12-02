// src/components/Education.jsx
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import kaistLogo from "../assets/kaist-logo.png";
import ksaLogo from "../assets/ksa-logo.png";

const schools = [
  {
    id: "kaist",
    logo: kaistLogo,
    logoAlt: "KAIST logo",
    when: "2022 to 2026",
    name: "Korea Advanced Institute of Science and Technology (KAIST)",
    what: "B.S., double major in Aerospace Engineering and Computer Science",
    note: "Graduated August 2026",
    place: "Daejeon, South Korea",
  },
  {
    id: "ksa",
    logo: ksaLogo,
    logoAlt: "Korea Science Academy of KAIST logo",
    when: "Until 2022",
    name: "Korea Science Academy of KAIST",
    what: "Science focused high school",
    note: "Graduated February 2022",
    place: "Busan, South Korea",
  },
];

const Education = () => (
  <section className="band band--blush" id="education">
    <div className="wrap">
      <SectionHead label="Education" title="Where I studied" />

      <ol className="edu">
        {schools.map((s, i) => (
          <Reveal as="li" key={s.id} delay={i * 80} className="edu__item">
            <span className="edu__logo">
              <img src={s.logo} alt={s.logoAlt} />
            </span>
            <div>
              <span className="edu__when">{s.when}</span>
              <h3 className="edu__name">{s.name}</h3>
              <p className="edu__what">{s.what}</p>
              <p className="edu__note">
                {s.note} · {s.place}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Education;
