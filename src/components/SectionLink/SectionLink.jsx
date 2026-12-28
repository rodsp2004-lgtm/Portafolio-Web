import { scrollToSection } from '../../utils/scrollToSection';

const isPlainClick = (event) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** Enlace interno con desplazamiento suave que mantiene la URL actualizada. */
export function SectionLink({ sectionId, ...props }) {
  const hash = `#${sectionId}`;

  const handleClick = (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    scrollToSection(sectionId);
  };

  return <a href={hash} onClick={handleClick} {...props} />;
}
