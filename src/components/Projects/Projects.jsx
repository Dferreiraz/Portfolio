import Reveal from '../UI/Reveal/Reveal';
import SectionHeader from '../UI/SectionHeader/SectionHeader';
import Button from '../UI/Button/Button';
import ProjectCard from './ProjectCard';
import { featuredProjects } from '../../data/projects';

function Projects() {
  // Destaques exibidos na home (até 4)
  const homeProjects = featuredProjects.slice(0, 4);

  return (
    <section id="projects" className="bg-background-deep px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Projetos" />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {homeProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index + 1} />
          ))}
        </div>

        {/* Botão Ver Mais Projetos */}
        <Reveal delay={4} className="mt-12 text-center">
          <Button to="/projetos" variant="outline">
            Ver Mais Projetos
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;
