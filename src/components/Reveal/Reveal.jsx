import { useInView } from '../../hooks/useInView';
import styles from './Reveal.module.css';

/** Muestra su contenido con una entrada suave al llegar a la pantalla. */
export function Reveal({ as: Element = 'div', delay = 0, className = '', style, ...props }) {
  const [ref, isInView] = useInView();

  return (
    <Element
      ref={ref}
      className={`${styles.reveal} ${isInView ? styles.visible : ''} ${className}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...props}
    />
  );
}
