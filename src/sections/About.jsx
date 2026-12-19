import { ArrowRight, GraduationCap, Layers3 } from "lucide-react";
import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function About() {
  const { language } = usePortfolio();
  const t = copy[language];
  const data = portfolio.about;

  return (
    <section id="about" className="section section-anchor">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            // eyebrow={t.aboutEyebrow}
            title={t.aboutTitle}
            intro={t.aboutIntro}
          />
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-bio-card surface-card">
            <div className="card-kicker">
              <span className="card-kicker-icon">
                <Layers3 size={16} />
              </span>
              <span>{language === "id" ? "PROFIL SINGKAT" : "PROFILE"}</span>
            </div>
            <p>{data.bio[language]}</p>
          </Reveal>
          <div className="about-side-column">
            <Reveal className="info-card surface-card" delay={80}>
              <div className="info-card-heading">
                <span className="info-icon">
                  <GraduationCap size={18} />
                </span>
                <h3>{t.education}</h3>
              </div>
              <h4>{data.education.school}</h4>
              <p className="info-muted">{data.education.major[language]}</p>
              <div className="info-period">
                {data.education.period[language]}
              </div>
            </Reveal>
            <Reveal className="info-card surface-card" delay={150}>
              <div className="info-card-heading">
                <span className="info-icon">
                  <Layers3 size={18} />
                </span>
                <h3>{t.focus}</h3>
              </div>
              <div className="focus-tags">
                {data.techStackFocus.map((item) => (
                  <span className="focus-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <a className="text-link" href="#skills">
                {language === "id" ? "Jelajahi keahlian" : "Explore skills"}
                <ArrowRight size={14} />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
