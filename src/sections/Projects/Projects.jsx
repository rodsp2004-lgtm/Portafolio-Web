import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <Section id={SECTION_IDS.projects} className={styles.layout}>
      <SectionTitle sectionId={SECTION_IDS.projects}>Proyectos</SectionTitle>
      <div className={styles.list}>
        {projects.map(({ id, ...project }) => (
          <ProjectCard key={id} {...project} />
        ))}
      </div>
    </Section>
  );
}
