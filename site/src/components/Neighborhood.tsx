import { useMemo, useState } from 'react';
import { Compass, MapPin, Utensils, Palette, Leaf, Mountain, ShoppingBag, Wine } from 'lucide-react';
import { categoryMeta, hotspots } from '../data/hotspots';
import type { Category, Hotspot } from '../data/hotspots';
import './Neighborhood.css';

const categoryIcons: Record<Category, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  dining:    Utensils,
  culture:   Palette,
  wellness:  Leaf,
  outdoor:   Mountain,
  shopping:  ShoppingBag,
  nightlife: Wine,
};

const allCategories = Object.keys(categoryMeta) as Category[];

export function Neighborhood() {
  const [active, setActive] = useState<Set<Category>>(new Set(allCategories));
  const [hovered, setHovered] = useState<Hotspot | null>(null);
  const [selected, setSelected] = useState<Hotspot | null>(hotspots[0]);

  const visible = useMemo(
    () => hotspots.filter((h) => h.id === 'home' || active.has(h.category)),
    [active],
  );

  const toggle = (c: Category) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(c)) {
        next.delete(c);
        if (next.size === 0) return new Set(allCategories);
      } else {
        next.add(c);
      }
      return next;
    });
  };

  const focused = hovered ?? selected;

  return (
    <section id="neighborhood" className="section neighborhood">
      <div className="container">
        <header className="nb__header reveal-on-scroll">
          <div>
            <span className="eyebrow eyebrow--light">The Neighbors of Hermosa Place</span>
            <hr className="hairline" />
            <h2 className="display nb__title">
              Old Las Palmas,{' '}
              <span className="serif-italic">by compass.</span>
            </h2>
            <p className="nb__lede">
              A living map of the quiet, the curated, and the quietly celebrated —
              all within walking or a short drive of your door. Filter by what
              you feel like doing tonight.
            </p>
          </div>

          <div className="nb__filters">
            {allCategories.map((c) => {
              const Icon = categoryIcons[c];
              const isOn = active.has(c);
              return (
                <button
                  key={c}
                  className={`nb-chip ${isOn ? 'is-on' : ''}`}
                  onClick={() => toggle(c)}
                  style={{ '--chip-color': categoryMeta[c].color } as React.CSSProperties}
                  aria-pressed={isOn}
                >
                  <Icon size={14} strokeWidth={1.5} />
                  <span>{categoryMeta[c].label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="nb__layout reveal-on-scroll">
          <div className="nb__map-wrap">
            <MapCanvas
              visible={visible}
              focused={focused}
              onHover={setHovered}
              onSelect={setSelected}
            />
          </div>

          <aside className="nb__panel">
            {focused ? (
              <article className="nb-card">
                <span
                  className="nb-card__cat"
                  style={{ '--chip-color': categoryMeta[focused.category].color } as React.CSSProperties}
                >
                  <span className="nb-card__dot" />
                  {categoryMeta[focused.category].label}
                </span>

                <h3 className="display nb-card__title">{focused.name}</h3>

                <div className="nb-card__meta">
                  <span><MapPin size={12} strokeWidth={1.5} /> {focused.distance}</span>
                  {focused.tag && <span className="nb-card__tag">{focused.tag}</span>}
                </div>

                <p className="nb-card__body">{focused.blurb}</p>

                <hr className="hairline" />
                <p className="nb-card__hint">
                  <Compass size={12} strokeWidth={1.5} />
                  <span>
                    {focused.id === 'home'
                      ? 'Center of the map — your week starts here.'
                      : 'Hover another pin, or click to keep it open.'}
                  </span>
                </p>
              </article>
            ) : (
              <div className="nb-card nb-card--empty">
                <span className="eyebrow">Select a pin</span>
              </div>
            )}

            <ol className="nb__list">
              {visible
                .filter((h) => h.id !== 'home')
                .slice(0, 8)
                .map((h) => (
                  <li key={h.id}>
                    <button
                      className={`nb__list-btn ${focused?.id === h.id ? 'is-active' : ''}`}
                      onMouseEnter={() => setHovered(h)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => setSelected(h)}
                      style={{ '--chip-color': categoryMeta[h.category].color } as React.CSSProperties}
                    >
                      <span className="nb__list-dot" />
                      <span className="nb__list-name serif-italic">{h.name}</span>
                      <span className="nb__list-dist">{h.distance}</span>
                    </button>
                  </li>
                ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  The illustrated map canvas                                                 */
/* ========================================================================== */

type CanvasProps = {
  visible: Hotspot[];
  focused: Hotspot | null;
  onHover: (h: Hotspot | null) => void;
  onSelect: (h: Hotspot) => void;
};

function MapCanvas({ visible, focused, onHover, onSelect }: CanvasProps) {
  return (
    <div className="nb-map" role="img" aria-label="Interactive map of Old Las Palmas hotspots">
      <svg
        className="nb-map__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#efe2ca" />
            <stop offset="1" stopColor="#e7d6b9" />
          </linearGradient>
          <linearGradient id="nbMtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8c7257" />
            <stop offset="1" stopColor="#6b5642" />
          </linearGradient>
          <linearGradient id="nbMtn2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d6650" />
            <stop offset="1" stopColor="#5c4a38" />
          </linearGradient>
          <pattern id="nbGrid" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(26,22,19,0.06)" strokeWidth="0.1" />
          </pattern>
        </defs>

        <rect width="100" height="100" fill="url(#nbSky)" />
        <rect width="100" height="100" fill="url(#nbGrid)" />

        {/* Distant mountain silhouette — San Jacinto to the west */}
        <path
          d="M -5 38 L 6 22 L 14 30 L 20 18 L 28 28 L 36 20 L 46 32 L 52 26 L 62 36 L 74 28 L 86 40 L 100 30 L 110 45 L 110 -5 L -5 -5 Z"
          fill="url(#nbMtn)"
          opacity="0.85"
        />
        <path
          d="M -5 46 L 8 36 L 18 42 L 28 34 L 38 44 L 48 38 L 60 48 L 72 42 L 84 50 L 100 44 L 110 52 L 110 30 L -5 30 Z"
          fill="url(#nbMtn2)"
          opacity="0.5"
        />

        {/* Road grid — Palm Canyon (vertical), Alejo/Vista Chino (horizontal), etc. */}
        <g stroke="rgba(26,22,19,0.18)" strokeWidth="0.25" fill="none">
          <path d="M 50 0 L 50 100" />
          <path d="M 30 0 L 30 100" />
          <path d="M 70 0 L 70 100" />
          <path d="M 0 60 L 100 60" />
          <path d="M 0 80 L 100 80" />
          <path d="M 0 30 L 100 30" />
        </g>

        {/* Old Las Palmas district halo */}
        <ellipse cx="50" cy="40" rx="18" ry="13" fill="#c9a961" opacity="0.18" />
        <ellipse cx="50" cy="40" rx="12" ry="9" fill="#c9a961" opacity="0.22" />

        {/* Desert flecks (palm-tree glyphs) */}
        {[
          [18, 68], [22, 76], [72, 78], [84, 68], [14, 52], [88, 50], [24, 46],
          [78, 42], [38, 86], [62, 92], [10, 80], [40, 16], [66, 14], [90, 20],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`} opacity="0.55">
            <path d="M 0 0 L 0 -3" stroke="#6b7148" strokeWidth="0.25" />
            <path d="M 0 -3 C -1.2 -3.6 -1.6 -4.5 -1.6 -5.2" stroke="#6b7148" strokeWidth="0.25" fill="none" />
            <path d="M 0 -3 C  1.2 -3.6  1.6 -4.5  1.6 -5.2" stroke="#6b7148" strokeWidth="0.25" fill="none" />
            <path d="M 0 -3 C -1.8 -2.8 -2.6 -2.0 -3.0 -1.2" stroke="#6b7148" strokeWidth="0.25" fill="none" />
            <path d="M 0 -3 C  1.8 -2.8  2.6 -2.0  3.0 -1.2" stroke="#6b7148" strokeWidth="0.25" fill="none" />
          </g>
        ))}

        {/* Compass rose */}
        <g transform="translate(92 10)" opacity="0.65">
          <circle r="3.4" fill="none" stroke="rgba(26,22,19,0.4)" strokeWidth="0.2" />
          <path d="M 0 -3 L 0.6 0 L 0 3 L -0.6 0 Z" fill="#8a3a24" />
          <path d="M -3 0 L 0 0.6 L 3 0 L 0 -0.6 Z" fill="rgba(26,22,19,0.55)" />
          <text x="0" y="-4.2" textAnchor="middle" fontSize="2" fill="rgba(26,22,19,0.7)" fontFamily="Cormorant Garamond">N</text>
        </g>

        {/* Connecting line from home to focused pin */}
        {focused && focused.id !== 'home' && (
          <line
            x1={50}
            y1={40}
            x2={focused.x}
            y2={focused.y}
            stroke="#8a3a24"
            strokeWidth="0.25"
            strokeDasharray="0.8 0.7"
            opacity="0.65"
          />
        )}
      </svg>

      {/* Pins rendered as DOM for interactivity */}
      <div className="nb-map__pins">
        {visible.map((h) => {
          const isHome = h.id === 'home';
          const isFocused = focused?.id === h.id;
          const color = categoryMeta[h.category].color;
          return (
            <button
              key={h.id}
              className={`nb-pin ${isHome ? 'nb-pin--home' : ''} ${isFocused ? 'is-focused' : ''}`}
              style={{
                left: `${h.x}%`,
                top:  `${h.y}%`,
                '--pin-color': color,
              } as React.CSSProperties}
              onMouseEnter={() => onHover(h)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(h)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(h)}
              aria-label={`${h.name} — ${categoryMeta[h.category].label}`}
            >
              <span className="nb-pin__halo" />
              <span className="nb-pin__dot">
                {isHome && <span className="nb-pin__home">H</span>}
              </span>
              <span className="nb-pin__tip">
                <span className="serif-italic">{h.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="nb-map__legend">
        <span className="eyebrow">Old Las Palmas District</span>
        <span className="nb-map__scale">
          <span /> ¼ mile
        </span>
      </div>
    </div>
  );
}
