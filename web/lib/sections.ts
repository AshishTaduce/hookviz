// Named sections shown on the landing page and in the breadcrumb. An example opts in with
// `// @category <id>` in its header. Everything else is grouped by hook name.
// Keep ids in sync with SECTION_IDS in scripts/check-examples.mjs.
export interface Section {
  id: string;
  label: string;
  blurb: string;
}

export const SECTIONS: Section[] = [
  {
    id: 'walk-in-the-park',
    label: 'Walk in the Park',
    blurb: 'New to hooks? One hook at a time, nothing going wrong, in plain words.',
  },
  {
    id: 'in-the-wild',
    label: 'In the Wild',
    blurb: 'Bugs real teams hit and wrote about, rebuilt small enough to step through. Each links to its source.',
  },
];

export const sectionOf = (category: string) => SECTIONS.find((s) => s.id === category);

/** Display name for a category: a section's label, or the hook slug as is. */
export const categoryLabel = (category: string) => sectionOf(category)?.label ?? category;
