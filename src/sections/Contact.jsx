import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import Reveal from "../components/Reveal.jsx";

const Github = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://w3.org"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://w3.org"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const { language } = usePortfolio();
  const t = copy[language];
  const data = portfolio.contact;

  return (
    <section id="contact" className="section section-anchor contact-section">
      <div className="page-container">
        <Reveal className="contact-panel">
          <div className="contact-panel-glow" />
          <div className="contact-copy">
            {/* <p className="contact-eyebrow">{t.contactEyebrow}</p> */}
            <h2>{data.heading[language]}</h2>
            <p className="contact-subheading">{data.subheading[language]}</p>
            <a className="contact-primary-button" href={`mailto:${data.email}`}>
              {t.emailMe}
              {/* <ArrowUpRight size={17} /> */}
            </a>
          </div>
          <div className="contact-links" aria-label={t.contactTitle}>
            <a href={`mailto:${data.email}`} className="contact-link-card">
              <span className="contact-link-icon">
                <Mail size={18} />
              </span>
              <span>
                <small>Email</small>
                <strong>{data.email}</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={data.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-icon">
                <Github size={18} />
              </span>
              <span>
                <small>{t.github}</small>
                <strong>github.com/raiz317</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={data.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-icon">
                <Linkedin size={18} />
              </span>
              <span>
                <small>{t.linkedin}</small>
                <strong>rafid-faiz</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={data.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-icon">
                <MessageCircle size={18} />
              </span>
              <span>
                <small>{t.whatsapp}</small>
                <strong>WhatsApp</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
