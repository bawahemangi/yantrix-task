// MoU posters published by Yantrix. Names and locations are exactly as printed on the posters. // VERIFY WITH YANTRIX
// Do not add dates or "ongoing partnership" wording unless Yantrix supplies them.
const p = (f) => new URL(`../assets/photos/${f}`, import.meta.url).href;
export const mous = [
  { id: 'jspm-rscoe', poster: p('mou-jspm-rscoe.webp'), name: "JSPM's Rajarshi Shahu College of Engineering", detail: 'Polytechnic, Tathawade, Pune', alt: 'Yantrix Technology and JSPM Rajarshi Shahu College of Engineering sign a Memorandum of Understanding' },
  { id: 'jims',       poster: p('mou-jims.webp'),       name: 'Jaywant Institute of Management Studies (JIMS)', detail: 'JSPM group institute', alt: 'Yantrix Technology and JIMS sign a Memorandum of Understanding' },
  { id: 'pdea',       poster: p('mou-pdea.webp'),       name: "PDEA's College of Engineering", detail: 'Manjari Bk., Hadapsar, Pune', alt: 'Yantrix Technology and PDEA College of Engineering sign a Memorandum of Understanding' },
];
