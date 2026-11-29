
import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  JetBrains_Mono,
} from "next/font/google";
import GlobalTheme from "@/components/GlobalTheme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Faqih Fiddin",
  description:
    "Personal portfolio showcasing my projects, skills, and experience in web development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="en"
  className={`${geistSans.variable} ${geistMono.variable} ${jetbrainsMono.variable}`}
>
      <body>
        <GlobalTheme>{children}</GlobalTheme>
      </body>
    </html>
  );
}
