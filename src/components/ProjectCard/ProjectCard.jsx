import { ProjectAction } from '../ProjectAction/ProjectAction';
import { Reveal } from '../Reveal/Reveal';
import { TestCredentials } from '../TestCredentials/TestCredentials';
import styles from './ProjectCard.module.css';

export function ProjectCard({ title, description, image, links, credentials }) {
  return (
    <article className={styles.card}>
      <Reveal className={styles.media}>
        <div className={styles.frame}>
          <img
            src={image.large}
            srcSet={`${image.small} 720w, ${image.large} 1440w`}
            sizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 100vw"
            width="1440"
            height="708"
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.actions}>
          <ProjectAction type="repository" url={links.repository} projectTitle={title} />
          <ProjectAction type="demo" url={links.demo} projectTitle={title} />
        </div>
      </Reveal>

      <Reveal className={styles.text} delay={120}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {credentials && (
          <div className={styles.credentials}>
            <TestCredentials {...credentials} />
          </div>
        )}
      </Reveal>
    </article>
  );
}
