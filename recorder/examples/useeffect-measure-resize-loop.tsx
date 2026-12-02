// @title useEffect — a measure-and-resize loop only stops when two readings match exactly
// @hook useEffect
// @category in-the-wild
// @source https://www.atlassian.com/blog/how-we-build/fixing-trello-react-bug | Atlassian Engineering, how Trello tracked down a frozen date picker (2022)
import { useState, useEffect } from 'react';

// A fake height reading. Real screens report values like 280.0000001, and the tail can
// differ from one reading to the next. Here each call adds a tiny, steady wobble.
// The wobble stops after 5 readings so the demo ends. Real code has no such cap.
let reading = 0;
const measureHeight = () => 280 + (reading < 5 ? ++reading : reading) * 0.0000001;

// @annotate:function-decl Component declaration | Popover keeps a max height in state and re-measures after it changes. Modeled on a 2022 Trello bug, where a date picker froze for a few customers.
export default function Popover() {
  const [maxHeight, setMaxHeight] = useState(0);
  const [tolerant, setTolerant] = useState(false);

  // @note Setting maxHeight changes the element's style, which triggers a new
  // measurement, which may set maxHeight again. The loop ends only if two
  // readings are identical. With floating-point wobble they never are.
  // @annotate:side-effect Effect that feeds itself | The effect reads a measurement and writes state, and that state is its own dependency. Every write is a reason to run again.
  // @annotate:closure Comparing with a tolerance | `tolerant` makes the updater ignore changes under 1px, so sub-pixel noise no longer counts as a change and React bails out.
  useEffect(() => {
    const next = measureHeight();
    setMaxHeight((prev) => {
      const same = tolerant ? Math.abs(next - prev) < 1 : next === prev;
      return same ? prev : next;
    });
  }, [maxHeight, tolerant]);

  return (
    <div>
      <span id="height">{maxHeight}</span>
      <button
        id="fix"
        onClick={() => {
          reading = 0;
          setTolerant(true);
          setMaxHeight(0);
        }}
      >
        ignore changes under 1px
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
  await tick(400); // five readings in a row, each a hair different, until the cap
  click('#fix'); // same wobble, but changes under 1px are ignored
  await tick(400); // one real change, then the loop settles
};
