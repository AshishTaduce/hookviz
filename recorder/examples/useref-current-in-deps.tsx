// @title useRef — ref.current read during render is empty on the first render
// @hook useRef
// @category in-the-wild
// @source https://www.fallingcanbedeadly.com/posts/surprising-useeffect-behavior | Mandy's Tech Blog, surprising useEffect behavior (React 16.8 era)
import { useState, useEffect, useRef } from 'react';

// @annotate:function-decl Component declaration | TouchBox wants a native touch listener on a div, so it can call preventDefault. Based on a 2019 write-up by Mandy, written when hooks were new. React cannot do that through onTouchStart, so the effect attaches one by hand.
export default function TouchBox() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const events = useRef<string[]>([]);
  const [fixed, setFixed] = useState(false);
  const [, rerender] = useState(0);

  // @note This line runs during render. On the very first render React has not
  // created the div yet, so boxRef.current is still null and `node` is null.
  // @annotate:closure Value captured at render time | `node` is a plain constant. Whatever it held during this render is what the effect below sees. Refs are filled in after render, so the first render always captures null.
  const node = boxRef.current;

  // @note Dependencies are compared at render time too. The effect runs once with
  // null, finds nothing to attach to, and does not run again until `node` changes.
  // Nothing causes another render here, so the box stays without a listener.
  // @annotate:side-effect Attach by hand | addEventListener plus the cleanup that removes it. When the dependency changes, React runs the cleanup first, then the effect again.
  useEffect(() => {
    const el = fixed ? boxRef.current : node;
    if (!el) {
      events.current.push('skipped: no element yet');
      return;
    }
    const onTouch = (e: Event) => e.preventDefault();
    el.addEventListener('touchstart', onTouch, { passive: false });
    events.current.push('attached');
    return () => {
      el.removeEventListener('touchstart', onTouch);
      events.current.push('detached');
    };
  }, [fixed, node]);

  // @note The fix: read boxRef.current INSIDE the effect. Effects run after React
  // sets the ref, so it is already filled in, even on the first commit.
  return (
    <div>
      <div id="box" ref={boxRef}>
        touch me
      </div>
      <p id="log">{events.current.join(' | ')}</p>
      <button id="rerender" onClick={() => rerender((n) => n + 1)}>
        unrelated re-render
      </button>
      <button id="fix" onClick={() => setFixed(true)}>
        read ref inside the effect
      </button>
    </div>
  );
}

export const scenario = async ({
  click,
  tick,
}: {
  click: (s: string) => void;
  tick: (ms?: number) => Promise<void>;
}) => {
  await tick(100); // mount: the effect saw null and skipped
  click('#rerender'); // now `node` is the div: the effect runs again and attaches
  await tick(100);
  click('#rerender'); // same node, nothing happens
  await tick(100);
  click('#fix'); // effect reads the ref itself: detach, attach
  await tick(100);
  click('#rerender'); // show the final log
  await tick(100);
};
