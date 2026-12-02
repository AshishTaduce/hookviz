// @title useEffect — runs again only when a value on its list changes
// @hook useEffect
// @category walk-in-the-park
import { useState, useEffect } from 'react';

// @annotate:function-decl Two buttons, one effect | One button changes the name. The other changes a number that has nothing to do with the effect. Watch which one makes the effect run.
export default function NameTag() {
  const [name, setName] = useState('Ann');
  const [clicks, setClicks] = useState(0);
  const [runs, setRuns] = useState(0);

  // @note The list at the end, [name], is the effect's watch list (its dependency array). After each render React checks it. If nothing on the list changed, the effect is skipped.
  // @annotate:side-effect The watch list | Changing name is on the list, so the effect runs again. Changing clicks is not on the list, so the effect stays quiet, even though the component renders again.
  useEffect(() => {
    setRuns((r) => r + 1);
  }, [name]);

  return (
    <div>
      <p>
        name: <span id="name">{name}</span>, effect ran <span id="runs">{runs}</span> time(s), clicks:{' '}
        <span id="clicks">{clicks}</span>
      </p>
      <button id="rename" onClick={() => setName('Bo')}>
        change the name
      </button>
      <button id="other" onClick={() => setClicks((c) => c + 1)}>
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
  await tick(100); // the effect runs once when the component first appears
  click('#other'); // not on the list: effect does not run
  await tick(100);
  click('#rename'); // on the list: effect runs again
  await tick(100);
};
