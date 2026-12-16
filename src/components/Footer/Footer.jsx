import { GitBranch, Building2, FileText, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../../data/site';

function Footer() {
  return (
    <footer className="border-t border-line px-6 py-7 text-center">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-5">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-secondary no-underline transition-colors hover:text-primary-hover"
          >
            <GitBranch size={16} aria-hidden="true" /> GitHub
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-secondary no-underline transition-colors hover:text-primary-hover"
          >
            <Briefcase size={16} aria-hidden="true" /> LinkedIn
          </a>
          <a
            href={site.links.studio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-secondary no-underline transition-colors hover:text-primary-hover"
          >
            <Building2 size={16} aria-hidden="true" /> On11zeStudios
          </a>
          <Link
            to={site.links.resume}
            className="inline-flex items-center gap-1.5 text-sm text-secondary no-underline transition-colors hover:text-primary-hover"
          >
            <FileText size={16} aria-hidden="true" /> Currículo
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
