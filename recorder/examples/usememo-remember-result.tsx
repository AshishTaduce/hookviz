// @title useMemo — remember an answer until its inputs change
// @hook useMemo
// @category walk-in-the-park
import { useState, useMemo, useRef } from 'react';

// @annotate:function-decl Count the work | Doubler shows a doubled number, and how many times the doubling was actually worked out. A ref is used here only to keep that count.
export default function Doubler() {
  const [n, setN] = useState(5);
  const [clicks, setClicks] = useState(0);
  const timesWorkedOut = useRef(0);

  // @note useMemo works the answer out once and keeps it. On later renders React checks the list [n]. If n is the same, it hands back the saved answer and does not run the function again.
  // @annotate:side-effect Saved answers | Useful when working something out is slow. Here it is quick, so you can see the idea: the count only goes up when n changes, not when you click the other button.
  const doubled = useMemo(() => {
    timesWorkedOut.current += 1;
    return n * 2;
  }, [n]);

  return (
    <div>
      <p>
        n: {n}, doubled: <span id="doubled">{doubled}</span>, worked out{' '}
        <span id="work">{timesWorkedOut.current}</span> time(s), clicks: {clicks}
      </p>
      <button id="more" onClick={() => setN(n + 1)}>
        make n bigger
      </button>
      <button id="other" onClick={() => setClicks(clicks + 1)}>
        click something else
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
  await tick(100);
  click('#other'); // n is the same: saved answer is reused
  await tick(100);
  click('#more'); // n changed: worked out again
  await tick(100);
};
