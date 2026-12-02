// @title useReducer — one function decides every change
// @hook useReducer
// @category walk-in-the-park
import { useReducer } from 'react';

type Action = 'add' | 'subtract' | 'reset';

// @annotate:function-decl The rule book | A reducer takes the current number and a request (called an action), and returns the new number. All the rules for changing the number live in this one place.
function reducer(count: number, action: Action): number {
  if (action === 'add') return count + 1;
  if (action === 'subtract') return count - 1;
  return 0;
}

export default function Counter() {
  // @note useReducer gives back the current value and a function called dispatch. dispatch(request) sends a request to the reducer, and whatever it returns becomes the new value.
  // @annotate:comment Buttons only ask | The buttons do not change the number themselves. They only say what they want, such as 'add'. The reducer decides what happens.
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <span id="count">{count}</span>
      <button id="inc" onClick={() => dispatch('add')}>
        add
      </button>
      <button id="dec" onClick={() => dispatch('subtract')}>
        subtract
      </button>
      <button id="reset" onClick={() => dispatch('reset')}>
        reset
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
  click('#dec');
  await tick(100);
  click('#reset');
  await tick(100);
};
