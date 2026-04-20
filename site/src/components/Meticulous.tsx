import { ArrowRight } from 'lucide-react';
import './Meticulous.css';

export function Meticulous() {
  return (
    <section className="section meticulous" aria-labelledby="meticulous-title">
      <div className="meticulous__bg" aria-hidden="true">
        <img src="/images/pool-sunset.jpg" alt="" />
      </div>
      <div className="meticulous__overlay" aria-hidden="true" />

      <div className="container meticulous__inner reveal-on-scroll">
        <span className="eyebrow eyebrow--light">Experience the Meticulous</span>
        <h3 id="meticulous-title" className="display meticulous__title">
          You don't{' '}
          <span className="serif-italic">rent</span>
          {' '}this house.<br />
          You are{' '}
          <span className="serif-italic">trusted</span>
          {' '}with it.
        </h3>
        <p className="meticulous__body">
          Reservations are limited and privately arranged. Every stay begins
          with a short conversation — about your dates, your people, and the
          shape of the week you have in mind.
        </p>
        <div className="meticulous__actions">
          <a href="#inquire" className="btn btn--primary">
            Request a Stay <ArrowRight size={14} strokeWidth={1.5} />
          </a>
          <a href="mailto:stay@hermosaplace.com" className="btn btn--ghost">stay@hermosaplace.com</a>
        </div>
      </div>
    </section>
  );
}
