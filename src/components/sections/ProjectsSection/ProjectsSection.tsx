"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import styles from "./ProjectsSection.module.css";

type ProjectItem = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  role: string;
  year: string;
  status: string;
  liveUrl?: string;
  githubUrl?: string;
};

const projectItems: ProjectItem[] = [
  {
    number: "01",
    title: "Garbage Classification",
    category: "AI / COMPUTER VISION",
    description:
      "An image classification system that identifies waste categories using a deep learning model. The project combines model training, image preprocessing, evaluation, and a Streamlit interface.",
    image: "/images/projects/garbage-classification.png",
    technologies: [
      "Python",
      "PyTorch",
      "MobileNetV2",
      "Streamlit",
    ],
    role: "AI Developer",
    year: "2025",
    status: "Completed",
    liveUrl:
      "https://garbage-classification-pytorch-j8qlhedcwn8wyvzuvzwhrv.streamlit.app/",
  },
  {
    number: "02",
    title: "Kitchen Reborn Katalog",
    category: "WEB DEVELOPMENT / PERSONAL PROJECT",
    description:
      "A product catalog website designed to present Kitchen Reborn products in a clear and accessible format.",
    image: "/images/projects/kitchen-reborn-katalog.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    role: "Web Developer",
    year: "2026",
    status: "Completed",
    liveUrl: "https://kitchenreborn.id/",
  },
  {
    number: "03",
    title: "Sakura Memories",
    category: "WEB DEVELOPMENT / PERSONAL PROJECT",
    description:
      "A Toram Online community website featuring character builds and interactive tools to help players explore and share game information. NOTE: Use default admin account to login\nUsername: admin\nPassword: admin123",
    image: "/images/projects/sakura-memories.png",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "API",
      "PostgreSQL",
    ],
    role: "Web Developer",
    year: "2026",
    status: "In Progress",
    liveUrl: "https://sakura-memories.vercel.app/",
  },
];

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(0);
  const activeProjectData = projectItems[activeProject];

  const [isProjectHovered, setIsProjectHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isProjectHovered || projectItems.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveProject(
        (current) => (current + 1) % projectItems.length,
      );
    }, 3200);

    return () => window.clearInterval(interval);
  }, [isProjectHovered]);

  return (
    <motion.section
      id="projects"
      className={styles.projectsIntro}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 36 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className={styles.sectionLabel}>
        <span>01 / PROJECTS.</span>
      </div>

      <div className={styles.projectGallery}>
        <motion.div
          className={styles.projectFeature}
          initial={
            shouldReduceMotion
              ? false
              : { x: 60 }
          }
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProjectData.number}
              className={styles.projectDetailPanel}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <span
                className={styles.projectDetailNumber}
                aria-hidden="true"
              >
                {activeProjectData.number}
              </span>

              <div className={styles.projectDetailContent}>
                <div className={styles.projectDetailEyebrow}>
                  <span>{activeProjectData.category}</span>
                </div>

                <h2 className={styles.projectDetailTitle}>
                  {activeProjectData.title}
                </h2>

                <p className={styles.projectDetailDescription}>
                  {activeProjectData.description}
                </p>

                <div className={styles.projectDetailStack}>
                  <span className={styles.projectDetailLabel}>
                    TECHNOLOGIES
                  </span>

                  <div className={styles.projectTechList}>
                    {activeProjectData.technologies.map(
                      (technology) => (
                        <span
                          className={styles.projectTechTag}
                          key={technology}
                        >
                          {technology}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className={styles.projectDetailMeta}>
                  <div>
                    <span className={styles.projectDetailLabel}>
                      ROLE
                    </span>
                    <span className={styles.projectDetailValue}>
                      {activeProjectData.role}
                    </span>
                  </div>

                  <div>
                    <span className={styles.projectDetailLabel}>
                      YEAR
                    </span>
                    <span className={styles.projectDetailValue}>
                      {activeProjectData.year}
                    </span>
                  </div>

                  <div>
                    <span className={styles.projectDetailLabel}>
                      STATUS
                    </span>
                    <span className={styles.projectDetailValue}>
                      {activeProjectData.status}
                    </span>
                  </div>
                </div>

                <div className={styles.projectDetailActions}>
                  {activeProjectData.liveUrl && (
                    <a
                      className={styles.projectDetailPrimaryLink}
                      href={activeProjectData.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo{" "}
                      <span aria-hidden="true"></span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className={styles.projectShowcase}>
          <div className={styles.projectShowcaseHeading}>
            <span>THINGS I HAVE BUILT</span>
            <span>SELECT OR USE ARROWS</span>
          </div>

          <div
            className={styles.projectFan}
            onMouseEnter={() => setIsProjectHovered(true)}
            onMouseLeave={() => setIsProjectHovered(false)}
            aria-label="Project showcase carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();

                setActiveProject(
                  (current) =>
                    (current + 1) % projectItems.length,
                );
              }

              if (event.key === "ArrowLeft") {
                event.preventDefault();

                setActiveProject(
                  (current) =>
                    (current - 1 + projectItems.length) %
                    projectItems.length,
                );
              }
            }}
          >
            {projectItems.map((project, index) => {
              const position =
                (index - activeProject + projectItems.length) %
                projectItems.length;

              const positionClass =
                position === 0
                  ? styles["projectCard--center"]
                  : position === 1
                    ? styles["projectCard--right"]
                    : styles["projectCard--left"];

              return (
                <article
                  key={project.number}
                  className={`${styles.projectCard} ${positionClass}`}
                  tabIndex={0}
                  aria-label={`${project.title}, ${
                    position === 0
                      ? "current project"
                      : "select project"
                  }`}
                  onClick={() => setActiveProject(index)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      setActiveProject(index);
                    }
                  }}
                >
                  <div
                    className={styles.projectCardImage}
                    style={{
                      backgroundImage: `url("${project.image}")`,
                    }}
                    role="img"
                    aria-label={`${project.title} preview`}
                  />

                  <div className={styles.projectCardContent}>
                    <div className={styles.projectCardMeta}>
                      <span>{project.category}</span>
                      <span>{project.number}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <span
                      className={styles.projectCardArrow}
                      aria-hidden="true"
                    ></span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.projectCarouselControls}>
            <span className={styles.projectControlLabel}>
              PROJECT{" "}
              {String(activeProject + 1).padStart(2, "0")} /{" "}
              {String(projectItems.length).padStart(2, "0")}
            </span>

            <div className={styles.projectControlActions}>
              <button
                type="button"
                className={styles.projectNavButton}
                aria-label="Previous project"
                onClick={() =>
                  setActiveProject(
                    (current) =>
                      (current - 1 + projectItems.length) %
                      projectItems.length,
                  )
                }
              >
                ←
              </button>

              <button
                type="button"
                className={styles.projectNavButton}
                aria-label="Next project"
                onClick={() =>
                  setActiveProject(
                    (current) =>
                      (current + 1) % projectItems.length,
                  )
                }
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
