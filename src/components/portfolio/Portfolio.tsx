import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { startSmoothScroll } from "../../lib/scroll";
import { PortfolioProvider } from "./PortfolioContext";
import { Sky } from "./Sky";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { People } from "./People";
import { Timeline } from "./Timeline";
import { Skills } from "./Skills";
import CodingStats from "./CodingStats";
import { Projects } from "./Projects";
import { Testimonials } from "./Testimonials";
import { Resume } from "./Resume";
import { Contact } from "./Contact";

export function Portfolio() {
  useEffect(startSmoothScroll, []);
  return (
    <PortfolioProvider>
      <MotionConfig reducedMotion="user">
        <Sky />
        <Navbar />
        <main id="main" className="relative text-foreground">
          <Hero />
          <About />
          <People />
          <Timeline />
          <Skills />
          <CodingStats />
          <Projects />
          <Testimonials />
          <Resume />
          <Contact />
        </main>
      </MotionConfig>
    </PortfolioProvider>
  );
}
