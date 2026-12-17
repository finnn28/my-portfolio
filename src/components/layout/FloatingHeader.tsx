
"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import styles from "./FloatingHeader.module.css";

const navigationItems = [
  { label: "Home", target: "home", icon: "home" },
  { label: "Work", target: "projects", icon: "briefcase" },
  { label: "About", target: "about", icon: "user" },
  { label: "Contact", target: "contact", icon: "send" },
] as const;

function NavigationIcon({ name }: { name: string }) {
  const commonProps = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "home":
      return (
        <svg {...commonProps}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      );

    case "briefcase":
      return (
        <svg {...commonProps}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
          <path d="M10 12v2h4v-2" />
        </svg>
      );

    case "user":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );

    case "send":
      return (
        <svg {...commonProps}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );
  }
}

function GridIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export default function FloatingHeader() {
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const scrollToSection = useCallback((target: string) => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setIsExpanded(false);
  }, []);

    useEffect(() => {
  const originalHeader = document.querySelector<HTMLElement>(
    ".floating-header-source",
  );

  const handleScroll = () => {
    const atTop = window.scrollY <= 1;

    setIsHeroVisible(atTop);

    originalHeader?.classList.toggle("is-hidden", !atTop);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);
    originalHeader?.classList.remove("is-hidden");
  };
}, []);

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout> | undefined;

    const handleScroll = () => {
      setIsScrolling(true);
      setIsExpanded(false);

      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
        setIsExpanded(true);
      }, 350);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, []);

 
  const isCompact = isScrolling || !isExpanded;

  return (
    <AnimatePresence>
      {!isHeroVisible && (
        <motion.nav
            className={styles.floatingHeader}
            aria-label="Main navigation"
            initial={{ opacity: 0, y: -24, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.92 }}
            transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
            }}
            >
          <motion.div
            className={styles.pill}
            layout
            transition={{
              layout: {
                type: "spring",
                stiffness: 400,
                damping: 32,
              },
            }}
          >
            <AnimatePresence initial={false} mode="wait">
              {isCompact ? (
                <motion.button
                  key="grid"
                  type="button"
                  className={styles.gridButton}
                  aria-label="Expand navigation"
                  aria-expanded={false}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => setIsExpanded(true)}
                  whileTap={{ scale: 0.92 }}
                >
                  <GridIcon />
                </motion.button>
              ) : (
                <motion.div
                  key="navigation"
                  className={styles.navigationItems}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  
                {navigationItems.map((item) => (
                <a
                    key={item.target}
                    href={`#${item.target}`}
                    className={styles.navigationLink}
                    aria-label={item.label}
                    title={item.label}
                    onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.target);
                    }}
                >
                    <NavigationIcon name={item.icon} />
                </a>
                ))}

                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );

}
