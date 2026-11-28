'use client';

import { motion } from 'framer-motion';

const experience = [
  {
    dates: 'May 2026 — Present',
    role: 'Full Stack Automation Developer',
    company: 'Testfyra',
    location: 'Pune, India',
    highlights: [
      'Built AI-orchestrated CI/CD workflows integrating GitHub Actions, Jenkins, and Argo CD.',
      'Shipped network analysis and Ollama-powered pull-request and pipeline support, backed by PostgreSQL.',
    ],
  },
  {
    dates: 'July 2024 — May 2026',
    role: 'Engineer',
    company: 'Matter Motor Works',
    location: 'Pune, India',
    highlights: [
      'Built Next.js and Tailwind CSS modules for Website 2.0 and delivered 10+ full-stack features.',
      'Improved Core Web Vitals and reduced First Contentful Paint by 45%.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section section-pad">
      <div className="page-width">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="eyebrow">02 / Experience</span>
            <h2 className="section-heading">
              From shipping features
              <br />
              to building systems.
            </h2>
          </div>
          <p className="section-intro-copy">
            Building full-stack products, automating delivery, and improving the systems behind
            reliable software.
          </p>
        </motion.div>

        {experience.map((item, index) => (
          <motion.article
            className="experience-entry"
            key={item.company}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <span className="experience-dates">{item.dates}</span>
            <div>
              <h3 className="experience-role">{item.company}</h3>
              <p className="experience-company">{item.role}</p>
              <p className="experience-company">{item.location}</p>
            </div>
            <ul className="experience-highlights">
              {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
