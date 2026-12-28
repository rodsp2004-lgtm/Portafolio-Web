import { useState } from 'react';
import { StarField } from './components/StarField/StarField';
import { useHasEntered } from './hooks/useHasEntered';
import { Portfolio } from './Portfolio';
import { Cover } from './sections/Cover/Cover';

export function App() {
  const hasEntered = useHasEntered();
  const [isCoverMounted, setIsCoverMounted] = useState(!hasEntered);

  // Al volver a la URL raíz (botón "Atrás") la portada reaparece.
  if (!hasEntered && !isCoverMounted) setIsCoverMounted(true);

  return (
    <>
      <StarField />
      {hasEntered && <Portfolio />}
      {isCoverMounted && (
        <Cover isLeaving={hasEntered} onLeft={() => setIsCoverMounted(false)} />
      )}
    </>
  );
}
