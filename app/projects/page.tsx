import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="16"
      height="16"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
import type { Project } from "@/lib/types";

export const metadata: Metadata = {
  title: "Projects - Curious Mind",
  description:
    "Explore my projects spanning science, technology, and software development. Open-source tools, research projects, and experiments.",
};

const projects: Project[] = [
  {
    id: "1",
    title: "Quantum Simulator",
    description:
      "An interactive web-based quantum circuit simulator that allows users to build and visualize quantum circuits. Supports common gates like Hadamard, CNOT, and Pauli operations with real-time state visualization.",
    technologies: ["TypeScript", "React", "WebGL", "Python"],
    url: "https://quantum-sim.curiousmind.blog",
    github: "https://github.com/curiousmind/quantum-simulator",
  },
  {
    id: "2",
    title: "AI Research Paper Summarizer",
    description:
      "A machine learning tool that generates concise summaries of scientific research papers. Uses natural language processing to extract key findings, methodology, and conclusions from academic publications.",
    technologies: ["Python", "TensorFlow", "FastAPI", "React"],
    github: "https://github.com/curiousmind/paper-summarizer",
  },
  {
    id: "3",
    title: "Space Weather Dashboard",
    description:
      "Real-time dashboard for monitoring space weather conditions including solar wind, geomagnetic storms, and aurora predictions. Integrates data from NASA and NOAA APIs.",
    technologies: ["Next.js", "D3.js", "Node.js", "PostgreSQL"],
    url: "https://spaceweather.curiousmind.blog",
    github: "https://github.com/curiousmind/space-weather",
  },
];

export default function ProjectsPage() {
  return (
    <section className="py-20">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
            PROJECTS
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            My <span className="text-gradient-purple">Projects</span>
          </h1>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl">
            A collection of my open-source projects and experiments at the
            intersection of science and technology.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="card-base p-6 flex flex-col h-full">
              {/* Title */}
              <h2 className="text-xl font-bold text-text-primary mb-3">
                {project.title}
              </h2>

              {/* Description */}
              <p className="text-text-muted text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary-light border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-text-muted hover:text-primary-light transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source</span>
                  </a>
                )}
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-text-muted hover:text-primary-light transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
