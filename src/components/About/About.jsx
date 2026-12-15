import Reveal from '../UI/Reveal/Reveal';
import SectionHeader from '../UI/SectionHeader/SectionHeader';
import { SkillsProgress, SkillsCards } from '../Skills/Skills';
import { site } from '../../data/site';

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Sobre Mim" />

        {/* Linha 1: Texto (esquerda) + Barras (direita) */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={1} className="space-y-5 text-[17px] leading-[1.8] text-secondary">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={2}>
            <SkillsProgress />
          </Reveal>
        </div>

        {/* Linha 2: 4 Cards ocupando toda a largura */}
        <Reveal delay={3} className="mt-16">
          <SkillsCards />
        </Reveal>
      </div>
    </section>
  );
}

export default About;
