interface ExperienceCardProps {
  experience: {
    id: string;
    technologies: string[];
    location?: string;
  };
  translations: {
    company: string;
    position: string;
    period: string;
    description: string[];
    technologiesLabel: string;
  };
}

export default function ExperienceCard({
  experience,
  translations,
}: ExperienceCardProps) {
  return (
    <article className="w-full text-left bg-[#121212] border border-white/10 p-5 md:p-6 transition-colors hover:border-[#a855f7]">
      <p className="font-mono text-xs uppercase tracking-widest mb-4">
        <span className="text-[#a855f7]">{translations.period}</span>
        {experience.location ? (
          <>
            <span className="text-gray-500"> · </span>
            <span className="text-gray-500">{experience.location}</span>
          </>
        ) : null}
      </p>

      <h2 className="text-xl mb-4">
        <span className="font-bold text-white">{translations.company}</span>
        <span className="hidden md:inline text-gray-300 font-normal">
          {" "}
          — {translations.position}
        </span>
        <span className="block md:hidden text-gray-300 font-normal mt-1">
          {translations.position}
        </span>
      </h2>

      <ul className="list-none space-y-2 mb-6">
        {translations.description.map((task, index) => (
          <li key={index} className="text-gray-300 leading-relaxed">
            <span className="text-[#a855f7] font-mono" aria-hidden="true">
              {"> "}
            </span>
            {task}
          </li>
        ))}
      </ul>

      <div>
        <p className="font-mono uppercase tracking-widest text-xs text-gray-500 mb-2">
          {translations.technologiesLabel}
        </p>
        <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
          {experience.technologies.map((tech) => (
            <li key={tech}>
              <span className="font-mono text-xs border border-white/10 px-2 py-1 text-gray-400 inline-block">
                {tech}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}