import Reveal from '../UI/Reveal/Reveal';
import { skillsProgress, skillCategories } from '../../data/skills';

// Componente 1: Barras de Progresso
export function SkillsProgress() {
  return (
    <div className="h-full rounded-xl border border-line bg-surface p-6 sm:p-8">
      <h3 className="mb-6 text-[1.2rem] font-semibold text-foreground">Tecnologias que eu uso</h3>

      {skillsProgress.map((skill, index) => (
        <Reveal key={skill.name} delay={index + 1} className="mb-5 last:mb-0">
          <div className="mb-2 flex justify-between text-sm font-medium text-foreground">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-background-deep">
            <div
              className="h-full animate-fill-bar rounded bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_rgba(37,99,235,0.4)]"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

// Componente 2: 4 Cards de Categorias
export function SkillsCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {skillCategories.map((category, index) => (
        <Reveal
          key={category.title}
          delay={index + 1}
          className="flex flex-col rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary"
        >
          <h4 className="mb-4 text-[1.1rem] font-semibold text-foreground">{category.title}</h4>
          <div className="flex flex-wrap gap-2">
            {category.items.map((item) => (
              <span
                key={item}
                className="rounded-md border border-line bg-background-deep px-3 py-1.5 text-[0.85rem] text-secondary transition-colors hover:border-primary hover:text-primary-hover"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
