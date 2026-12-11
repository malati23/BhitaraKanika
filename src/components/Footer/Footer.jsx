import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { NAV_LINKS, ROOMS_DATA, SITE_INFO } from '../../data/homestayData';
import { CONTAINER_CLASS } from '../../utils/uiClasses';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-cream-50/80 pt-14 sm:pt-[76px] border-t border-gold-400/25">
      <div
        className={`${CONTAINER_CLASS} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_0.9fr_1.15fr] gap-[30px] sm:gap-9 lg:gap-11 pb-14`}
      >
        <div>
          <Link to="/" className="inline-flex items-center gap-3 mb-[18px]">
            <span className="h-[50px] px-1.5 py-1 rounded-lg bg-cream-50/95 border border-gold-400/40 shrink-0 flex items-center justify-center">
              <img
                src={SITE_INFO.logo}
                alt={SITE_INFO.name}
                className="h-full w-auto object-contain"
              />
            </span>
            <div>
              <span className="block font-display text-[1.45rem] font-bold text-cream-50 leading-[1.1]">
                {SITE_INFO.name}
              </span>
              <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-gold-400 mt-[3px]">
                {SITE_INFO.tagline}
              </span>
            </div>
          </Link>

          <p className="text-[0.91rem] text-cream-50/72 mb-[22px] max-w-[340px]">
            An authentic forest-side eco-homestay near Dangamala Jetty and Bhitarkanika National
            Park—offering serene accommodation, home-cooked Odia cuisine, and guided mangrove
            adventures.
          </p>

          <div className="flex gap-2.5" aria-label="Social Media Links">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-10 h-10 rounded-full bg-cream-50/6 border border-gold-400/28 text-cream-50 flex items-center justify-center transition-all duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:-translate-y-0.5"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-10 h-10 rounded-full bg-cream-50/6 border border-gold-400/28 text-cream-50 flex items-center justify-center transition-all duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:-translate-y-0.5"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="w-10 h-10 rounded-full bg-cream-50/6 border border-gold-400/28 text-cream-50 flex items-center justify-center transition-all duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:-translate-y-0.5"
            >
              <Youtube size={18} />
            </a>
            <a
              href="https://wa.me/918328898151"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Reservations"
              title="WhatsApp"
              className="w-10 h-10 rounded-full bg-cream-50/6 border border-gold-400/28 text-cream-50 flex items-center justify-center transition-all duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-[1.35rem] text-gold-400 mb-[18px]">Explore</h3>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-[0.92rem] text-cream-50/78 transition-all duration-[220ms] hover:text-gold-400 hover:pl-1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/cancellation-policy"
                className="text-[0.92rem] text-cream-50/78 transition-all duration-[220ms] hover:text-gold-400 hover:pl-1"
              >
                Cancellation Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-[1.35rem] text-gold-400 mb-[18px]">Accommodations</h3>
          <ul className="flex flex-col gap-2.5">
            {ROOMS_DATA.map((room) => (
              <li key={room.id}>
                <Link
                  to="/rooms"
                  className="text-[0.92rem] text-cream-50/78 transition-all duration-[220ms] hover:text-gold-400 hover:pl-1"
                >
                  {room.name}
                  {room.priceNumeric ? ` — ${room.price}` : ''}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/#booking"
                className="text-[0.92rem] text-cream-50/78 transition-all duration-[220ms] hover:text-gold-400 hover:pl-1"
              >
                Group &amp; Safari Packages
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-[1.35rem] text-gold-400 mb-[18px]">
            Contact &amp; Location
          </h3>
          <ul className="flex flex-col gap-3.5">
            <li className="flex items-start gap-[11px] text-[0.9rem]">
              <MapPin size={17} className="text-gold-400 shrink-0 mt-[3px]" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </li>
            <li className="flex items-start gap-[11px] text-[0.9rem]">
              <Phone size={17} className="text-gold-400 shrink-0 mt-[3px]" aria-hidden="true" />
              <div className="flex flex-col gap-[3px]">
                {SITE_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="break-words transition-colors duration-[220ms] hover:text-gold-400"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/10 py-5 text-[0.84rem] text-cream-50/60">
        <div
          className={`${CONTAINER_CLASS} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 flex-wrap`}
        >
          <p>
            © {year} {SITE_INFO.name}. All rights reserved.
          </p>
          <p>
            Powered by{' '}
            <a
              href="https://briskodetechnology.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gold-400 font-semibold transition-colors duration-[220ms] hover:text-gold-200 hover:underline"
            >
              Briskode Technology Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
