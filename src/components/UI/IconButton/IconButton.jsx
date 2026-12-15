function IconButton({ href, label, children }) {
  return (
    <a
      href={href}
      className="inline-flex shrink-0 items-center justify-center rounded-lg border border-primary bg-transparent px-3.5 py-2 text-primary-hover no-underline transition-all duration-300 hover:bg-primary hover:text-white"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

export default IconButton;
