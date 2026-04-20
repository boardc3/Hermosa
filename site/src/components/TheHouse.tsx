import './TheHouse.css';

export function TheHouse() {
  return (
    <>
      <section className="section house">
        <div className="container house__inner">
          <div className="house__hero">
            <img src="/images/mountains-overview.jpg" alt="The house against the Santa Rosa mountains" loading="lazy" />
            <div className="house__hero-tag">
              <span className="eyebrow eyebrow--light">The House</span>
              <h2 className="display serif-italic house__hero-title">
                Heritage<br />Reimagined.
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight house-dialogue">
        <div className="container house-dialogue__inner">
          <div className="house-dialogue__copy">
            <span className="eyebrow">A Dialogue Between Eras</span>
            <hr className="hairline" />
            <h3 className="display house-dialogue__title">
              The restoration was a{' '}
              <span className="serif-italic">conversation</span>
              {' '}between what was, and what endures.
            </h3>
            <p className="body-text">
              Spanish Colonial Revival is a style written in three languages:
              Moorish ironwork, Andalusian plaster, and the quiet honesty of
              adobe. We listened to each of them. What could stay, stayed. What
              had failed was replaced by hand, using the same tools and tempers
              the original builders might have preferred.
            </p>
            <p className="body-text">
              The original saltillo floors were lifted, cleaned, and set back
              down. The walnut beams were dry-brushed. The stucco — tinted with
              the iron-rich clays of the Coachella floor — was hand-troweled in
              long, weatherless afternoons.
            </p>
          </div>
          <div className="house-dialogue__images">
            <div className="house-dialogue__img house-dialogue__img--one">
              <img src="/images/entry-door.jpg" alt="Walnut entry door" loading="lazy" />
              <span className="eyebrow house-dialogue__img-label">The entry</span>
            </div>
            <div className="house-dialogue__img house-dialogue__img--two">
              <img src="/images/courtyard-detail.jpg" alt="Courtyard detail" loading="lazy" />
              <span className="eyebrow house-dialogue__img-label">Courtyard</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section great-room-section">
        <div className="container great-room-section__inner">
          <div className="great-room-section__lead">
            <span className="eyebrow">The Great Room</span>
            <hr className="hairline" />
            <h3 className="display great-room-section__title">
              Where mornings slow,{' '}
              <span className="serif-italic">and evenings linger.</span>
            </h3>
          </div>

          <div className="great-room-section__grid">
            <div className="great-room-section__img great-room-section__img--main">
              <img src="/images/great-room.jpg" alt="The great room, afternoon light" loading="lazy" />
            </div>
            <div className="great-room-section__side">
              <div className="great-room-section__img">
                <img src="/images/fireplace-dining.jpg" alt="Fireplace and dining" loading="lazy" />
              </div>
              <div className="great-room-section__quote">
                <span className="serif-italic">“Pure</span>
                <span className="serif-italic">Serenity.”</span>
                <span className="eyebrow great-room-section__quote-cite">— Guest, Spring 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
