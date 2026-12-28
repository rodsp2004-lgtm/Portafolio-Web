import { useId } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Constellation.module.css';

const GLOW_MARGIN = 20;

/**
 * Constelación decorativa. El contenedor puede iluminarla cambiando las
 * variables CSS descritas en Constellation.module.css.
 */
export function Constellation({ data, className = '' }) {
  const [ref, isInView] = useInView();
  const glowId = useId();

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${data.width} ${data.height}`}
      className={`${styles.constellation} ${isInView ? styles.visible : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" className={styles.glowStop} stopOpacity="1" />
          <stop offset="25%" className={styles.glowStop} stopOpacity="0.77" />
          <stop offset="50%" className={styles.glowStop} stopOpacity="0.36" />
          <stop offset="75%" className={styles.glowStop} stopOpacity="0.1" />
          <stop offset="100%" className={styles.glowStop} stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d={data.lines} pathLength="1" className={styles.lines} />

      {data.stars.map(({ x, y, radius, isMain }, index) => (
        <g
          key={`${x}-${y}`}
          className={`${styles.star} ${isMain ? styles.main : ''}`}
          style={{ '--star-delay': `${index * 90}ms` }}
        >
          <circle
            cx={x}
            cy={y}
            r={radius + GLOW_MARGIN}
            fill={`url(#${glowId})`}
            className={styles.glow}
          />
          <circle cx={x} cy={y} r={radius} className={styles.core} />
        </g>
      ))}
    </svg>
  );
}
