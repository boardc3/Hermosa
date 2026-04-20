import { useState } from 'react';
import { X } from 'lucide-react';
import './Gallery.css';

type Shot = { src: string; caption: string; size: 'tall' | 'wide' | 'square' };

const shots: Shot[] = [
  { src: '/images/great-room.jpg',        caption: 'The Great Room at dusk',    size: 'wide' },
  { src: '/images/pool-sunset.jpg',       caption: 'Pool, last light',          size: 'square' },
  { src: '/images/kitchen.jpg',           caption: 'Chef’s kitchen, azulejo backsplash', size: 'tall' },
  { src: '/images/outdoor-lounge-night.jpg', caption: 'Starlit outdoor lounge', size: 'wide' },
  { src: '/images/fireplace-dining.jpg',  caption: 'The dining hall',           size: 'square' },
  { src: '/images/courtyard-detail.jpg',  caption: 'Courtyard, midday',         size: 'tall' },
];

export function Gallery() {
  const [active, setActive] = useState<Shot | null>(null);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <header className="gallery__header reveal-on-scroll">
          <span className="eyebrow">The Art of Desert Living</span>
          <h2 className="display gallery__title">
            Six frames,{' '}
            <span className="serif-italic">one afternoon.</span>
          </h2>
        </header>

        <div className="gallery__grid reveal-on-scroll">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              className={`gallery__item gallery__item--${shot.size}`}
              onClick={() => setActive(shot)}
              style={{ animationDelay: `${i * 80}ms` }}
              aria-label={`Open photograph: ${shot.caption}`}
            >
              <img src={shot.src} alt={shot.caption} loading="lazy" />
              <span className="gallery__caption">
                <span className="serif-italic">{shot.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="gallery__lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <button className="gallery__close" onClick={() => setActive(null)} aria-label="Close">
            <X size={24} strokeWidth={1.25} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.caption} />
            <figcaption className="serif-italic">{active.caption}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
