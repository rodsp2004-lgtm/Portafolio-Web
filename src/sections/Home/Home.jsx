import { Button } from '../../components/Button/Button';
import { Constellation } from '../../components/Constellation/Constellation';
import { Reveal } from '../../components/Reveal/Reveal';
import { Section } from '../../components/Section/Section';
import { resumeFile } from '../../config/links';
import { SECTION_IDS } from '../../config/sections';
import { heroConstellation } from '../../data/constellations';
import { profile } from '../../data/profile';
import styles from './Home.module.css';

export function Home() {
  return (
    <Section id={SECTION_IDS.home} className={styles.layout}>
      <Reveal className={styles.text}>
        <p className={styles.role}>{profile.role}</p>
        <h1 id={Section.getTitleId(SECTION_IDS.home)} className={styles.name}>
          {profile.nameLines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p className={styles.tagline}>{profile.tagline}</p>
        <div className={styles.actions}>
          <Button sectionId={SECTION_IDS.projects}>Ver proyectos</Button>
          {resumeFile && (
            <Button href={resumeFile} download>
              Descargar CV
            </Button>
          )}
        </div>
      </Reveal>
      <Constellation data={heroConstellation} className={styles.constellation} />
    </Section>
  );
}
