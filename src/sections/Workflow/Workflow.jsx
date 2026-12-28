import { Reveal } from '../../components/Reveal/Reveal';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { workflowIntro, workflowSteps } from '../../data/workflow';
import styles from './Workflow.module.css';

const STEPS_PER_ROW = 5;

export function Workflow() {
  return (
    <Section id={SECTION_IDS.workflow} className={styles.layout}>
      <div className={styles.heading}>
        <SectionTitle sectionId={SECTION_IDS.workflow}>IA &amp; Workflow</SectionTitle>
        <Reveal as="p" className={styles.intro} delay={80}>
          {workflowIntro}
        </Reveal>
      </div>
      <ol className={styles.steps}>
        {workflowSteps.map((step, index) => (
          <Reveal
            as="li"
            key={step}
            className={styles.step}
            delay={(index % STEPS_PER_ROW) * 80}
          >
            <span className={styles.number}>{index + 1}</span>
            <p className={styles.description}>{step}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
