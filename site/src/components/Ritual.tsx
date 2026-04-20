import { Sunrise, Coffee, Sun, Moon } from 'lucide-react';
import './Ritual.css';

const moments = [
  { icon: Sunrise, time: '5:42 AM', title: 'The first light', body: 'A thin band of gold slides down San Jacinto into the courtyard fig.' },
  { icon: Coffee,  time: '7:15 AM', title: 'Coffee in the olive grove', body: 'A cortado on the east patio before the neighborhood wakes.' },
  { icon: Sun,     time: '4:30 PM', title: 'Pool hour', body: 'The stucco walls warm the water two degrees above the forecast.' },
  { icon: Moon,    time: '9:00 PM', title: 'The quiet', body: 'Old Las Palmas enforces no amplified sound after dusk. We are quite grateful.' },
];

export function Ritual() {
  return (
    <section className="section ritual" id="journal">
      <div className="container ritual__inner">
        <div className="ritual__lead">
          <span className="eyebrow">The Ritual of the Stroll</span>
          <hr className="hairline" />
          <h3 className="display ritual__title">
            A day at the house,{' '}
            <span className="serif-italic">in four moments.</span>
          </h3>
          <p className="body-text">
            You don't have to do anything. But the house has a rhythm, set by
            the sun, and by seven decades of residents who found that following
            it produces the best possible version of a day.
          </p>
        </div>

        <div className="ritual__img">
          <img src="/images/pool-dusk.jpg" alt="Pool at dusk" loading="lazy" />
        </div>

        <ol className="ritual__timeline">
          {moments.map((m, i) => (
            <li key={m.title} className="ritual__moment" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="ritual__moment-head">
                <m.icon size={16} strokeWidth={1.25} />
                <span className="eyebrow">{m.time}</span>
              </div>
              <h4 className="display ritual__moment-title">{m.title}</h4>
              <p>{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
