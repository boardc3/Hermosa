import { Hammer, Sparkles, Hexagon, Leaf, Flame, Wine } from 'lucide-react';
import './Amenities.css';

const pillars = [
  {
    icon: Hammer,
    title: 'Meticulous Restoration',
    body: 'Every beam, tile, and fixture assessed and repaired by specialists in mid-century Spanish Revival. Zero shortcuts. Zero veneer.',
  },
  {
    icon: Sparkles,
    title: 'Heirloom Standard',
    body: 'Brass hardware cast locally. Walnut doors finished by hand. Limewashed walls that breathe with the desert.',
  },
  {
    icon: Hexagon,
    title: 'Curated Amenities',
    body: 'A chef’s kitchen stocked for you on arrival. Silk-thread linens. A library of desert-modern monographs. A record player that works.',
  },
];

const amenities = [
  { icon: Leaf,    label: 'Private Olive Garden' },
  { icon: Flame,   label: 'Outdoor Wood Fireplace' },
  { icon: Wine,    label: 'Reserve Wine Cellar' },
  { icon: Hexagon, label: 'Saltillo & Azulejo Detailing' },
];

export function Amenities() {
  return (
    <section id="amenities" className="section amenities">
      <div className="container">
        <div className="amenities__pillars">
          {pillars.map((p, i) => (
            <article key={p.title} className={`pillar pillar--${i}`}>
              <p.icon size={22} strokeWidth={1.25} />
              <h3 className="display pillar__title">{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>

        <div className="amenities__row">
          <div className="amenities__row-copy">
            <span className="eyebrow">Curated Amenities</span>
            <hr className="hairline" />
            <h3 className="display amenities__row-title">
              Every comfort,{' '}
              <span className="serif-italic">nothing ornamental.</span>
            </h3>
          </div>
          <div className="amenities__img">
            <img src="/images/courtyard.jpg" alt="Hand-troweled courtyard" loading="lazy" />
          </div>
        </div>

        <ul className="amenities__list">
          {amenities.map((a) => (
            <li key={a.label}>
              <a.icon size={18} strokeWidth={1.25} />
              <span>{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
