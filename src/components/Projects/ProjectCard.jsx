import { FolderGit2, Lock, Server } from 'lucide-react';
import Reveal from '../UI/Reveal/Reveal';
import Button from '../UI/Button/Button';
import IconButton from '../UI/IconButton/IconButton';

function ProjectCard({ project, delay = 1 }) {
  return (
    <Reveal
      delay={delay}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary"
    >
      <div className="relative aspect-video overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`Preview do projeto ${project.title}`}
            loading="lazy"
            width="800"
            height="450"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-4 text-center font-semibold tracking-wide text-white"
            style={{ background: project.gradient }}
          >
            <FolderGit2 size={40} aria-hidden="true" />
            <span>{project.title}</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-70"></div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2.5 text-xl font-semibold transition-colors group-hover:text-primary-hover">
          {project.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-secondary">{project.description}</p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-hover"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.demoUrl || project.repoUrl || project.apiUrl) && (
          <div className="flex items-center gap-2.5">
            {project.demoUrl && (
              <Button href={project.demoUrl} size="sm" external>
                Ver Projeto
              </Button>
            )}
            {project.repoUrl ? (
              <IconButton href={project.repoUrl} label={`Repositório GitHub de ${project.title}`}>
                <FolderGit2 size={20} aria-hidden="true" />
              </IconButton>
            ) : (
              <span className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line px-3 text-xs font-medium text-muted">
                <Lock size={14} aria-hidden="true" />
                Código Privado
              </span>
            )}
            {project.apiUrl && (
              <IconButton href={project.apiUrl} label={`API do projeto ${project.title}`}>
                <Server size={20} aria-hidden="true" />
              </IconButton>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default ProjectCard;
