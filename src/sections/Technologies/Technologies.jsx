import { Reveal } from '../../components/Reveal/Reveal';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { technologyGroups } from '../../data/technologies';
import styles from './Technologies.module.css';

export function Technologies() {
  return (
    <Section id={SECTION_IDS.technologies} className={styles.layout}>
      <SectionTitle sectionId={SECTION_IDS.technologies}>Tecnologías</SectionTitle>
      <div>
        {technologyGroups.map(({ name, items }, index) => (
          <Reveal key={name} className={styles.group} delay={index * 80}>
            <h3 className={styles.groupName}>{name}</h3>
            <ul className={styles.items}>
              {items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
