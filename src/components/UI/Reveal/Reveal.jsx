import { useReveal } from '../../../hooks/useReveal';

const DELAY_CLASSES = {
  1: '[transition-delay:100ms]',
  2: '[transition-delay:200ms]',
  3: '[transition-delay:300ms]',
  4: '[transition-delay:400ms]',
  5: '[transition-delay:500ms]',
};

/**
 * Wrapper reutilizável para o efeito "reveal ao rolar a página".
 * `as` permite renderizar como div, p, a, etc.
 */
function Reveal({ children, delay, className = '', as: Tag = 'div', ...rest }) {
  const [ref, visible] = useReveal();
  const delayClass = delay ? DELAY_CLASSES[delay] ?? '' : '';
  const stateClass = visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0';

  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${delayClass} ${stateClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
