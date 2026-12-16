import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import SectionHeader from '../components/UI/SectionHeader/SectionHeader';
import ProjectCard from '../components/Projects/ProjectCard';
import { projects } from '../data/projects';

const CATEGORY_FILTERS = ['Todos', 'Full Stack', 'Front-End', 'Back-End', 'Jogos', 'Labs'];
const LANGUAGE_FILTERS = ['JavaScript', 'TypeScript', 'Python'];

function FilterButton({ label, count, active, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
        active
          ? 'border-primary bg-primary text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]'
          : 'border-line bg-surface text-secondary hover:border-primary hover:text-foreground'
      }`}
    >
      {label}
      <span
        className={`rounded-full px-2 py-0.5 text-xs ${
          active ? 'bg-white/20 text-white' : 'bg-background-deep text-muted'
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activeLanguage, setActiveLanguage] = useState(null);

  const matchesCategory = (project, filter) =>
    filter === 'Todos' || project.categories.includes(filter);

  const matchesLanguage = (project, filter) => !filter || project.languages.includes(filter);

  const filteredProjects = projects.filter(
    (project) => matchesCategory(project, activeCategory) && matchesLanguage(project, activeLanguage),
  );

  const countForCategory = (filter) =>
    projects.filter((project) => matchesCategory(project, filter)).length;

  const countForLanguage = (filter) =>
    projects.filter((project) => matchesLanguage(project, filter)).length;

  const hasActiveFilter = activeCategory !== 'Todos' || activeLanguage !== null;

  const clearFilters = () => {
    setActiveCategory('Todos');
    setActiveLanguage(null);
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-background px-6 pb-24 pt-[140px]">
        <div className="mx-auto max-w-6xl">
          <SectionHeader title="Todos os Projetos" />

          {/* Filtros por área e por linguagem */}
          <div className="mb-12 space-y-6">
            <div className="flex flex-col items-center gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Por Categoria
              </h2>
              <div
                className="flex flex-wrap justify-center gap-3"
                role="group"
                aria-label="Filtrar projetos por área"
              >
                {CATEGORY_FILTERS.map((filter) => (
                  <FilterButton
                    key={filter}
                    label={filter}
                    count={countForCategory(filter)}
                    active={activeCategory === filter}
                    onClick={() => setActiveCategory(filter)}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Por Linguagem
              </h2>
              <div
                className="flex flex-wrap justify-center gap-3"
                role="group"
                aria-label="Filtrar projetos por linguagem"
              >
                {LANGUAGE_FILTERS.map((filter) => (
                  <FilterButton
                    key={filter}
                    label={filter}
                    count={countForLanguage(filter)}
                    active={activeLanguage === filter}
                    onClick={() =>
                      setActiveLanguage((current) => (current === filter ? null : filter))
                    }
                  />
                ))}
              </div>
            </div>

            {hasActiveFilter && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer rounded-full border border-line bg-transparent px-4 py-2 text-sm font-medium text-secondary transition-colors hover:border-primary hover:text-foreground"
                >
                  Limpar filtro
                </button>
              </div>
            )}
          </div>

          <p className="sr-only" aria-live="polite">
            {filteredProjects.length} projeto(s) exibido(s) na categoria {activeCategory}
            {activeLanguage ? ` e linguagem ${activeLanguage}` : ''}.
          </p>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delay={(index % 4) + 1} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-16 text-center text-secondary">
              Nenhum projeto nesta combinação de filtros por enquanto.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ProjectsPage;
