import { Printer } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { resume } from '../data/resume';

const sectionTitle =
  'mb-4 border-b border-line pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary-hover print:border-gray-300 print:text-black';

const linkClass =
  'text-secondary underline-offset-2 transition-colors hover:text-primary-hover hover:underline print:text-black';

function ResumePage() {
  const { header, objective, experience, education, courses, skills, languages } = resume;

  return (
    <>
      <div className="print:hidden">
        <Navbar />
      </div>

      <main
        id="main-content"
        className="min-h-screen bg-background px-6 pb-24 pt-[140px] print:min-h-0 print:bg-white print:p-0"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex justify-end print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            >
              <Printer size={16} aria-hidden="true" /> Imprimir / Salvar PDF
            </button>
          </div>

          <article className="rounded-2xl border border-line bg-surface p-8 text-secondary sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:text-black">
            {/* Cabeçalho */}
            <header className="border-b border-line pb-6 print:break-inside-avoid print:border-gray-300">
              <h1 className="text-3xl font-bold tracking-tight text-foreground print:text-black">
                {header.name}
              </h1>
              <p className="mt-2 text-sm">{header.location}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                {header.contacts.map((contact) => (
                  <a key={contact.label} href={contact.url} className={linkClass}>
                    {contact.label}
                  </a>
                ))}
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                {header.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span className="text-muted print:text-black">{link.label}:</span> {link.value}
                  </a>
                ))}
              </p>
            </header>

            {/* Objetivo */}
            <section className="mt-7 print:break-inside-avoid">
              <h2 className={sectionTitle}>Objetivo Profissional</h2>
              <p className="text-sm leading-relaxed">{objective}</p>
            </section>

            {/* Experiência */}
            <section className="mt-7">
              <h2 className={sectionTitle}>Experiência &amp; Projetos Comerciais</h2>
              <div className="space-y-5">
                {experience.map((job) => (
                  <div key={`${job.company}-${job.role}`} className="print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <h3 className="font-semibold text-foreground print:text-black">
                        {job.role} —{' '}
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {job.company}
                        </a>
                      </h3>
                      <span className="text-xs text-muted print:text-black">{job.companyUrl.replace(/^https?:\/\//, '')}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted print:text-black">{job.context}</p>
                    <p className="mt-1.5 text-sm leading-relaxed">{job.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Formação */}
            <section className="mt-7 print:break-inside-avoid">
              <h2 className={sectionTitle}>Formação Acadêmica</h2>
              {education.map((item) => (
                <div key={item.degree}>
                  <h3 className="font-semibold text-foreground print:text-black">{item.degree}</h3>
                  <p className="text-sm">
                    {item.institution} — <span className="text-muted print:text-black">{item.period}</span> •{' '}
                    {item.status}
                  </p>
                </div>
              ))}
            </section>

            {/* Cursos */}
            <section className="mt-7 print:break-inside-avoid">
              <h2 className={sectionTitle}>Cursos e Capacitações Técnicas</h2>
              <ul className="space-y-1.5 text-sm">
                {courses.map((course) => (
                  <li key={course.name} className="flex flex-wrap gap-x-1.5">
                    <span className="font-medium text-foreground print:text-black">
                      {course.name}
                      {course.status ? ` (${course.status})` : ''}
                    </span>
                    <span className="text-muted print:text-black">— {course.institution}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Competências */}
            <section className="mt-7 print:break-inside-avoid">
              <h2 className={sectionTitle}>Competências &amp; Idiomas</h2>
              <div className="space-y-2 text-sm">
                {skills.map((group) => (
                  <p key={group.label}>
                    <span className="font-medium text-foreground print:text-black">{group.label}:</span>{' '}
                    {group.items.join(', ')}
                  </p>
                ))}
                <p>
                  <span className="font-medium text-foreground print:text-black">Idiomas:</span>{' '}
                  {languages.map((language) => `${language.name} (${language.level})`).join(' e ')}
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}

export default ResumePage;
