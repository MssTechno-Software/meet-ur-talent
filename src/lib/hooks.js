import { useCallback, useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Steps through a list of phase durations while the element is on screen.
 * With reduced motion it rests on `restAt` and only moves when asked to.
 */
export function useSequence(ref, durations, { loop = true, restAt = durations.length - 1 } = {}) {
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  const [phase, setPhase] = useState(reduced ? restAt : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [run, setRun] = useState(0);
  const last = durations.length - 1;

  useEffect(() => {
    if (!playing || !inView) return;
    if (phase === last && !loop) return;
    const id = setTimeout(() => {
      if (phase === last) setRun((r) => r + 1);
      setPhase(phase === last ? 0 : phase + 1);
    }, durations[phase]);
    return () => clearTimeout(id);
  }, [phase, playing, inView, loop, last]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = useCallback((p) => setPhase(p), []);
  const restart = useCallback(() => {
    setRun((r) => r + 1);
    setPhase(0);
    setPlaying(true);
  }, []);
  const toggle = useCallback(() => setPlaying((p) => !p), []);

  return { phase, goTo, playing, toggle, restart, run, inView, reduced, active: playing && inView };
}

/** Deterministic pseudo-random number in [0, 1). Keeps sample layouts stable. */
export const rand = (i) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
