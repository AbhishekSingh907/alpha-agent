'use client';

import { useEffect } from 'react';

interface ShortcutMapping {
  keys: string[]; // e.g. ['Control', 'k'] or ['Meta', 'k']
  callback: () => void;
}

export function useKeyboardShortcuts(mappings: ShortcutMapping[]) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      mappings.forEach(mapping => {
        const isMatch = mapping.keys.every(key => {
          if (key === 'CmdOrCtrl') {
            return event.metaKey || event.ctrlKey;
          }
          if (key === 'Alt') {
            return event.altKey;
          }
          if (key === 'Shift') {
            return event.shiftKey;
          }
          return event.key.toLowerCase() === key.toLowerCase();
        });

        if (isMatch) {
          event.preventDefault();
          mapping.callback();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mappings]);
}
