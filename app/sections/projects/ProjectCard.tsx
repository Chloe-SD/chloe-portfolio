// ProjectCard.jsx - Updated Image handling
import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Project } from "./project";

type ProjectCardProps = {
  project: Project;
  openModal: (project: Project) => void; //method
};

const ProjectCard = ({ project, openModal }: ProjectCardProps) => {
  const { title, subtitle, description, thumbnail, tags } = project;

  return (
    <article
      className="group surface-card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[rgba(198,243,106,0.42)] hover:shadow-[0_28px_80px_rgba(0,0,0,0.4)]"
    >
      <div className="relative aspect-[1.65] overflow-hidden border-b border-white/10">
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d12]/75 via-transparent to-transparent" aria-hidden />
        <span className="absolute bottom-4 left-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/75">
          {project.id === "structuralWallRig" ? "Industrial systems" : "Selected project"}
        </span>
      </div>

      <div className="flex flex-grow flex-col p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          {tags?.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wide text-slate-300"
            >
              {tag}
            </span>
          ))}
          {tags?.length > 3 && (
            <span             className="px-1 text-xs text-slate-500">
              +{tags.length - 3} more
            </span>
          )}
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h3>
        <h4 className="mb-3 mt-1 text-sm text-[var(--blue)]">{subtitle}</h4>

        <p className="mb-6 flex-grow text-sm leading-relaxed text-slate-400 line-clamp-4">
          {description}
        </p>

        <button
          onClick={() => openModal(project)}
          className="mt-auto inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
        >
          Explore case study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
};

export default ProjectCard;
