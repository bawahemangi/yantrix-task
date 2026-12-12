// Real Yantrix photos supplied by the Yantrix team. Captions are deliberately neutral. // VERIFY WITH YANTRIX
// Venue names are used only where Yantrix's own post names the venue (the Godavari placement drive).
// Do NOT add a venue to the other photos until Yantrix confirms it.
// col/row = grid span on the 12-column desktop layout (row unit = 120px). See the layout notes in the prompt.
const p = (f) => new URL(`../assets/photos/${f}`, import.meta.url).href;
const GCOE = 'Placement Drive & Pre-Placement Session · Godavari College of Engineering, Jalgaon';

export const gallery = [
  { id: 'auditorium', file: p('gcoe-auditorium-session.webp'), w: 1600, h: 1200, col: 7, row: 3, caption: 'Pre-placement session in the college auditorium', event: GCOE, alt: 'A speaker addressing students in a college auditorium during a pre-placement session' },
  { id: 'lab',        file: p('gcoe-lab-test.webp'),        w: 1600, h: 1200, col: 5, row: 3, caption: 'Online assessment in the computer lab', event: GCOE, alt: 'Students taking an online assessment on laptops in a computer lab' },
  { id: 'trainer',    file: p('trainer-speaking.webp'),     w: 960,  h: 1280, col: 3, row: 4, caption: 'Trainer addressing students', event: '', alt: 'A Yantrix trainer speaking at a podium' },
  { id: 'hall',       file: p('seminar-hall-session.webp'), w: 1280, h: 960,  col: 5, row: 2, caption: 'Interactive seminar session', event: '', alt: 'A trainer speaking to students seated on both sides of a seminar hall' },
  { id: 'panel',      file: p('student-panel.webp'),        w: 1280, h: 960,  col: 5, row: 2, caption: 'Student discussion round', event: '', alt: 'Students seated in a row while a participant speaks into a microphone' },
  { id: 'collage',    file: p('placement-drive-collage.webp'), w: 1147, h: 1254, col: 4, row: 4, caption: 'Placement Drive & Pre-Placement Session', event: GCOE, alt: 'Yantrix poster for the placement drive at Godavari College of Engineering, Jalgaon' },
  { id: 'group',      file: p('small-group-session.webp'),  w: 1280, h: 960,  col: 6, row: 3, caption: 'Small-group discussion session', event: '', alt: 'A trainer and students around a conference table' },
  { id: 'circle',     file: p('student-session-hall.webp'), w: 1280, h: 960,  col: 6, row: 3, caption: 'Interactive student session', event: '', alt: 'Students seated in a circle while a participant speaks' },
];
