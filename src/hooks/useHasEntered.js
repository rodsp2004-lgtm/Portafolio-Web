import { useSyncExternalStore } from 'react';

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange);
  window.addEventListener('popstate', onChange);
  return () => {
    window.removeEventListener('hashchange', onChange);
    window.removeEventListener('popstate', onChange);
  };
}

const hasSectionInUrl = () => window.location.hash.length > 1;

/**
 * La portada se muestra en la URL raíz y el portafolio cuando la URL apunta a
 * una sección (#inicio, #proyectos…). Así funcionan los enlaces directos y el
 * botón "Atrás" del navegador.
 */
export function useHasEntered() {
  return useSyncExternalStore(subscribe, hasSectionInUrl);
}
