import { Bed, Flame, Trees, ChefHat, Droplets, Sun, Sparkle, Waves } from 'lucide-react';
import './Curated.css';

const luxuries = [
  { icon: Bed,      title: 'Four suites, each private', body: 'Primary with claw-foot soaking tub and private garden.' },
  { icon: ChefHat,  title: 'Chef’s kitchen',            body: 'La Cornue range, Wolf ovens, two dishwashers, pantry stocked on arrival.' },
  { icon: Waves,    title: 'Heated saltwater pool',     body: '40-ft pool and attached spa, maintained daily.' },
  { icon: Flame,    title: 'Three fireplaces',          body: 'Great-room, primary suite, and covered outdoor casita.' },
  { icon: Trees,    title: 'Mature olive grove',        body: 'Original 1949 plantings, kept by the same gardener for thirty years.' },
  { icon: Droplets, title: 'Outdoor shower & steam',    body: 'Adobe-walled rinsing garden off the pool deck.' },
  { icon: Sun,      title: 'Private rooftop deck',      body: 'Unobstructed views to San Jacinto and the Coachella valley.' },
  { icon: Sparkle,  title: 'Concierge on call',         body: 'Groceries, private chef, reservations, spa at the door.' },
];

export function Curated() {
  return (
    <section className="section curated">
      <div className="container">
        <header className="curated__header reveal-on-scroll">
          <span className="eyebrow">Curated Luxuries</span>
          <hr className="hairline hairline--center" />
          <h3 className="display curated__title">
            The list is short. The{' '}
            <span className="serif-italic">standard,</span>
            {' '}exacting.
          </h3>
        </header>

        <div className="curated__grid reveal-on-scroll">
          {luxuries.map((l) => (
            <article key={l.title} className="lux">
              <l.icon size={22} strokeWidth={1.25} />
              <div>
                <h4 className="lux__title display">{l.title}</h4>
                <p className="lux__body">{l.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
