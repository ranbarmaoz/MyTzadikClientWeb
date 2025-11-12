// import { useState, useEffect } from 'react';
// import { palettes } from '../Style/Palettes';
// import { signal } from '@preact/signals-react';

// const PALETTE_KEY = 'selectedPalette';

// export function useTheme() {
//     const getInitialPalette = () => {
//         const saved = localStorage.getItem(PALETTE_KEY);
//         const found = palettes.find(p => p.name === saved);
//         return found || palettes[0];
//     };

//     //const [palette, setPalette] = useState(getInitialPalette);
//     const palette = signal(getInitialPalette()).value;

//     useEffect(() => {
//         localStorage.setItem(PALETTE_KEY, palette.name);
//     }, [palette]);

//     const selectPalette = (name) => {
//         const found = palettes.find(p => p.name === name);
//         //if (found) setPalette(found);
//         if (found) signal(palette).value = found;
//     };

//     //return { palette, selectPalette, palettes };
//     return { palette, selectPalette, palettes };
// }


import { signal, effect } from '@preact/signals-react';
import { palettes } from '../Style/Palettes';

const PALETTE_KEY = 'selectedPalette';

// Helper: load initial palette
function getInitialPalette() {
  const saved = localStorage.getItem(PALETTE_KEY);
  const found = palettes.find(p => p.name === saved);
  return found || palettes[0];
}

// Create a global signal (shared across components)
export const palette = signal(getInitialPalette());

// Hook
//export function useTheme() {
// Persist to localStorage whenever palette changes
effect(() => {
  localStorage.setItem(PALETTE_KEY, palette.value.name);
});

export const selectPalette = (name) => {
  const found = palettes.find(p => p.name === name);
  if (found) {
    palette.value = found;
  }
};

//return { palette: paletteSignal.value, selectPalette, palettes };
//}
