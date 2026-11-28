'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  const resumePdfUrl = process.env.NEXT_PUBLIC_RESUME_PDF_URL || '/your_resume.pdf';

  return (
    <>
      <section id="hero" className="hero-section">
        <div className="page-width">
          <div className="hero-topline">
            <span>Portfolio / {new Date().getFullYear()}</span>
            <span>Pune, India · Software Engineer</span>
          </div>

          <div className="hero-grid">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="hero-title"
              >
                Engineering the
                <span className="serif-accent">exceptional.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.15 }}
              >
                <p className="hero-summary">
                  Scalable full-stack applications, backend services, and AI-powered developer infrastructure.
                </p>
                <p className="hero-note">
                  I&apos;m Ruturaj — focused on reliable systems, engineering automation, and
                  performance from interface to infrastructure.
                </p>
                <div className="hero-actions">
                  <a className="button-lime" href="#projects">
                    Explore projects <span aria-hidden="true">↗</span>
                  </a>
                  <a className="text-link" href={resumePdfUrl} target="_blank" rel="noopener noreferrer">
                    Resume <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </motion.div>
            </div>

            <motion.aside
              className="hero-profile"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
            >
              <div className="profile-intro">
                <div className="profile-photo">
                  <Image src="/profile.jpeg" alt="Ruturaj Ghumkar" fill sizes="54px" priority />
                </div>
                <div className="profile-greeting">
                  Hey, I&apos;m
                  <span className="profile-name">Ruturaj.</span>
                </div>
              </div>
              <div className="focus-card">
                <span className="eyebrow">• Current focus</span>
                <h2>Developer infrastructure.</h2>
                <p>Orchestrating CI/CD, network insights, and AI-assisted engineering workflows.</p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <div className="stats-strip" aria-label="Portfolio highlights">
        <div className="page-width stats-grid">
          <div><span className="stat-value">2.5+</span><span className="stat-label">Years of experience</span></div>
          <div><span className="stat-value">10+</span><span className="stat-label">Full-stack features built</span></div>
          <div><span className="stat-value">45%</span><span className="stat-label">FCP reduction at Matter</span></div>
          <div><span className="stat-value">60 FPS</span><span className="stat-label">Configurator performance</span></div>
        </div>
      </div>
    </>
  );
}
