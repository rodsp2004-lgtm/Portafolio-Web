import { Button } from '../../components/Button/Button';
import { SECTION_IDS } from '../../config/sections';
import styles from './Cover.module.css';

/** Portada de bienvenida. Al entrar se disuelve y avisa con `onLeft`. */
export function Cover({ isLeaving, onLeft }) {
  const handleAnimationEnd = (event) => {
    if (isLeaving && event.target === event.currentTarget) onLeft();
  };

  return (
    <div
      className={`${styles.cover} ${isLeaving ? styles.leaving : ''}`}
      inert={isLeaving}
      onAnimationEnd={handleAnimationEnd}
    >
      <h1 className={styles.title}>BIENVENIDO</h1>
      <Button href={`#${SECTION_IDS.home}`}>Ir a portafolio</Button>
    </div>
  );
}
