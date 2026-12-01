import { projects } from "@data/projects";
import type { Language } from "@types/index";

interface ProjectCardProps {
  projectId: string;
  lang: Language;
  buttonLabel: string;
  index: number;
}

export default function ProjectCard({
  projectId,
  lang,
  buttonLabel,
  index,
}: ProjectCardProps) {
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return null;
  }

  const projectName = project.name[lang];
  const projectDescription = project.description[lang];
  const displayIndex = String(index).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col border border-white/10 bg-[#121212] transition-colors hover:border-[#a855f7]">
      {project.image ? (
        <div
          className="flex h-48 sm:h-52 md:h-56 items-center justify-center overflow-hidden border-b border-white/10 p-4"
          style={{ backgroundColor: project.imageBgColor ?? "#121212" }}
        >
          <img
            src={project.image}
            alt={projectName}
            width={500}
            height={500}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-48 sm:h-52 md:h-56 items-center justify-center border-b border-white/10 bg-[#121212]">
          <span className="font-mono text-3xl font-bold text-white/15">
            {projectName}
          </span>
        </div>
      )}

      <div className="flex flex-grow flex-col p-5 md:p-6">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#a855f7]">
          {displayIndex}
        </p>
        <h2 className="mb-3 text-2xl font-bold text-white">{projectName}</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-300">
          {projectDescription}
        </p>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-block border border-white/10 px-2 py-1 font-mono text-xs text-gray-400"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${buttonLabel}: ${projectName}`}
          className="mt-auto font-mono text-sm uppercase tracking-widest text-white transition-colors hover:text-[#a855f7]"
        >
          {buttonLabel} ↗
        </a>
      </div>
    </article>
  );
}