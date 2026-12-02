// Named sections shown on the landing page and in the breadcrumb. An example opts in with
// `// @category <id>` in its header. Everything else is grouped by hook name.
// Keep ids in sync with SECTION_IDS in scripts/check-examples.mjs.
export interface Section {
  id: string;
  label: string;
  blurb: string;
  /** Example ids in teaching order. The section is then shown as one ordered list, not grouped by hook. */
  ordered?: string[];
}

export const SECTIONS: Section[] = [
  {
    id: 'walk-in-the-park',
    label: 'Walk in the Park',
    blurb: 'New to hooks? One hook at a time, nothing going wrong, in plain words. Go top to bottom.',
    ordered: [
      'usestate-counter',
      'useeffect-after-render',
      'useeffect-when-it-runs',
      'useref-dom-ref',
      'usereducer-counter',
      'usecontext-theme',
      'usememo-remember-result',
      'usecallback-keep-function',
    ],
  },
  {
    id: 'in-the-wild',
    label: 'In the Wild',
    blurb: 'Bugs real teams hit and wrote about, rebuilt small enough to step through. Each links to its source.',
  },
];

export const sectionOf = (category: string) => SECTIONS.find((s) => s.id === category);

// Everything without a section tag is a per-hook example. It is the third top-level group.
export const BY_HOOK: Section = {
  id: 'by-hook',
  label: 'By hook',
  blurb: 'The classic gotchas, one hook at a time: batching, stale closures, fetch races and more.',
};

/** The top-level groups, in the order the site shows them. */
export const BROWSE_GROUPS: Section[] = [
  ...SECTIONS.filter((s) => s.id === 'walk-in-the-park'),
  BY_HOOK,
  ...SECTIONS.filter((s) => s.id !== 'walk-in-the-park'),
];

/** The top-level group an example belongs to, from its category. */
export const groupOf = (category: string): Section => sectionOf(category) ?? BY_HOOK;

/** Display name for a category: its group's label. */
export const categoryLabel = (category: string) => groupOf(category).label;

/** Position of an example in its section's teaching order. Unlisted examples sort after listed ones. */
export const sectionRank = (category: string, id: string) => {
  const i = sectionOf(category)?.ordered?.indexOf(id) ?? -1;
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};
