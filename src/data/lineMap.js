import { courses } from './courses';

// Data-driven geometry for "The Yantrix Line" interactive transit map.
// Add a new course by adding a style entry below; paths are computed automatically with 45-degree bends.

export const interchangeStations = [
  { id: 'learn', label: 'Learn', x: 360, y: 180 },
  { id: 'build', label: 'Build', x: 455, y: 180 },
  { id: 'prepare', label: 'Prepare', x: 550, y: 180 },
  { id: 'launch', label: 'Career launch', x: 648, y: 180, isTerminal: true },
];

const lineStyles = {
  ds: { shortName: 'Data Science & AI', color: '#1d4ed8', dash: null },
  da: { shortName: 'Data Analytics', color: '#2563eb', dash: '10 6' },
  ba: { shortName: 'Business Analyst', color: '#0284c7', dash: '3 6' },
  cy: { shortName: 'Cybersecurity', color: '#0f172a', dash: null },
  es: { shortName: 'Embedded Systems', color: '#0891b2', dash: '12 5 3 5' },
  fs: { shortName: 'Full Stack Dev', color: '#3b82f6', dash: null },
  sp: { shortName: 'Placement Prep', color: '#1e40af', dash: '6 5' },
};

/**
 * Generates an SVG path using horizontal and 45-degree segments with smooth rounded corners
 * from terminal (x=14, y) into the shared interchange trunk (x=360..648, y=180).
 */
export function buildTransitPath(y) {
  const trunkY = 180;
  const mergeX = 360;
  const endX = 648;
  const dy = trunkY - y;

  if (Math.abs(dy) < 2) {
    return `M 14 ${y} L ${endX} ${trunkY}`;
  }

  const absDy = Math.abs(dy);
  const bendStartX = mergeX - 24 - absDy;
  const sign = dy > 0 ? 1 : -1;
  const r = 10;

  // Horizontal -> 45-deg diagonal -> horizontal into trunk
  return [
    `M 14 ${y}`,
    `L ${bendStartX - r} ${y}`,
    `Q ${bendStartX} ${y} ${bendStartX + r * 0.7} ${y + sign * r * 0.7}`,
    `L ${mergeX - 24 - r * 0.7} ${trunkY - sign * r * 0.7}`,
    `Q ${mergeX - 24} ${trunkY} ${mergeX - 24 + r} ${trunkY}`,
    `L ${endX} ${trunkY}`,
  ].join(' ');
}

const ySlots = [36, 84, 132, 180, 228, 276, 324];

export const transitLines = courses.map((course, idx) => {
  const y = ySlots[idx] ?? 180;
  const style = lineStyles[course.id] || {
    shortName: course.title,
    color: '#2563eb',
    dash: null,
  };

  return {
    ...course,
    shortName: style.shortName,
    color: style.color,
    dash: style.dash,
    y,
    path: buildTransitPath(y),
  };
});
