import { Button } from '../../components/Button/Button';
import { Reveal } from '../../components/Reveal/Reveal';
import { Section } from '../../components/Section/Section';
import { SECTION_IDS } from '../../config/sections';
import { contacts } from '../../data/contacts';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Section id={SECTION_IDS.contact} className={styles.layout}>
      <Reveal as="h2" id={Section.getTitleId(SECTION_IDS.contact)} className={styles.title}>
        Contactame
      </Reveal>
      <ul className={styles.list}>
        {contacts.map(({ label, detail, url }, index) => (
          <Reveal as="li" key={label} className={styles.contact} delay={index * 80}>
            <Button href={url} external>
              {label}
            </Button>
            <p className={styles.detail}>{detail}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
