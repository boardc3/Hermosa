import { useState } from 'react';
import { ArrowRight, Check, Mail, Phone, Calendar, Users, Sparkle } from 'lucide-react';
import './Contact.css';

const highlights = [
  { icon: Calendar, title: 'Flexible Arrival',  body: 'Private check-in with the property manager. Any time after 2pm.' },
  { icon: Users,    title: 'Intimate Groups',   body: 'Built for eight. Larger gatherings by arrangement, with proper notice.' },
  { icon: Sparkle,  title: 'Concierge Included', body: 'Groceries, transport, reservations, massages. Let us take the list.' },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <section id="inquire" className="section contact">
      <div className="container contact__inner reveal-on-scroll">
        <div className="contact__form-wrap">
          <span className="eyebrow">Begin Your Journey</span>
          <hr className="hairline" />
          <h3 className="display contact__title">
            Personal{' '}
            <span className="serif-italic">Concierge Request</span>
          </h3>
          <p className="contact__lede">
            Share a little about your dates and your party, and our property
            manager will reply personally within 24 hours.
          </p>

          <form className="contact__form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="arrive">Arrival</label>
                <input id="arrive" name="arrive" type="date" />
              </div>
              <div className="field">
                <label htmlFor="depart">Departure</label>
                <input id="depart" name="depart" type="date" />
              </div>
              <div className="field">
                <label htmlFor="guests">Guests</label>
                <input id="guests" name="guests" type="number" min={1} max={10} defaultValue={4} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="notes">The shape of your stay</label>
              <textarea id="notes" name="notes" rows={4} placeholder="Anniversary, retreat, film shoot, four friends with no agenda…" />
            </div>

            <button type="submit" className={`btn btn--primary contact__submit ${sent ? 'is-sent' : ''}`} disabled={sent}>
              {sent ? <><Check size={14} strokeWidth={2} /> Request Received</> : <>Submit Request <ArrowRight size={14} strokeWidth={1.5} /></>}
            </button>

            <p className="contact__fine">
              Or reach us directly — <a href="mailto:stay@hermosaplace.com">stay@hermosaplace.com</a> · <a href="tel:+17605550000">760-555-0000</a>
            </p>
          </form>
        </div>

        <aside className="contact__side">
          <div className="contact__image">
            <img src="/images/pool-sunset-2.jpg" alt="Pool at sunset" loading="lazy" />
          </div>

          <ul className="contact__highlights">
            {highlights.map((h) => (
              <li key={h.title}>
                <h.icon size={18} strokeWidth={1.25} />
                <div>
                  <h5 className="display">{h.title}</h5>
                  <p>{h.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="contact__direct">
            <span className="eyebrow">Speak With Us Directly</span>
            <div>
              <a href="mailto:stay@hermosaplace.com"><Mail size={14} strokeWidth={1.5} /> stay@hermosaplace.com</a>
              <a href="tel:+17605550000"><Phone size={14} strokeWidth={1.5} /> 760 · 555 · 0000</a>
            </div>
          </div>

          <blockquote className="contact__quote">
            <span className="serif-italic">“Luxury is not a place, but a state of being — curated through intentional care.”</span>
            <cite>— The Hermosa Standard</cite>
          </blockquote>
        </aside>
      </div>
    </section>
  );
}
