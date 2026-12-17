
"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

// Sementara gunakan CSS lama agar tampilan tetap konsisten.
// CSS akan dipisahkan ke HeroSection.module.css pada tahap berikutnya.
import styles from "./HeroSection.module.css";

const roles = [
  "Front-End Developer",
  "Back-End Developer",
  "IT Support",
  "Administrative & Office Tools",
  "Data Analyst",
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  // Animasi pergantian role
  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  // Progress scroll untuk efek parallax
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
    <section
        id="hero-section"
        ref={heroRef}
        className={styles.hero}
        >
      <header
        className={`${styles.header} floating-header-source`}
        >
        <a
          href="#home"
          className={styles.logo}
          aria-label="Kembali ke halaman utama"
        />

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

          <span>OPEN TO OPPORTUNITIES</span>
        </div>
      </div>
    </section>
  );
}
