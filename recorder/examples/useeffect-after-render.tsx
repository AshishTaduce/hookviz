// @title useEffect — runs after the screen is drawn
// @hook useEffect
// @category walk-in-the-park
import { useState, useEffect } from 'react';

// @annotate:function-decl Show something first, then do extra work | Welcome first renders with the text "waiting". Only after that does React run the effect below, and the text changes.
export default function Welcome() {
  const [status, setStatus] = useState('waiting for the effect');

  // @note This line only hands React the function. It does not run it yet. React runs it after the screen has been drawn.
  // @annotate:side-effect Work that is not just showing things | An effect is for jobs beyond "show this": asking a server for data, starting a timer, changing the page title. React runs it after drawing, so the person is never left waiting on it. The empty [] at the end means: run once, when the component first appears.
  useEffect(() => {
    setStatus('the effect ran');
  }, []);

  return <p id="status">{status}</p>;
}

export const scenario = async ({ tick }: { tick: (ms?: number) => Promise<void> }) => {
  await tick(100);
};
