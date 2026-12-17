"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./AboutSection.module.css";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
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

            <p style={{ color: "white" }}>
              I hold a Bachelor&apos;s degree in Informatics
              Engineering from Universitas Mikroskil, graduating
              Cum Laude with a 3.51 GPA.
            </p>

            <p style={{ color: "white" }}>
              My academic journey built a strong technical
              foundation in programming, problem-solving, and
              structured web development.
            </p>
          </div>

          <div className={styles.aboutProfileCard}>
            <span className={styles.aboutCardLabel}>
              WHAT I ENJOY
            </span>

            <h3>Building &amp; Exploring</h3>

            <p style={{ color: "white" }}>
              Developing projects, experimenting with
              technologies, and continuously expanding my skills.
            </p>
          </div>

          <div className={styles.aboutProfileCard}>
            <span className={styles.aboutCardLabel}>
              CURRENT FOCUS
            </span>

            <h3>Technology in Practice</h3>

            <p style={{ color: "white" }}>
              Creating useful applications while improving
              my development workflow and technical knowledge.
            </p>
          </div>

          <div className={styles.aboutProfileCard}>
            <span className={styles.aboutCardNumber}></span>
            <span className={styles.aboutCardLabel}>
              CERTIFICATES
            </span>

            <h3>Certifications &amp; Achievements</h3>

            <div className={styles.certificateList}>
              <div className={styles.certificateItem}>
                <p>
                  Dicoding Indonesia | Belajar Dasar Data Science
                </p>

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
                <p>
                  Dicoding Indonesia | Belajar Dasar AI
                </p>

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
  );
}