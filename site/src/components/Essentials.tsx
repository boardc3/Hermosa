import { ArrowUpRight } from 'lucide-react';
import './Essentials.css';

const essentials = [
  {
    kind: 'Breakfast · Coffee',
    name: 'Ernest Coffee',
    blurb: 'Uptown’s ceremonial cortado and a bowl of bright, citrus-heavy yogurt.',
    distance: '3 min drive',
    image: '/images/courtyard.jpg',
  },
  {
    kind: 'Kitchen · Market',
    name: 'Jensen’s Foods',
    blurb: 'Full market for private chef–level groceries, curated wines, and day-of provisions.',
    distance: '5 min drive',
    image: '/images/kitchen-2.jpg',
  },
  {
    kind: 'Dining · Destination',
    name: 'Workshop Kitchen + Bar',
    blurb: 'James Beard–nominated design. A tasting menu that changes with the desert.',
    distance: '8 min walk',
    image: '/images/great-room-3.jpg',
  },
  {
    kind: 'Wellness · Spa',
    name: 'Estrella at the Kimpton',
    blurb: 'Indoor-outdoor treatment rooms in pink adobe. The lavender steam is legendary.',
    distance: '4 min drive',
    image: '/images/pool-sunset-2.jpg',
  },
];

export function Essentials() {
  return (
    <section className="section essentials">
      <div className="container">
        <header className="essentials__header">
          <span className="eyebrow">Curator's Picks</span>
          <h3 className="display essentials__title">Local Essentials</h3>
        </header>

        <div className="essentials__grid">
          {essentials.map((e) => (
            <article key={e.name} className="ess-card">
              <div className="ess-card__image">
                <img src={e.image} alt={e.name} loading="lazy" />
                <span className="ess-card__kind eyebrow">{e.kind}</span>
              </div>
              <div className="ess-card__body">
                <h4 className="display ess-card__name">{e.name}</h4>
                <p>{e.blurb}</p>
                <span className="ess-card__meta">
                  {e.distance}
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
