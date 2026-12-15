import Button from '../UI/Button/Button';
import { scrollToSection } from '../../utils/scrollToSection';
import { site } from '../../data/site';

function Hero() {
  function handleClick(e, id) {
    e.preventDefault();
    scrollToSection(id);
  }

  return (
    <section className="relative flex min-h-svh items-center justify-center px-6 pb-20 pt-[100px]">
      {/* Glows decorativos: gradientes radiais (mais baratos que filter: blur) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-4 top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.18)_0%,transparent_70%)] sm:right-20 sm:top-20 sm:h-96 sm:w-96" />
        <div className="absolute bottom-16 left-4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,transparent_70%)] sm:bottom-20 sm:left-20 sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <h1 className="mb-4 animate-fade-in text-[clamp(40px,10vw,96px)] font-bold leading-[1.1] tracking-tight">
          {site.name}
        </h1>

        <p className="mb-2 animate-fade-in text-[clamp(20px,5vw,40px)] font-semibold text-primary-hover opacity-0 [animation-delay:300ms]">
          {site.role}
        </p>

        <p className="mb-6 animate-fade-in text-xs font-medium uppercase tracking-[0.4px] text-muted opacity-0 [animation-delay:300ms] sm:text-sm">
          {site.headline}
        </p>

        <p className="mx-auto mb-12 max-w-xl animate-fade-in text-[clamp(15px,2vw,18px)] text-secondary opacity-0 [animation-delay:500ms]">
          {site.tagline}
        </p>

        <div className="mx-auto flex w-full max-w-[280px] animate-fade-in flex-col items-center justify-center gap-4 opacity-0 [animation-delay:700ms] sm:max-w-none sm:flex-row sm:flex-wrap">
          <Button href="#projects" variant="primary" className="w-full sm:w-auto" onClick={(e) => handleClick(e, 'projects')}>
            Ver Projetos
          </Button>
          <Button href="#contact" variant="outline" className="w-full sm:w-auto" onClick={(e) => handleClick(e, 'contact')}>
            Fale Comigo
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Rolar para a seção Sobre"
          className="animate-bounce-slow cursor-pointer text-muted transition-colors hover:text-primary-hover"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7 animate-scroll-arrow"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default Hero;
