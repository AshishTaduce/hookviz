// @title useRef — hold on to an element on the page
// @hook useRef
// @category walk-in-the-park
import { useRef, useState } from 'react';

// @annotate:function-decl Reach a real element | Most of the time you describe the screen and React updates it for you. A few jobs, like putting the cursor in an input, need the real element on the page.
export default function FocusBox() {
  const [note, setNote] = useState('');

  // @note useRef makes an empty box with one slot called .current. We give the box to the input below with ref={inputRef}, and React puts the real input element in the slot.
  // @annotate:comment A box that React fills | Changing what is in a ref does not cause a new render. It is just a place to keep something.
  const inputRef = useRef<HTMLInputElement>(null);

  // @note inputRef.current is now the real input, so we can use browser actions on it, such as focus().
  const focusIt = () => {
    inputRef.current?.focus();
    setNote('the input is focused');
  };

  return (
    <div>
      <input id="input" ref={inputRef} />
      <button id="focus-btn" onClick={focusIt}>
        focus the input
      </button>
      <span id="note">{note}</span>
    </div>
  );
}

export const scenario = async ({ click }: { click: (s: string) => void }) => {
  click('#focus-btn');
};
