// @title useState — a number that remembers itself
// @hook useState
// @category walk-in-the-park
import { useState } from 'react';

// @annotate:function-decl A component is a function | Counter is a plain function. React calls it to find out what to show on screen. This call is named a render. React renders again whenever something changes.
export default function Counter() {
  // @note useState hands back two things: the current value, and a function that changes it. The first time, the value is the 0 we passed in.
  // @annotate:comment State is memory | A normal variable is forgotten each time the function runs again. A value kept with useState is remembered from one render to the next.
  const [count, setCount] = useState(0);

  // @note Clicking calls setCount with the new number. React saves it and renders Counter again, and this time count is 1.
  const add = () => setCount(count + 1);

  return (
    <div>
      <span id="count">{count}</span>
      <button id="inc" onClick={add}>
        add one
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
  click('#inc');
  await tick(100);
  click('#inc');
  await tick(100);
};
