
"use client";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import styles from "./page.module.css";

const roles = [
  "Front-End Developer",
  "Back-End Developer",
  "IT Support",
  "Administrative & Office Tools",
  "Data Analyst",
];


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
    technologies: ["Python", "PyTorch", "MobileNetV2", "Streamlit"],
    role: "AI Developer",
    year: "2025",
    status: "Completed",
    liveUrl:"https://garbage-classification-pytorch-j8qlhedcwn8wyvzuvzwhrv.streamlit.app/",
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
    liveUrl: "https://kitchen-reborn-website.netlify.app/",
  },
  {
    number: "03",
    title: "Sakura Memories",
    category: "WEB DEVELOPMENT / PERSONAL PROJECT",
    description:
      "A Toram Online community website featuring character builds and interactive tools to help players explore and share game information. NOTE: Use default admin account to login\nUsername: admin\nPassword: admin123",
    image: "/images/projects/sakura-memories.png",
    technologies: ["HTML", "CSS", "JavaScript", "API", "PostgreSQL"],
    role: "Web Developer",
    year: "2026",
    status: "In Progress",
    liveUrl: "https://sakura-memories.vercel.app/",
  },
];


const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/faqih-fiddin-19203b257/",
  },
  {
    name: "GitHub",
    url: "https://github.com/finnn28",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/01deen_?bqrl=YzNsbmoxenQ5cXhi",
  },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.75A1.75 1.75 0 1 1 6.5 4.25a1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.4c0-1.05-.02-2.4-1.47-2.4-1.47 0-1.7 1.15-1.7 2.32V18h-3V9h2.88v1.23h.04c.4-.7 1.38-1.45 2.84-1.45C18.63 8.78 19 10.7 19 13.2V18Z"
        />
      </svg>
    );
  }

  if (name === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.44-2.21 1.16-2.99-.12-.29-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.66.12 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}


export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const activeProjectData = projectItems[activeProject];
  const [isProjectHovered, setIsProjectHovered] = useState(false);
  
useEffect(() => {
  if (isProjectHovered || projectItems.length < 2) {
    return;
  }
  
  const interval = window.setInterval(() => {
    setActiveProject((current) => (current + 1) % projectItems.length);
  }, 3200);

  return () => window.clearInterval(interval);
}, [isProjectHovered]);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById("contact");

    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(contactSection);

    return () => observer.disconnect();
  }, []);

