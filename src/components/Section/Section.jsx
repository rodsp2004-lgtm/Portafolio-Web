import { Reveal } from '../Reveal/Reveal';
import styles from './Section.module.css';

const getTitleId = (sectionId) => `${sectionId}-titulo`;

/** Contenedor común: ancho máximo, márgenes, ancla y foco de cada sección. */
export function Section({ id, className = '', children }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={getTitleId(id)} className={styles.section}>
      <div className={`${styles.content} ${className}`}>{children}</div>
    </section>
  );
}

export function SectionTitle({ sectionId, children }) {
  return (
    <Reveal as="h2" id={getTitleId(sectionId)} className={styles.title}>
      {children}
    </Reveal>
  );
}

Section.getTitleId = getTitleId;
