import styles from './StarField.module.css';

const LAYERS = ['far', 'middle', 'near', 'gold'];

/** Fondo de estrellas: cuatro capas en bucle continuo a distinta velocidad. */
export function StarField() {
  return (
    <div className={styles.field} aria-hidden="true">
      {LAYERS.map((layer) => (
        <div key={layer} className={`${styles.layer} ${styles[layer]}`} />
      ))}
    </div>
  );
}
