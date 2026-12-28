/**
 * Trazos y estrellas tomados de los SVG originales (Constelación-*.svg).
 * `isMain` marca la estrella dorada de cada constelación.
 */
export const heroConstellation = {
  width: 427,
  height: 365,
  lines:
    'M3.5 120L98.5 40L193.5 100L273.5 210M273.5 210L233.5 330L393.5 360L423.5 230L273.5 210Z',
  stars: [
    { x: 3.5, y: 120, radius: 3.5 },
    { x: 98.5, y: 40, radius: 4.5 },
    { x: 193.5, y: 100, radius: 3.5 },
    { x: 273.5, y: 210, radius: 5.5, isMain: true },
    { x: 233.5, y: 330, radius: 3.5 },
    { x: 393.5, y: 360, radius: 4.5 },
    { x: 423.5, y: 230, radius: 3.5 },
  ],
};

export const learningConstellation = {
  width: 376,
  height: 264,
  lines: 'M8 212L78 178L150 188L218 118L290 92L362 22',
  stars: [
    { x: 8, y: 212, radius: 3.5 },
    { x: 78, y: 178, radius: 3.5 },
    { x: 150, y: 188, radius: 3.5 },
    { x: 218, y: 118, radius: 3.5 },
    { x: 290, y: 92, radius: 3.5 },
    { x: 362, y: 22, radius: 5.5, isMain: true },
  ],
};

export const thinkingConstellation = {
  width: 376,
  height: 264,
  lines:
    'M354 222L164 194L8 118L170 50L350 16M8 118L178 122L362 126M170 50L336 78M164 194L340 172',
  stars: [
    { x: 8, y: 118, radius: 5.5, isMain: true },
    { x: 170, y: 50, radius: 3.5 },
    { x: 178, y: 122, radius: 3.5 },
    { x: 164, y: 194, radius: 3.5 },
    { x: 350, y: 16, radius: 3.5 },
    { x: 336, y: 78, radius: 3.5 },
    { x: 362, y: 126, radius: 3.5 },
    { x: 340, y: 172, radius: 3.5 },
    { x: 354, y: 222, radius: 3.5 },
  ],
};

export const problemSolvingConstellation = {
  width: 376,
  height: 264,
  lines:
    'M232 222L356 146L302 46L160 16L40 70L72 192L232 222ZM40 70L198 120M302 46L198 120M232 222L198 120',
  stars: [
    { x: 40, y: 70, radius: 3.5 },
    { x: 160, y: 16, radius: 3.5 },
    { x: 302, y: 46, radius: 3.5 },
    { x: 356, y: 146, radius: 3.5 },
    { x: 232, y: 222, radius: 3.5 },
    { x: 72, y: 192, radius: 3.5 },
    { x: 198, y: 120, radius: 5.5, isMain: true },
  ],
};
