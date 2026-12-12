import { useMemo, useRef, useState } from 'react';
import { gallery } from '../data/gallery';
import mark from '../assets/logo-mark.png';
import GalleryTile from './GalleryTile';
import Lightbox from './ui/Lightbox';

export default function ActionGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const returnFocusRef = useRef(null);

  const lightboxItems = useMemo(
    () =>
      gallery.map((g) => ({
        src: g.file,
        alt: g.alt,
        caption: g.caption,
        event: g.event,
      })),
    []
  );

  const handleOpen = (idx, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setLightboxIndex(idx);
  };

  return (
    <section className="ag-sec" id="gallery" aria-labelledby="gallery-h">
      <div className="ag-skew ag-skew--top" aria-hidden="true" />
      <div className="ag-glow" aria-hidden="true" />
      <img className="ag-watermark" src={mark} alt="" aria-hidden="true" />

      <div className="container ag-in">
        <header className="ag-head">
          <span className="ag-eyebrow">LEARNING BEYOND THE CLASSROOM</span>
          <h2 id="gallery-h">Yantrix in Action</h2>
          <p>Workshops, placement-preparation sessions and interactive training with students and colleges.</p>
        </header>

        <div className="ag-grid">
          {gallery.map((item, idx) => (
            <GalleryTile key={item.id} item={item} index={idx} onOpen={handleOpen} />
          ))}
        </div>
      </div>

      <div className="ag-skew ag-skew--bottom" aria-hidden="true" />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        returnFocusRef={returnFocusRef}
        ariaLabel="Yantrix in Action photo viewer"
      />
    </section>
  );
}
