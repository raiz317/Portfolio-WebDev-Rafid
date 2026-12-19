import { BriefcaseBusiness, CalendarDays, CheckCircle2 } from "lucide-react";
import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function Experience() {
  const { language } = usePortfolio();
  const t = copy[language];

  return (
    <section id="experience" className="section section-soft section-anchor">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            // eyebrow={t.experienceEyebrow}
            title={t.experienceTitle}
            intro={t.experienceIntro}
          />
        </Reveal>
        <div className="timeline-wrap">
          {portfolio.experience.map((item, index) => (
            <Reveal key={item.id} className="timeline-item" delay={index * 100}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={17} />
              </div>
              <article className="experience-card surface-card">
                <div className="experience-topline">
                  <div>
                    <p className="experience-role">{item.role[language]}</p>
                    <h3>{item.company}</h3>
                  </div>
                  <span className="experience-date">
                    <CalendarDays size={14} />
                    {item.period[language]}
                  </span>
                </div>
                <div className="experience-divider" />
                <p className="responsibility-label">{t.responsibilities}</p>
                <ul className="responsibility-list">
                  {item.responsibilities.map(
                    (responsibility, responsibilityIndex) => (
                      <li key={responsibilityIndex}>
                        <CheckCircle2 size={16} />
                        <span>{responsibility[language]}</span>
                      </li>
                    ),
                  )}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
