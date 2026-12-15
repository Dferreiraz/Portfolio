import { Link } from 'react-router-dom';

/**
 * Botão reutilizável.
 * variant: 'primary' | 'outline'
 * size: undefined (padrão) | 'sm'
 * external: adiciona target="_blank" + rel="noopener noreferrer"
 * to: renderiza um <Link> do react-router-dom (navegação interna)
 * type: 'submit' (renderiza tag <button> nativa para formulários)
 */

const VARIANTS = {
  primary:
    'bg-primary text-white hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]',
  outline:
    'border-2 border-primary bg-transparent text-primary-hover hover:-translate-y-0.5 hover:bg-primary hover:text-white',
};

const SIZES = {
  default: 'px-7 py-3.5 text-base',
  sm: 'min-w-0 flex-1 px-4 py-2 text-sm',
};

function Button({ href, to, onClick, variant = 'primary', size, external = false, type, className = '', children }) {
  const classes = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium no-underline transition-all duration-300 ${VARIANTS[variant]} ${SIZES[size] ?? SIZES.default} ${className}`.trim();

  // SE FOR SUBMIT: Renderiza a tag <button> nativa do HTML
  if (type === 'submit') {
    return (
      <button type="submit" className={classes} onClick={onClick}>
        {children}
      </button>
    );
  }

  // NAVEGAÇÃO INTERNA: usa o Link do router (sem recarregar a página)
  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  // CASO CONTRÁRIO: Mantém o comportamento de link <a>
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={classes} onClick={onClick} {...externalProps}>
      {children}
    </a>
  );
}

export default Button;
