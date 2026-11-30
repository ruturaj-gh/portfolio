'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    category: '2023–2024 · Interactive experience',
    title: 'Matter Aera Configurator',
    repository: 'https://github.com/ruturaj-gh/visualizerbackup',
    image: '/projects/matter-aera-configurator.png',
    alt: 'Electric motorcycle displayed inside a product configurator',
    description:
      'A 3D motorcycle configurator with real-time customization and smooth 60 FPS performance.',
    tags: ['Three.js', 'Next.js', 'GSAP'],
  },
  {
    number: '02',
    category: 'Storage monitoring',
    title: 'Change Detective',
    repository: 'https://github.com/ruturaj-gh/Change-Detective',
    image: '/projects/change-detective-dashboard.png',
    alt: 'Change Detective storage-monitoring dashboard',
    description:
      'Cross-platform storage monitoring with scan history, findings, and secure device sync.',
    tags: ['TypeScript', 'Next.js', 'Fastify', 'PostgreSQL'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section section-pad">
      <div className="page-width">
        <motion.div
          className="section-intro-row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="eyebrow">01 / Selected work</span>
            <h2 className="section-heading">
              Real problems.
              <br />
              <span className="serif-accent">Working solutions.</span>
            </h2>
          </div>
          <p className="section-intro-copy">
            A selection of products I&apos;ve worked on — from immersive experiences to practical
            tools for everyday infrastructure.
          </p>
        </motion.div>

        {projects.map((project, index) => (
          <motion.a
            className={`project-card${index === 1 ? ' project-card-secondary' : ''}`}
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            key={project.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <div className="project-image-frame">
              <Image
                className="project-image"
                src={project.image}
                alt={project.alt}
                fill
                sizes={index === 0 ? '(max-width: 760px) 100vw, 1120px' : '(max-width: 760px) 100vw, 65vw'}
              />
            </div>
            <div className="project-meta">
              <div>
                <span className="eyebrow">{project.number} / {project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags" aria-label={`${project.title} areas`}>
                  {project.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
