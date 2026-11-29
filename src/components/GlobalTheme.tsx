
"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type GlobalThemeProps = {
  children: ReactNode;
};

export default function GlobalTheme({ children }: GlobalThemeProps) {
  const { scrollYProgress } = useScroll();

  // Home: terang
  // Work dan About: gelap
  // Contact dan footer: kembali terang
  const positions = [0, 0.16, 0.32, 0.78, 0.9, 1];

  const background = useTransform(scrollYProgress, positions, [
    "#d0d0d0",
    "#77747c",
    "#171717",
    "#171717",
    "#85828a",
    "#e1dfe3",
  ]);

  const surface = useTransform(scrollYProgress, positions, [
    "#e1dfe3",
    "#68656d",
    "#1e1d21",
    "#1e1d21",
    "#aaa7af",
    "#f0eef2",
  ]);

  const foreground = useTransform(scrollYProgress, positions, [
    "#202026",
    "#ffffff",
    "#f1f0ec",
    "#f1f0ec",
    "#ffffff",
    "#202026",
  ]);

  const muted = useTransform(scrollYProgress, positions, [
    "#48454d",
    "#eeebf1",
    "#c2bec8",
    "#c2bec8",
    "#f0edf3",
    "#57535d",
  ]);

  const accent = useTransform(scrollYProgress, positions, [
    "#654b8d",
    "#e0caff",
    "#b79ddf",
    "#b79ddf",
    "#654b8d",
    "#654b8d",
  ]);

  const border = useTransform(scrollYProgress, positions, [
    "rgba(32,32,38,0.2)",
    "rgba(255,255,255,0.3)",
    "rgba(241,240,236,0.13)",
    "rgba(241,240,236,0.13)",
    "rgba(32,32,38,0.2)",
    "rgba(32,32,38,0.2)",
  ]);

  const themeStyle = {
    "--background": background,
    "--surface": surface,
    "--foreground": foreground,
    "--muted": muted,
    "--accent": accent,
    "--border": border,
  } as CSSProperties;

  return (
    <motion.div className="siteTheme" style={themeStyle}>
      {children}
    </motion.div>
  );
}
