import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Ban,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Pause,
  Play,
  X,
} from "lucide-react";

import { portfolio, copy } from "../data/portfolio.js";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import ImageWithFallback from "../components/ImageWithFallback.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

// Mengambil teks sesuai bahasa yang sedang aktif
function getLocalized(value, language) {
  if (typeof value === "string") return value;

  return value?.[language] ?? value?.en ?? value?.id ?? "";
}

// Mendukung format URL baru maupun format data lama
function getProjectLinks(project) {
  return {
    repository:
      project.repositoryUrl ||
      project.repoUrl ||
      (project.linkType === "repository" ? project.url : ""),

    demo:
      project.demoUrl ||
      project.liveDemoUrl ||
      (project.linkType === "demo" ? project.url : ""),
  };
}

// Tombol link pada modal
function ProjectAction({ href, children, icon }) {
  if (!href) {
    return (
      <button
        type="button"
        className="project-modal-action project-modal-action-disabled"
        disabled
        title="Link belum tersedia"
      >
        {children}
        {/* <Ban size={16} /> */}
      </button>
    );
  }

  return (
    <a
      className="project-modal-action"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {/* {icon} */}
    </a>
  );
}

export default function Projects() {
  const { language } = usePortfolio();
  const t = copy[language];

  const projects = portfolio.projects || [];

  // Duplikasi lima kelompok agar perputaran tidak terlihat
  const carouselProjects =
    projects.length > 1
      ? Array.from({ length: 5 }, () => projects).flat()
      : projects;

  const viewportRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);
  const loopWidthRef = useRef(0);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Membuka modal detail
  const openProject = (project) => {
    previouslyFocusedRef.current = document.activeElement;
    setSelectedProject(project);
  };

  // Mengukur jarak antar kelompok proyek dan memulai dari kelompok tengah
  useLayoutEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport || projects.length <= 1) return;

    const measureAndPosition = () => {
      const cards = viewport.querySelectorAll(".project-preview-card");

      if (cards.length <= projects.length * 2) return;

      const firstCard = cards[0];
      const duplicateFirstCard = cards[projects.length];

      // Jarak aktual antara proyek pertama dan salinan berikutnya
      const loopWidth =
        duplicateFirstCard.getBoundingClientRect().left -
        firstCard.getBoundingClientRect().left;

      if (loopWidth <= 0) return;

      const previousWidth = loopWidthRef.current;

      loopWidthRef.current = loopWidth;

      // Hanya reposisi ketika pertama kali dibuat atau ukuran berubah
      if (previousWidth === 0 || Math.abs(previousWidth - loopWidth) > 1) {
        const previousBehavior = viewport.style.scrollBehavior;

        viewport.style.scrollBehavior = "auto";
        viewport.scrollLeft = loopWidth * 2;
        viewport.style.scrollBehavior = previousBehavior;
      }
    };

    measureAndPosition();

    const observer = new ResizeObserver(measureAndPosition);

    observer.observe(viewport);

    return () => observer.disconnect();
  }, [projects.length]);

  // Menjaga carousel tetap berada di kelompok tengah
  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport || projects.length <= 1) return;

    let scrollTimer = null;

    const normalizePosition = () => {
      const loopWidth = loopWidthRef.current;

      if (!loopWidth) return;

      const lowerBoundary = loopWidth;
      const upperBoundary = loopWidth * 3;

      let currentPosition = viewport.scrollLeft;

      // Jika terlalu jauh ke kiri, pindahkan ke salinan di kanan
      while (currentPosition < lowerBoundary - 1) {
        currentPosition += loopWidth;
      }

      // Jika terlalu jauh ke kanan, pindahkan ke salinan di kiri
      while (currentPosition >= upperBoundary - 1) {
        currentPosition -= loopWidth;
      }

      // Tidak perlu melakukan apa pun jika masih dalam batas aman
      if (Math.abs(currentPosition - viewport.scrollLeft) < 1) {
        return;
      }

      // Reset tanpa animasi karena posisi visualnya identik
      const previousBehavior = viewport.style.scrollBehavior;

      viewport.style.scrollBehavior = "auto";
      viewport.scrollLeft = currentPosition;
      viewport.style.scrollBehavior = previousBehavior;
    };

    const handleScroll = () => {
      window.clearTimeout(scrollTimer);

      // Tunggu hingga pergerakan scroll berhenti
      scrollTimer = window.setTimeout(normalizePosition, 180);
    };

    viewport.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      viewport.removeEventListener("scroll", handleScroll);
      window.clearTimeout(scrollTimer);
    };
  }, [projects.length]);

  // Menutup modal dengan tombol Escape dan mengunci scroll halaman
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      previouslyFocusedRef.current?.focus();
    };
  }, [selectedProject]);

  // Menggeser carousel secara manual
  const scrollProjects = (direction) => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const track = viewport.querySelector(".projects-track");
    const firstCard = viewport.querySelector(".project-preview-card");

    if (!firstCard) return;

    const gap = track
      ? parseFloat(window.getComputedStyle(track).columnGap) || 20
      : 20;

    const step = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;

    if (direction > 0 && viewport.scrollLeft >= maxScroll - 8) {
      viewport.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && viewport.scrollLeft <= 8) {
      viewport.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      viewport.scrollBy({
        left: direction * step,
        behavior: "smooth",
      });
    }
  };

  // Infinite Auto-scroll
  useEffect(() => {
    if (
      projects.length <= 1 ||
      isPaused ||
      isHovered ||
      isFocused ||
      selectedProject
    ) {
      return;
    }

    // Menghormati pengaturan reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      const viewport = viewportRef.current;

      if (!viewport) return;

      const firstCard = viewport.querySelector(".project-preview-card");
      const track = viewport.querySelector(".projects-track");

      if (!firstCard) return;

      const gap = track
        ? parseFloat(window.getComputedStyle(track).columnGap) || 20
        : 20;

      const cardWidth = firstCard.getBoundingClientRect().width + gap;

      // Selalu bergerak ke kanan (card keluar dari sisi kiri)
      viewport.scrollBy({
        left: cardWidth,
        behavior: "smooth",
      });
    }, 3800);

    return () => window.clearInterval(interval);
  }, [projects.length, isPaused, isHovered, isFocused, selectedProject]);

  const projectDetailsLabel =
    t.projectDetails || (language === "id" ? "Lihat Detail" : "View Details");

  return (
    <section id="projects" className="section section-soft section-anchor">
      <div className="page-container">
        <Reveal>
          <SectionHeading title={t.projectsTitle} intro={t.projectsIntro} />
        </Reveal>

        <div
          className="projects-carousel-shell"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {/* Carousel controls */}
          <div className="projects-carousel-toolbar">
            <button
              type="button"
              className="projects-control"
              onClick={() => scrollProjects(-1)}
              disabled={projects.length <= 1}
              aria-label="Previous projects"
              title="Previous projects"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              className="projects-control"
              onClick={() => scrollProjects(1)}
              disabled={projects.length <= 1}
              aria-label="Next projects"
              title="Next projects"
            >
              <ChevronRight size={19} />
            </button>

            <button
              type="button"
              className="projects-control projects-play-control"
              onClick={() => setIsPaused((previous) => !previous)}
              aria-label={isPaused ? "Play auto scroll" : "Pause auto scroll"}
              aria-pressed={isPaused}
              title={isPaused ? "Play auto scroll" : "Pause auto scroll"}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>

          {/* Horizontal carousel */}
          <div
            className="projects-viewport"
            ref={viewportRef}
            aria-label="Project portfolio"
          >
            <div className="projects-track">
              {carouselProjects.map((project, index) => (
                <article
                  className="project-preview-card"
                  key={`${project.id ?? "project"}-${index}`}
                >
                  {/* Project image */}
                  <div className="projects-preview-image-wrap">
                    <ImageWithFallback
                      src={`${import.meta.env.BASE_URL}images/${project.imageName}`}
                      alt={`${getLocalized(project.title, language)} project preview`}
                      className="projects-preview-image"
                    />
                  </div>

                  {/* Project information */}
                  <div className="projects-preview-content">
                    <h3 className="projects-preview-title">
                      {getLocalized(project.title, language)}
                    </h3>

                    <p className="projects-preview-description">
                      {getLocalized(project.description, language)}
                    </p>

                    <button
                      type="button"
                      className="projects-detail-button"
                      onClick={() => openProject(project)}
                    >
                      {projectDetailsLabel}
                      {/* <ArrowUpRight size={16} /> */}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Scroll hint */}
          {projects.length > 1 && (
            <div className="projects-scroll-hint">
              <span />
              <p>
                {language === "id"
                  ? "Geser untuk melihat proyek lainnya"
                  : "Scroll to explore more projects"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            {/* Modal header */}
            <div className="project-modal-header">
              <span className="project-modal-eyebrow">
                {language === "id" ? "DETAIL PROYEK" : "PROJECT DETAILS"}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                className="projects-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Large project image */}
            <div className="project-modal-image-wrap">
              <ImageWithFallback
                src={`${import.meta.env.BASE_URL}images/${selectedProject.imageName}`}
                alt={`${getLocalized(selectedProject.title, language)} preview`}
                className="project-modal-image"
              />
            </div>

            {/* Modal content */}
            <div className="project-modal-body">
              <h2 id="project-modal-title" className="project-modal-title">
                {getLocalized(selectedProject.title, language)}
              </h2>

              <div className="project-modal-description">
                {getLocalized(selectedProject.description, language)}
              </div>

              {/* Technologies */}
              <div className="project-modal-section">
                <h3>
                  {language === "id"
                    ? "Teknologi yang Digunakan"
                    : "Technologies Used"}
                </h3>

                <div className="project-tech-list">
                  {(selectedProject.techStack || []).map((tech) => (
                    <span className="project-tech" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project links */}
              <div className="project-modal-section">
                <h3>{language === "id" ? "Tautan Proyek" : "Project Links"}</h3>

                <div className="project-modal-actions">
                  <ProjectAction
                    href={getProjectLinks(selectedProject).repository}
                    icon={<GitBranch size={17} />}
                  >
                    Repository
                  </ProjectAction>

                  <ProjectAction
                    href={getProjectLinks(selectedProject).demo}
                    icon={<ExternalLink size={17} />}
                  >
                    Live Demo
                  </ProjectAction>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
