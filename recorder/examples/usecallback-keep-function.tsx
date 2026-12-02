// @title useCallback — keeps the same function between renders
// @hook useCallback
// @category walk-in-the-park
import { useState, useCallback, useRef } from 'react';

// @annotate:function-decl Compare with last time | Each render, Compare checks whether each function is the very same one it saw on the previous render. It remembers them in a ref.
export default function Compare() {
  const [clicks, setClicks] = useState(0);
  const last = useRef<{ plain?: unknown; kept?: unknown }>({});

  // @note A function written in a component is made again on every render. It looks the same, but React sees a brand new function each time.
  const plain = () => {};

  // @note useCallback keeps the first function and hands it back on later renders, as long as its list (here empty) has not changed.
  // @annotate:comment Why bother | Sometimes a function is passed to another component or used in a watch list. A brand new function each time looks like a change, and can set off extra work. Keeping one function avoids that.
  const kept = useCallback(() => {}, []);

  const plainSame = last.current.plain === plain;
  const keptSame = last.current.kept === kept;
  last.current = { plain, kept };

  return (
    <div>
      <p>
        plain function, same as last render? <span id="plain">{plainSame ? 'yes' : 'no'}</span>
      </p>
      <p>
        useCallback function, same as last render? <span id="kept">{keptSame ? 'yes' : 'no'}</span>
      </p>
      <button id="again" onClick={() => setClicks(clicks + 1)}>
        render again ({clicks})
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
  click('#again');
  await tick(100);
  click('#again');
  await tick(100);
};
