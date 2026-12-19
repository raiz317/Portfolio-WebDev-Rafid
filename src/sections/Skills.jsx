import {
  Braces,
  Database,
  Fingerprint,
  LayoutTemplate,
  Wrench,
} from "lucide-react";
import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const skillIcons = {
  backend: Braces,
  databases: Database,
  frontend: LayoutTemplate,
  tools: Wrench,
  interpersonal: Fingerprint,
};

export default function Skills() {
  const { language } = usePortfolio();
  const t = copy[language];

  return (
    <section id="skills" className="section section-anchor">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            // eyebrow={t.skillsEyebrow}
            title={t.skillsTitle}
            intro={t.skillsIntro}
          />
        </Reveal>
        <div className="skills-grid">
          {portfolio.skills.map((group, index) => {
            const Icon = skillIcons[group.id] || Braces;
            return (
              <Reveal
                key={group.id}
                className={`skill-card surface-card skill-card-${group.id}`}
                delay={index * 65}
              >
                <div className="skill-card-heading">
                  <span className="skill-icon">
                    <Icon size={19} />
                  </span>
                  <h3>{group.label[language]}</h3>
                </div>
                <div className="skill-list">
                  {group.items.map((skill) => (
                    <span className="skill-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
