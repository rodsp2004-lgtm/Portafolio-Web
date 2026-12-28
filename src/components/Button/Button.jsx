import { ArrowIcon } from '../Icons/Icons';
import { SectionLink } from '../SectionLink/SectionLink';
import styles from './Button.module.css';

/**
 * Botón principal del diseño (barrido dorado al pasar el cursor).
 * - `sectionId`: se desplaza a una sección.
 * - `href`: enlace normal; con `external` se abre en otra pestaña.
 */
export function Button({ sectionId, external = false, children, ...props }) {
  const Element = sectionId ? SectionLink : 'a';
  const linkProps = {
    ...(sectionId && { sectionId }),
    ...(external && { target: '_blank', rel: 'noopener noreferrer' }),
    ...props,
  };

  return (
    <Element className={styles.button} {...linkProps}>
      <span className={styles.label}>{children}</span>
      <ArrowIcon className={styles.arrow} />
    </Element>
  );
}
