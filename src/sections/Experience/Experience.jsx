import { Reveal } from '../../components/Reveal/Reveal';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { experience } from '../../data/experience';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <Section id={SECTION_IDS.experience} className={styles.layout}>
      <SectionTitle sectionId={SECTION_IDS.experience}>Experiencia laboral</SectionTitle>
      <ul>
        {experience.map(({ role, company, duration, description }, index) => (
          <Reveal as="li" key={`${company}-${role}`} className={styles.job} delay={index * 80}>
            <div className={styles.heading}>
              <h3 className={styles.role}>{role}</h3>
              <p className={styles.company}>{company}</p>
              <p className={styles.duration}>{duration}</p>
            </div>
            <p className={styles.description}>{description}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
