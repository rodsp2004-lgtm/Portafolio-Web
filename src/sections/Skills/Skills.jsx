import { Reveal } from '../../components/Reveal/Reveal';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SkillCard } from '../../components/SkillCard/SkillCard';
import { SECTION_IDS } from '../../config/sections';
import { skills } from '../../data/skills';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id={SECTION_IDS.skills} className={styles.layout}>
      <SectionTitle sectionId={SECTION_IDS.skills}>Habilidades</SectionTitle>
      <ul className={styles.list}>
        {skills.map((skill, index) => (
          <Reveal as="li" key={skill.name} delay={index * 100}>
            <SkillCard {...skill} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
