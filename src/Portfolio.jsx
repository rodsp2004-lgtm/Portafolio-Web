import { useEffect } from 'react';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { Experience } from './sections/Experience/Experience';
import { Home } from './sections/Home/Home';
import { Projects } from './sections/Projects/Projects';
import { Skills } from './sections/Skills/Skills';
import { Technologies } from './sections/Technologies/Technologies';
import { Workflow } from './sections/Workflow/Workflow';
import { scrollToSection } from './utils/scrollToSection';
import styles from './Portfolio.module.css';

export function Portfolio() {
  // Enlaces directos: el navegador busca el ancla antes de que React la pinte.
  useEffect(() => {
    scrollToSection(window.location.hash.slice(1), { animated: false });
  }, []);

  return (
    <main className={styles.portfolio}>
      <Home />
      <About />
      <Technologies />
      <Projects />
      <Workflow />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
