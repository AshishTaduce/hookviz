// @title useEffect — an object rebuilt every render sends the API call on every render
// @hook useEffect
// @category in-the-wild
// @source https://blog.cloudflare.com/deep-dive-into-cloudflares-sept-12-dashboard-and-api-outage/ | Cloudflare, A deep dive into Cloudflare's September 12, 2025 dashboard and API outage
import { useState, useEffect, useRef } from 'react';

const STABLE_ORG = { id: 'acme' };

// A fake API call that takes 50ms.
const callApi = () => new Promise<void>((resolve) => setTimeout(resolve, 50));

// @annotate:function-decl Component declaration | Dashboard loads the organization once, or so it seems. Modeled on Cloudflare's September 2025 outage, where this pattern sent repeated calls to an internal API.
export default function Dashboard() {
  const [fixed, setFixed] = useState(false);
  const [, setBumps] = useState(0);
  const sent = useRef(0);

  // @note { id: 'acme' } is a new object on every render, even though its
  // contents never change. The dependency array compares by reference.
  // @annotate:closure New identity every render | Any state change in this component, even one that has nothing to do with the API, builds a new object and so counts as a changed dependency.
  const org = fixed ? STABLE_ORG : { id: 'acme' };

  // @note Each effect run is one more call to the backend. The number on screen
  // is read during render, so it shows the count from before this run.
  // @annotate:side-effect One call per render | Unrelated re-renders (a badge count, a timer, typing) each send another API call. One user with a busy page can send many, and every open dashboard does the same.
  useEffect(() => {
    sent.current += 1;
    callApi();
  }, [org]);

  return (
    <div>
      <p>
        API calls sent: <span id="sent">{sent.current}</span>
      </p>
      <button id="bump" onClick={() => setBumps((n) => n + 1)}>
        unrelated update
      </button>
      <button id="fix" onClick={() => setFixed(true)}>
        use a stable object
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
  click('#bump'); // unrelated state: still re-runs the effect
  await tick(100);
  click('#bump');
  await tick(100);
  click('#fix'); // the object now keeps one identity
  await tick(100);
  click('#bump'); // no new call
  await tick(100);
  click('#bump');
  await tick(100);
};
