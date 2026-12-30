import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "./site.css";
import "./portfolio.css";
import "./blueprints.css";
import "./contact.css";
import "./services.css";
import Cursor from "@/components/Cursor";
import Intro from "@/components/Intro";
import MotionRoot from "@/components/MotionRoot";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKILLDIA — We make brands impossible to ignore.",
  description:
    "SKILLDIA is a Jaipur based marketing agency. Strategy, performance marketing, content and creative that make brands impossible to ignore.",
};

// Runs before first paint. Hides the intro on repeat visits in the same
// browsing session and for users who prefer reduced motion, so the homepage
// never flashes the crimson overlay.
const introGate = `(function(){try{var d=document.documentElement;var seen=sessionStorage.getItem("skilldia:intro")==="1";var calm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(seen||calm){d.classList.add("intro-skip");}}catch(e){}})();`;

// Runs before first paint. Marks motion as available so the hero can start
// hidden (no flash on repeat visits), with a timer that reveals it even if
// the app script never runs.
const motionGate = `(function(){try{var d=document.documentElement;if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){d.classList.add("has-motion");window.setTimeout(function(){d.classList.add("hero-in");},3600);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>
        {children}
        <Intro />
        <MotionRoot />
        <Cursor />
      </body>
    </html>
  );
}
