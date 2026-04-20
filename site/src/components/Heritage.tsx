import './Heritage.css';

export function Heritage() {
  return (
    <section id="the-house" className="section heritage">
      <div className="container heritage__inner">
        <div className="heritage__copy reveal-on-scroll">
          <span className="eyebrow">Old Hollywood Heritage in Old Las Palmas</span>
          <hr className="hairline" />
          <h2 className="display heritage__title">
            A hacienda{' '}
            <span className="serif-italic">reimagined</span>
            {' '}for the slow luxury
            {' '}of a new decade.
          </h2>
          <p className="body-text">
            Built in 1949 and kept in the hands of two stewards over seventy-six
            years, 448 Hermosa Place sits on a third of an acre in the quiet
            heart of Old Las Palmas — the neighborhood that shaped Palm Springs'
            mid-century reputation. Every surface has been returned, element by
            element, to a standard the original architects would recognize:
            hand-troweled stucco, reclaimed saltillo, forged iron, solid walnut.
          </p>
          <p className="body-text">
            The result is a house that behaves less like a rental and more
            like a private residence loaned, briefly, to people who know the
            difference.
          </p>
          <div className="heritage__meta">
            <div>
              <span className="eyebrow">Year Restored</span>
              <span className="heritage__meta-n display">2024</span>
            </div>
            <div>
              <span className="eyebrow">Lot Size</span>
              <span className="heritage__meta-n display">0.34 acres</span>
            </div>
            <div>
              <span className="eyebrow">Sleeps</span>
              <span className="heritage__meta-n display">Eight</span>
            </div>
          </div>
        </div>

        <div className="heritage__media reveal-on-scroll">
          <div className="heritage__img-wrap heritage__img-wrap--lg">
            <img src="/images/exterior-aerial.jpg" alt="448 Hermosa Place with mountain backdrop" loading="lazy" />
            <div className="heritage__tag">
              <span className="serif-italic">No. 448</span>
              <span>Hermosa Place</span>
            </div>
          </div>
          <div className="heritage__img-wrap heritage__img-wrap--sm">
            <img src="/images/entry-door.jpg" alt="Hand-carved walnut entry door" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
