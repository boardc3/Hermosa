import { Mail, MapPin } from 'lucide-react';

const InstagramGlyph = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="serif-italic footer__brand-mark">The</span>
          <span className="footer__brand-name">HERMOSA</span>
          <span className="serif-italic footer__brand-mark">house</span>
          <p className="footer__tag">Palm Springs heritage, carefully kept.</p>
        </div>

        <nav className="footer__col" aria-label="Property">
          <h5 className="eyebrow">Property</h5>
          <a href="#the-house">The House</a>
          <a href="#amenities">Amenities</a>
          <a href="#gallery">Gallery</a>
          <a href="#journal">Journal</a>
        </nav>

        <nav className="footer__col" aria-label="Planning">
          <h5 className="eyebrow">Planning</h5>
          <a href="#neighborhood">Neighborhood</a>
          <a href="#inquire">Inquire</a>
          <a href="mailto:stay@hermosaplace.com">Press</a>
          <a href="mailto:stay@hermosaplace.com">Partnerships</a>
        </nav>

        <div className="footer__col">
          <h5 className="eyebrow">Legal</h5>
          <a href="#">Terms of Stay</a>
          <a href="#">Privacy</a>
          <a href="#">Licenses</a>
          <span className="footer__cert">CA STR · PS-448-2024</span>
        </div>

        <div className="footer__contact">
          <h5 className="eyebrow">Reach the House</h5>
          <a href="mailto:stay@hermosaplace.com"><Mail size={14} strokeWidth={1.5} /> stay@hermosaplace.com</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><InstagramGlyph /> @thehermosahouse</a>
          <a href="https://maps.google.com" target="_blank" rel="noreferrer"><MapPin size={14} strokeWidth={1.5} /> 448 Hermosa Place, Palm Springs</a>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {new Date().getFullYear()} 448 Hermosa Place · Palm Springs, California</span>
          <span className="footer__bar-note">Kept as an editorial rental since 2024.</span>
        </div>
      </div>
    </footer>
  );
}
