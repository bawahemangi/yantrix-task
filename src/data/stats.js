// Single source of truth for "Yantrix in Numbers" stats & count-up timing.
// Change numbers, labels, durationMs, or staggerMs here.

export const statsMotionConfig = {
  durationMs: 1550,
  staggerMs: 120,
};

export const yantrixNumbers = [
  {
    id: 'founded',
    from: 1990,
    value: 2024,
    label: 'Founded',
    desc: 'A new-age IT training institute',
    icon: 'CalendarDays',
  },
  {
    id: 'courses',
    from: 0,
    value: 7,
    label: 'Career Courses',
    desc: 'Development, data, cybersecurity & embedded systems',
    icon: 'Layers',
  },
  {
    // VERIFY WITH YANTRIX: confirm 4677+ students placed figure
    id: 'placed',
    from: 0,
    value: 4677,
    suffix: '+',
    label: 'Students Placed',
    desc: 'Placed in IT roles after training with us',
    icon: 'Briefcase',
  },
  {
    id: 'batch',
    from: 15,
    to: 20,
    separator: '–',
    label: 'Students per Batch',
    desc: 'Small batches for personal attention',
    icon: 'Users',
  },
];
