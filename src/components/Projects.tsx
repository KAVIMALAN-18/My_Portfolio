// src/components/Projects.tsx
// Editorial case-study project showcase where all 3 projects share a unified high-craft layout,
// spacious typography, system architecture flow, category filters, and detailed inspection modal.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  X,
  Sparkles,
  ChevronRight,
  Layers,
  ShieldCheck,
  Cpu,
  ArrowRight,
} from 'lucide-react';
import { projects, categories } from '../config/projects.js';

type Project = (typeof projects)[number];

const PROJECT_ACCENTS: Record<string, string> = {
  ucms: 'var(--accent-primary)',
  'hostel-mgmt': 'var(--accent-secondary)',
  'expense-tracker': 'var(--accent-tertiary)',
};

function ArchitectureFlow({ nodes, accent }: { nodes: { name: string; color: string }[]; accent: string }) {
  return (
    <div
      className="p-5 rounded-2xl mt-6"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="font-mono-label text-[11px] uppercase mb-3.5 flex items-center gap-2"
        style={{ color: 'var(--text-muted)' }}
      >
        <Cpu size={14} style={{ color: accent }} />
        <span>Architecture Pipeline</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {nodes.map((node, i) => (
          <React.Fragment key={node.name}>
            <span
              className="px-3 py-1.5 rounded-lg font-mono-label text-[11px] font-semibold flex items-center gap-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-main)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
              {node.name}
            </span>
            {i < nodes.length - 1 && (
              <span className="text-xs font-mono-label" style={{ color: accent }}>
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function CaseStudyCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const accent = PROJECT_ACCENTS[project.id] || 'var(--accent-primary)';
  const numLabel = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onClick={onOpen}
      data-cursor="project"
      className="studio-card spotlight-card rounded-3xl p-7 sm:p-10 lg:p-12 cursor-pointer group relative"
      style={{ '--x': `${coords.x}px`, '--y': `${coords.y}px` } as React.CSSProperties}
    >
      <div className="spotlight" />

      {/* Top accent strip */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
        style={{ backgroundColor: accent }}
      />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
        {/* Left: Overview & Architecture */}
        <div className="lg:col-span-7 space-y-5">
          {/* Index + Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono-label text-xs font-bold mr-1"
                style={{ color: accent }}
              >
                {numLabel} //
              </span>

              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-full font-mono-label text-[11px] font-semibold inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: badge.includes('Featured') ? accent : 'var(--text-body)',
                  }}
                >
                  {badge.includes('Featured') && <Sparkles size={11} />}
                  {badge}
                </span>
              ))}
            </div>

            <span className="font-mono-label text-[11px]" style={{ color: 'var(--text-faint)' }}>
              {project.category.toUpperCase()}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-2 pt-1">
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors"
              style={{ color: 'var(--text-main)' }}
            >
              {project.title}
            </h3>
            <p className="text-sm sm:text-base font-medium" style={{ color: accent }}>
              {project.subtitle}
            </p>
          </div>

          {/* Descriptions with comfortable line height */}
          <div className="space-y-3.5 pt-1">
            {project.description.map((desc, i) => (
              <p
                key={i}
                className="text-sm sm:text-[15px] leading-[1.8]"
                style={{ color: 'var(--text-body)' }}
              >
                {desc}
              </p>
            ))}
          </div>

          {project.architecture && (
            <ArchitectureFlow nodes={project.architecture} accent={accent} />
          )}
        </div>

        {/* Right: Capabilities, Stack & Action Links */}
        <div
          className="lg:col-span-5 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-7 h-full"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {project.features && (
            <div className="space-y-3.5">
              <div
                className="font-mono-label text-[11px] uppercase flex items-center gap-2"
                style={{ color: 'var(--text-muted)' }}
              >
                <ShieldCheck size={15} style={{ color: 'var(--accent-secondary)' }} />
                <span>Key Capabilities</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="p-3 rounded-xl text-xs leading-[1.6] flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-body)',
                    }}
                  >
                    <ChevronRight size={14} className="shrink-0 mt-0.5" style={{ color: accent }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="space-y-3">
            <div
              className="font-mono-label text-[11px] uppercase flex items-center gap-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <Layers size={14} style={{ color: accent }} />
              <span>Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg font-mono-label text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className="pt-4 flex flex-wrap sm:flex-nowrap gap-3"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-accent py-3 px-5 text-xs sm:text-sm flex-1"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="btn-surface py-3 px-5 text-xs sm:text-sm flex-1"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const accent = PROJECT_ACCENTS[project.id] || 'var(--accent-primary)';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[1000] p-4 sm:p-8 flex items-center justify-center bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.96, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 18 }}
        onClick={(e) => e.stopPropagation()}
        className="studio-card rounded-3xl p-7 sm:p-10 max-w-3xl w-full max-h-[88vh] overflow-y-auto relative space-y-7"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="flex flex-wrap gap-2 pr-12">
          {project.badges.map((b) => (
            <span
              key={b}
              className="px-3 py-1 rounded-full font-mono-label text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: accent,
              }}
            >
              {b}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text-main)' }}>
            {project.title}
          </h3>
          <p className="text-sm sm:text-base font-medium" style={{ color: accent }}>
            {project.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {project.description.map((desc, i) => (
            <p key={i} className="text-sm sm:text-base leading-[1.8]" style={{ color: 'var(--text-body)' }}>
              {desc}
            </p>
          ))}
        </div>

        {project.features && (
          <div className="space-y-3">
            <h4 className="font-mono-label text-xs uppercase flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
              <ShieldCheck size={15} style={{ color: 'var(--accent-secondary)' }} />
              <span>Full Capabilities</span>
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed flex items-start gap-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-body)',
                  }}
                >
                  <ChevronRight size={15} className="shrink-0 mt-0.5" style={{ color: accent }} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.architecture && <ArchitectureFlow nodes={project.architecture} accent={accent} />}

        <div className="space-y-3">
          <h4 className="font-mono-label text-xs uppercase flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <Layers size={15} style={{ color: accent }} />
            <span>Technologies Used</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-xl font-mono-label text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-4 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent py-3.5 px-6 text-sm flex-1"
          >
            <ExternalLink size={16} />
            <span>Open Live Demo</span>
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-surface py-3.5 px-6 text-sm flex-1"
            >
              <Github size={16} />
              <span>View on GitHub</span>
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter(
          (p) =>
            p.category === selectedCategory ||
            p.badges.includes(selectedCategory)
        );

  return (
    <section id="projects" className="section-container relative">
      {/* Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
        <div className="max-w-2xl">
          <div
            className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>03 / SELECTED WORKS</span>
            <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: 'var(--text-main)' }}
          >
            Featured <span className="accent-gradient-text">Case Studies</span>
          </h2>
          <p className="text-sm sm:text-base mt-4 leading-[1.75]" style={{ color: 'var(--text-muted)' }}>
            Production applications built with clean architecture, Spring Boot / Node backends, and applied ML explainability.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl w-fit"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                style={{ color: isSelected ? '#09090b' : 'var(--text-muted)' }}
              >
                {isSelected && (
                  <motion.div
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-xl -z-10"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Cards */}
      <div className="space-y-10 sm:space-y-12 mb-16">
        {filtered.map((project, idx) => (
          <CaseStudyCard
            key={project.id}
            project={project}
            index={idx}
            onOpen={() => setActiveProject(project)}
          />
        ))}
      </div>

      {/* GitHub More Projects Button */}
      <div className="text-center pt-4">
        <a
          href="https://github.com/KAVIMALAN-18"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-surface py-3.5 px-8 text-sm inline-flex items-center gap-2.5"
        >
          <Github size={17} style={{ color: 'var(--accent-primary)' }} />
          <span>More projects on GitHub</span>
          <ArrowRight size={15} />
        </a>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
