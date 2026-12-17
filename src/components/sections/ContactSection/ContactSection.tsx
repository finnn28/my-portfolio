"use client";

import styles from "./ContactSection.module.css";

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

export default function ContactSection() {
  return (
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
          href="https://wa.me/6282210904138"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.contactButton} ${styles.whatsappButton}`}
        >
          <span>WHATSAPP</span>
        </a>

        <a
          href="mailto:your.email@example.com"
          className={`${styles.contactButton} ${styles.emailButton}`}
        >
          <span>EMAIL</span>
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
  );
}