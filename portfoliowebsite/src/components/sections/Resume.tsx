'use client';

import { motion } from 'framer-motion';

const skillGroups = [
  { label: '01 / Build', skills: 'TypeScript · Next.js · React · Node.js · Fastify' },
  { label: '02 / Data & AI', skills: 'PostgreSQL · Prisma · Ollama · REST APIs' },
  { label: '03 / Delivery', skills: 'Docker · GitHub Actions · Jenkins · Argo CD · Linux' },
];

export default function Resume() {
  const resumePdfUrl = process.env.NEXT_PUBLIC_RESUME_PDF_URL || '/your_resume.pdf';

  return (
    <>
      <section className="toolkit-section section-pad" aria-labelledby="toolkit-title">
        <div className="page-width toolkit-grid">
          <div className="toolkit-intro">
            <span className="eyebrow">03 / Technical toolkit</span>
            <h2 className="toolkit-heading" id="toolkit-title">
              The right tools.
              <br />
              The whole stack.
            </h2>
            <span className="stat-label">From first interaction to the last deployment.</span>
          </div>
          {skillGroups.map((group) => (
            <div className="toolkit-group" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.skills}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="page-width">
          <motion.div
            className="section-intro-row about-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span className="eyebrow">04 / A little context</span>
              <h2 className="section-heading">
                Curiosity, backed
                <br />
                <span className="serif-accent">by engineering.</span>
              </h2>
            </div>
            <p className="section-intro-copy about-copy">
              Software engineer with 2.5+ years of experience building scalable full-stack
              applications, backend services, and AI-powered developer infrastructure. Focused on
              reliable systems, engineering automation, and performance.
            </p>
          </motion.div>

          <div className="about-detail-grid">
            <div className="about-details">
              <h3>Education</h3>
              <p><strong>Bachelor of Engineering in Information Technology</strong></p>
              <p>Dr. D. Y. Patil Institute of Technology · Pimpri, Pune</p>
              <p>February 2021 — February 2024</p>
            </div>
            <div className="about-details">
              <h3>Training / Workshop</h3>
              <p><strong>CloudIops Azure training</strong></p>
              <p>Azure Identity, Security &amp; Operations · October 2025</p>
              <p>Instructor-led workshop aligned with SC-900 and AZ-104 fundamentals.</p>
            </div>
          </div>
          <a className="resume-link" href={resumePdfUrl} target="_blank" rel="noopener noreferrer">
            View my resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
