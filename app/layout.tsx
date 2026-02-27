import type { Metadata } from "next";
import { IBM_Plex_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

const headingFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading"
});

export const metadata: Metadata = {
  title: "Jatin Gupta | Data Analytics Portfolio",
  description: "Portfolio of Jatin Gupta, focused on data analysis, SQL, business intelligence dashboards, and practical insights.",
  openGraph: {
    title: "Jatin Gupta | Data Analytics Portfolio",
    description: "Data analytics portfolio featuring SQL reporting, BI dashboards, and machine learning projects.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable} bg-bg text-text antialiased`}>{children}</body>
    </html>
  );
}
