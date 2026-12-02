// @title useContext — share a value without passing it down
// @hook useContext
// @category walk-in-the-park
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext('light');

// @annotate:comment Reads the value from above | ThemedBox is given nothing by its parent. It asks React for the theme itself, with useContext. That saves passing the value through every component in between.
function ThemedBox() {
  // @note useContext looks upward for the nearest ThemeContext.Provider and returns the value it is holding.
  const theme = useContext(ThemeContext);
  return (
    <div id="box" style={{ background: theme === 'dark' ? '#1e1e1e' : '#ffffff', color: theme === 'dark' ? '#cccccc' : '#111111', padding: '8px' }}>
      {theme}
    </div>
  );
}

// @annotate:function-decl The one who holds the value | App keeps the theme and wraps the boxes in a Provider. Whatever is in value= is what every component inside can read.
export default function App() {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={theme}>
      <ThemedBox />
      <button id="toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        switch theme
      </button>
    </ThemeContext.Provider>
  );
}

export const scenario = async ({
  click,
  tick,
}: {
  click: (s: string) => void;
  tick: (ms?: number) => Promise<void>;
}) => {
  click('#toggle');
  await tick(100);
};