useEffect(() => {
  if (shouldReduceMotion) return;

  const interval = window.setInterval(() => {
    setRoleIndex((current) => (current + 1) % roles.length);
  }, 2500);

  return () => window.clearInterval(interval);
}, [shouldReduceMotion]);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // Pergerakan bingkai gambar
  const imageOneY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -35],
  );

  const imageTwoY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -55],
  );

  const imageThreeY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -25],
  );

  // Pergerakan gambar di dalam bingkai
  const imageOneInnerY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -65],
  );

  const imageTwoInnerY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -90],
  );

  const imageThreeInnerY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -45],
  );

  return (
    <main>
      <section ref={heroRef} className={styles.hero}>
        <header className={styles.header}>

            <a
              href="#home"
              className={styles.logo}
              aria-label="Kembali ke halaman utama"
            >
            </a>

            <nav
              className={styles.navigation}
              aria-label="Navigasi utama"
            >
              <a href="#home">HOME</a>
              <a href="#projects">WORK</a>
              <a href="#about">ABOUT</a>
              <a href="#contact">CONTACT</a>
            </nav>

            <div className={styles.availability}>
              <span className={styles.statusDot} />
              <span>OPEN TO OPPORTUNITIES</span>
            </div>
        </header>
        <div className={styles.heroStage}>
          <div id="home" className={styles.heroContent}>
            <motion.div
              className={styles.intro}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
            >

              <h1 className={styles.headline}>
                MAKING
                <br />
                IDEAS
                <br />
                <span>INTO REALITY.</span>
              </h1>

              <p className={styles.description}>
                Hi, I&apos;m Faqih — an IT graduate exploring the
                intersection of technology, design, and meaningful
                digital experiences.
              </p>
              <div
                className={styles.roleBar}
                aria-label="Areas of interest"
              >
                <span
                  className={styles.roleSearchIcon}
                  aria-hidden="true"
                />

                <div
                  className={styles.roleViewport}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={roles[roleIndex]}
                      className={styles.roleText}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { x: 28, opacity: 0 }
                      }
                      animate={{ x: 0, opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { x: -28, opacity: 0 }
                      }
                      transition={{
                        duration: 0.35,
                        ease: "easeInOut",
                      }}
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
              <a
                href="#projects"
                className={styles.discoverLink}
              >
                <span>DISCOVER MY WORK</span>
                <span
                  className={styles.arrow}
                  aria-hidden="true"
                >
                  
                </span>
              </a>
            </motion.div>

            <div
              className={styles.visuals}
              aria-label="Visual portfolio"
            >
              {/* Gambar pertama */}
              <motion.div
                className={`${styles.imageFrame} ${styles.imageOne}`}
                style={{ y: imageOneY }}
              >
                <div className={styles.imageViewport}>
                  <motion.div
                    className={styles.image}
                    style={{
                      y: imageOneInnerY,
                      scale: 1.2,
                    }}
                    role="img"
                    aria-label="Foto profil"
                  />
                </div>

                <span className={styles.imageCaption}>
                  01 / ME
                </span>
              </motion.div>

              {/* Gambar kedua - posisi tengah lebih rendah */}
              <motion.div
                className={`${styles.imageFrame} ${styles.imageTwo}`}
                style={{ y: imageTwoY }}
              >
                <div className={styles.imageViewport}>
                  <motion.div
                    className={styles.image}
                    style={{
                      y: imageTwoInnerY,
                      scale: 1.2,
                    }}
                    role="img"
                    aria-label="Gambar visual kedua"
                  />
                </div>

                <span className={styles.imageCaption}>
                  02 / EXPLORATION
                </span>
              </motion.div>

              {/* Gambar ketiga */}
              <motion.div
                className={`${styles.imageFrame} ${styles.imageThree}`}
                style={{ y: imageThreeY }}
              >
                <div className={styles.imageViewport}>
                  <motion.div
                    className={styles.image}
                    style={{
                      y: imageThreeInnerY,
                      scale: 1.2,
                    }}
                    role="img"
                    aria-label="Gambar visual ketiga"
                  />
                </div>

                <span className={styles.imageCaption}>
                  03 / GRADUATION
                </span>
              </motion.div>

            </div>
          </div>

          <div className={styles.heroFooter}>
            <span>BASED IN INDONESIA</span>

            <a
              href="#projects"
              className={styles.scrollIndicator}
            >
              <span>SCROLL TO EXPLORE</span>
              <span className={styles.scrollLine} />
            </a>

            <span>DESIGN MEETS TECHNOLOGY</span>
          </div>
        </div>
      </section>

          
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
        <span>SELECTED WORKS</span>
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
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    <span className={styles.projectDetailNumber} aria-hidden="true">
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
          {activeProjectData.technologies.map((technology) => (
            <span className={styles.projectTechTag} key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.projectDetailMeta}>
        <div>
          <span className={styles.projectDetailLabel}>ROLE</span>
          <span className={styles.projectDetailValue}>
            {activeProjectData.role}
          </span>
        </div>

        <div>
          <span className={styles.projectDetailLabel}>YEAR</span>
          <span className={styles.projectDetailValue}>
            {activeProjectData.year}
          </span>
        </div>

        <div>
          <span className={styles.projectDetailLabel}>STATUS</span>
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
      Live Demo <span aria-hidden="true"></span>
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
      setActiveProject((current) => (current + 1) % projectItems.length);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveProject((current) => (current - 1 + projectItems.length) % projectItems.length);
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
          position === 0 ? "current project" : "select project"
        }`}
        onClick={() => setActiveProject(index)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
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
          >
            
          </span>
        </div>
      </article>
    );
  })}
</div>


      <div className={styles.projectCarouselControls}>
        <span className={styles.projectControlLabel}>
          PROJECT {String(activeProject + 1).padStart(2, "0")} / {String(projectItems.length).padStart(2, "0")}
        </span>
        <div className={styles.projectControlActions}>
          <button
            type="button"
            className={styles.projectNavButton}
            aria-label="Previous project"
            onClick={() => setActiveProject((current) => (current - 1 + projectItems.length) % projectItems.length)}
          >
            ←
          </button>
          <button
            type="button"
            className={styles.projectNavButton}
            aria-label="Next project"
            onClick={() => setActiveProject((current) => (current + 1) % projectItems.length)}
          >
            →
          </button>
        </div>
      </div>

    </div>
  </div>
</motion.section>


      
<motion.section
  id="about"
  className={styles.aboutSection}
  initial={
    shouldReduceMotion ? false : { opacity: 0, y: 32 }
  }
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1],
  }}
>
  <div className={styles.sectionLabel}>
    <span>02 / ABOUT ME.</span>
    <span>THE PERSON BEHIND THE WORK</span>
  </div>

  <div className={styles.aboutLayout}>
    <div className={styles.aboutMain}>
      <h2 className={styles.aboutTitle}>
        CURIOUS BY
        <br />
        NATURE. <span>BUILDER</span>
        <br />
        BY CHOICE.
      </h2>

      <p className={styles.aboutDescription}>
        My name is Faqih Fiddin.
        I&apos;m an IT graduate with an interest in building
        digital experiences that bring together technology,
        functionality, and thoughtful design.
      </p>

      <p className={styles.aboutDescription}>
        From developing web applications to exploring AI
        and computer vision, I enjoy learning how things
        work, solving problems, and turning ideas into
        practical solutions.
      </p>

      <a
        href="#contact"
        className={styles.aboutContactLink}
      >
        LET&apos;S CONNECT
        <span aria-hidden="true"></span>
      </a>
    </div>

    <div className={styles.aboutAside}>
      <div className={styles.aboutProfileCard}>
        <span className={styles.aboutCardLabel}>
          BACKGROUND
        </span>

        <h3>Information Technology</h3>

        <p style={{ color: 'white' }}>
I hold a Bachelor&apos;s degree in Informatics Engineering from Universitas Mikroskil, graduating Cum Laude with a 3.51 GPA.
        </p>
        <p style={{ color: 'white' }}>
          My academic journey built a strong technical foundation in programming, problem-solving, and structured web development.
        </p>
      </div>

      <div className={styles.aboutProfileCard}>
        <span className={styles.aboutCardLabel}>
          WHAT I ENJOY
        </span>

        <h3>Building & Exploring</h3>

        <p style={{ color: 'white' }}>
          Developing projects, experimenting with
          technologies, and continuously expanding my skills.
        </p>
      </div>

      <div className={styles.aboutProfileCard}>
        <span className={styles.aboutCardLabel}>
          CURRENT FOCUS
        </span>

        <h3>Technology in Practice</h3>

        <p style={{ color: 'white' }}>
          Creating useful applications while improving
          my development workflow and technical knowledge.
        </p>
      </div>

<div className={styles.aboutProfileCard}>
  <span className={styles.aboutCardNumber}></span>
  <span className={styles.aboutCardLabel}>CERTIFICATES</span>
  <h3>Certifications & Achievements</h3>

  <div className={styles.certificateList}>
    <div className={styles.certificateItem}>
      <p>Dicoding Indonesia | Belajar Dasar Data Science</p>
      <a
        href="https://www.dicoding.com/certificates/N9ZO2R61RPG5"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certificateButton}
      >
        View Certificate
        <span aria-hidden="true"></span>
      </a>
    </div>

    <div className={styles.certificateItem}>
      <p>Dicoding Indonesia | Belajar Dasar AI</p>
      <a
        href="https://www.dicoding.com/certificates/4EXG3JN9DZRL"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.certificateButton}
      >
        View Certificate
        <span aria-hidden="true"></span>
      </a>
    </div>
  </div>
</div>

    </div>
  </div>
</motion.section>

      
<footer id="contact" className={styles.contactSection}>
  
  <div className={styles.contactHeader}>
    <span className={styles.sectionEyebrow}>
      03 / CONTACT
    </span>
    <span className={styles.contactCaption}>
      HAVE A PROJECT IN MIND?
    </span>
  </div>

  <div className={styles.contactDivider} />

  <h2>
    LET&apos;S MAKE
    <br />
    SOMETHING <span>MATTER.</span>
  </h2>

  <div className={styles.contactActions}>
    <a
      href="https://wa.me/628xxxxxxxxxx"
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.contactButton} ${styles.whatsappButton}`}
    >
      <span>WHATSAPP</span>
      <span className={styles.contactButtonArrow} aria-hidden="true">
      </span>
    </a>

    <a
      href="mailto:your.email@example.com"
      className={`${styles.contactButton} ${styles.emailButton}`}
    >
      <span>EMAIL</span>
      <span className={styles.contactButtonArrow} aria-hidden="true">
      </span>
    </a>
  </div>

  <div className={styles.contactSocials}>
    {socialLinks.map((social) => (
      <a
        key={social.name}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.socialIcon}
        aria-label={`Visit my ${social.name} profile`}
        title={social.name}
      >
        <SocialIcon name={social.name} />
      </a>
    ))}
  </div>

  <div className={styles.footerBottom}>
    <span>MADE BY FAQIH FIDDIN</span>
  </div>

</footer>

<AnimatePresence>
  {!isContactVisible && (
    <motion.aside
      className={styles.floatingSocials}
      aria-label="Social media links"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.25 }}
    >
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialIcon}
          aria-label={`Visit my ${social.name} profile`}
          title={social.name}
        >
          <SocialIcon name={social.name} />
        </a>
      ))}
    </motion.aside>
  )}
</AnimatePresence>

</main>

  );
}
