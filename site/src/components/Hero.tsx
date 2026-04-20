import { ArrowRight, MapPin } from 'lucide-react';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__media">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero__scrim" />
      </div>

      <div className="hero__content container">
        <div className="hero__meta">
          <span className="eyebrow eyebrow--light">Old Las Palmas · Palm Springs</span>
          <span className="hero__sep" />
          <span className="hero__address">
            <MapPin size={12} strokeWidth={1.5} />
            448 Hermosa Place
          </span>
        </div>

        <h1 className="hero__title display">
          <span>Palm Springs,</span>
          <span className="hero__title-italic serif-italic">Heritage Redefined.</span>
        </h1>

        <p className="hero__lede lede">
          A meticulously restored 1949 hacienda, reimagined for those who move
          between decades with the same ease as they move between rooms.
        </p>

        <div className="hero__actions">
          <a href="#inquire" className="btn btn--primary">
            Begin Your Stay <ArrowRight size={14} strokeWidth={1.5} />
          </a>
          <a href="#the-house" className="btn btn--ghost">
            Tour the House
          </a>
        </div>

        <div className="hero__stats">
          <div>
            <span className="hero__stat-n display">4</span>
            <span className="hero__stat-l eyebrow eyebrow--light">Bedrooms</span>
          </div>
          <div>
            <span className="hero__stat-n display">4.5</span>
            <span className="hero__stat-l eyebrow eyebrow--light">Baths</span>
          </div>
          <div>
            <span className="hero__stat-n display">4,200</span>
            <span className="hero__stat-l eyebrow eyebrow--light">Sq. Ft.</span>
          </div>
          <div>
            <span className="hero__stat-n display">1949</span>
            <span className="hero__stat-l eyebrow eyebrow--light">Est.</span>
          </div>
        </div>
      </div>

      <a href="#the-house" className="hero__scroll" aria-label="Scroll to explore">
        <span className="eyebrow eyebrow--light">Scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
