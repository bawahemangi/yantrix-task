import { useMemo, useRef, useState } from 'react';
import { mous } from '../data/mous';
import MouCard from './MouCard';
import Lightbox from './ui/Lightbox';
import Reveal from './ui/Reveal';

export default function MouSection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const returnFocusRef = useRef(null);

  const lightboxItems = useMemo(
    () =>
      mous.map((m) => ({
        src: m.poster,
        alt: m.alt,
        caption: m.name,
        event: m.detail,
      })),
    []
  );

  const handleOpen = (idx, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setLightboxIndex(idx);
  };

  return (
    <section className="mou-sec" id="mous" aria-labelledby="mous-h">
      <div className="mou-sec__angle" aria-hidden="true" />
      <div className="mou-sec__grid-bg" aria-hidden="true" />
      <div className="mou-sec__glow" aria-hidden="true" />

      <div className="container mou-sec__in">
        <Reveal>
          <header className="mou-head">
            <span className="mou-eyebrow">ACADEMIC COLLABORATION</span>
            <h2 id="mous-h">Building Stronger Connections With Academia</h2>
            <p>Yantrix has signed Memorandums of Understanding with partner institutions in Pune.</p>
          </header>
        </Reveal>

        <div className="mou-grid">
          {mous.map((item, idx) => (
            <MouCard key={item.id} item={item} index={idx} onOpen={handleOpen} />
          ))}
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        returnFocusRef={returnFocusRef}
        ariaLabel="MoU poster viewer"
      />
    </section>
  );
}
