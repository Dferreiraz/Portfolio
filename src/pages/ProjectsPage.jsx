import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import SectionHeader from '../components/UI/SectionHeader/SectionHeader';
import ProjectCard from '../components/Projects/ProjectCard';
import { projects } from '../data/projects';

const FILTERS = ['Todos', 'Full Stack', 'Front-End', 'Back-End & Python', 'Jogos', 'Labs'];

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const matchesFilter = (project, filter) =>
    filter === 'Todos' || project.categories.includes(filter);

  const filteredProjects = projects.filter((project) => matchesFilter(project, activeFilter));

  const countFor = (filter) => projects.filter((project) => matchesFilter(project, filter)).length;

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-background px-6 pb-24 pt-[140px]">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Todos os Projetos" />

          {/* Filtros por categoria */}
          <div
            className="mb-12 flex flex-wrap justify-center gap-3"
            role="group"
            aria-label="Filtrar projetos por categoria"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'border-primary bg-primary text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]'
                      : 'border-line bg-surface text-secondary hover:border-primary hover:text-foreground'
                  }`}
                >
                  {filter}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active ? 'bg-white/20 text-white' : 'bg-background-deep text-muted'
                    }`}
                  >
                    {countFor(filter)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            {filteredProjects.length} projeto(s) exibido(s) na categoria {activeFilter}.
          </p>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delay={(index % 4) + 1} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-16 text-center text-secondary">
              Nenhum projeto nesta categoria por enquanto.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ProjectsPage;
