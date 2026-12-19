import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  House,
  Mail,
  Moon,
  Sun,
  UserRound,
  Wrench,
} from "lucide-react";
import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";

const iconBySection = {
  home: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  skills: Wrench,
  projects: FolderKanban,
  contact: Mail,
};

function ThemeButton({ compact = false }) {
  const { theme, toggleTheme, language } = usePortfolio();
  const Icon = theme === "dark" ? Sun : Moon;
  const label =
    theme === "dark" ? copy[language].themeLight : copy[language].themeDark;

  return (
    <button
      className={`icon-button ${compact ? "icon-button-compact" : ""}`}
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Icon size={17} strokeWidth={1.9} />
    </button>
  );
}

function LanguageButton({ compact = false }) {
  const { language, toggleLanguage } = usePortfolio();
  return (
    <button
      className={`language-button ${compact ? "language-button-compact" : ""}`}
      type="button"
      onClick={toggleLanguage}
      aria-label={copy[language].language}
      title={copy[language].language}
    >
      <span className={language === "id" ? "language-active" : ""}>ID</span>
      <span className="language-divider">/</span>
      <span className={language === "en" ? "language-active" : ""}>EN</span>
    </button>
  );
}

export default function Navbar({ activeSection }) {
  const { language } = usePortfolio();
  const t = copy[language];

  return (
    <>
      <a href="#home" className="skip-link">
        {t.skipToContent}
      </a>
      <header className="desktop-header">
        <nav className="desktop-nav" aria-label={t.mainNavigation}>
          <a href="#home" className="brand-mark" aria-label={t.homeLink}>
            R<span>.</span>
          </a>
          <div className="desktop-nav-links">
            {portfolio.header.menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "nav-link-active" : ""}`}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                {item.label[language]}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a
              className="resume-button"
              href={portfolio.header.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.resume}
              {/* <ArrowUpRight size={14} /> */}
            </a>
            <ThemeButton />
            <LanguageButton />
          </div>
        </nav>
      </header>

      <div className="mobile-topbar">
        <a href="#home" className="brand-mark" aria-label={t.homeLink}>
          R<span>.</span>
        </a>
        <div className="mobile-top-actions">
          <ThemeButton compact />
          <LanguageButton compact />
          <a
            className="mobile-resume"
            href={portfolio.header.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.resume}
          >
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <nav className="mobile-bottom-nav" aria-label={t.mobileNavigation}>
        {portfolio.header.menuItems.map((item) => {
          const Icon = iconBySection[item.id] || Code2;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? "mobile-nav-link-active" : ""}`}
              aria-label={item.label[language]}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <Icon
                size={18}
                strokeWidth={activeSection === item.id ? 2.3 : 1.8}
              />
              <span>{item.label[language]}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
