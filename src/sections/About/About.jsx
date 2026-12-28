import portraitSmall from '../../assets/images/sebastian-rodriguez-puppi-480.webp';
import portraitLarge from '../../assets/images/sebastian-rodriguez-puppi-960.webp';
import { Reveal } from '../../components/Reveal/Reveal';
import { Section, SectionTitle } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { profile } from '../../data/profile';
import styles from './About.module.css';

export function About() {
  return (
    <Section id={SECTION_IDS.about} className={styles.layout}>
      <Reveal className={styles.portrait}>
        <img
          src={portraitLarge}
          srcSet={`${portraitSmall} 480w, ${portraitLarge} 960w`}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 35vw, 100vw"
          width="960"
          height="1290"
          alt="Retrato de Sebastian Rodríguez Puppi"
          loading="lazy"
          decoding="async"
        />
      </Reveal>
      <div className={styles.text}>
        <SectionTitle sectionId={SECTION_IDS.about}>Sobre mí</SectionTitle>
        <Reveal as="p" className={styles.lead} delay={80}>
          {profile.lead}
        </Reveal>
        <Reveal as="p" className={styles.description} delay={160}>
          {profile.description}
        </Reveal>
        <Reveal as="dl" className={styles.facts} delay={240}>
          {profile.facts.map(({ label, value }) => (
            <div key={label} className={styles.fact}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
