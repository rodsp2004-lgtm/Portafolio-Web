import { ExternalLinkIcon, GitHubIcon } from '../Icons/Icons';
import styles from './ProjectAction.module.css';

const ACTIONS = {
  repository: { label: 'Ver código', Icon: GitHubIcon },
  demo: { label: 'Probar proyecto', Icon: ExternalLinkIcon },
};

/**
 * Acción circular de un proyecto. Sin `url` no es un enlace: se muestra
 * atenuada y rotulada como pendiente (ver config/links.js).
 */
export function ProjectAction({ type, url, projectTitle }) {
  const { label, Icon } = ACTIONS[type];

  if (!url) {
    return (
      <span className={`${styles.action} ${styles.pending}`}>
        <span className={styles.circle}>
          <Icon />
        </span>
        <span className={styles.label}>
          {label}
          <small className={styles.note}>Enlace pendiente</small>
        </span>
      </span>
    );
  }

  return (
    <a
      className={styles.action}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${projectTitle} (se abre en otra pestaña)`}
    >
      <span className={styles.circle}>
        <Icon />
      </span>
      <span className={styles.label}>{label}</span>
    </a>
  );
}
