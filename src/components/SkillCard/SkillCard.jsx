import { Constellation } from '../Constellation/Constellation';
import styles from './SkillCard.module.css';

export function SkillCard({ name, constellation }) {
  return (
    <article className={styles.card}>
      <Constellation data={constellation} className={styles.constellation} />
      <h3 className={styles.name}>{name}</h3>
    </article>
  );
}
