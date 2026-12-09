import { useEffect, useState } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Doctor', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Approach', href: '#approach' },
  { label: 'Appointment', href: '#appointment' },
  { label: 'Google Profile', href: '#google-profile' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-warm-white/95 shadow-soft backdrop-blur-md'
          : 'bg-warm-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-plum-700 font-display text-lg font-semibold text-warm-white">
            S
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-wide text-plum-700 sm:text-lg">
              SINGH HOMEOPATHIC
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
              Clinic · Ludhiana
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-plum-700 transition-colors hover:text-rose-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#appointment"
            className="hidden items-center gap-2 rounded-full bg-plum-700 px-5 py-2.5 text-sm font-semibold text-warm-white shadow-soft transition-all hover:bg-plum-600 hover:shadow-lifted sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Appointment
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-plum-200 bg-white text-plum-700 transition-colors hover:bg-lilac-100 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-plum-100 bg-warm-white px-4 pb-6 pt-3 shadow-lifted lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-plum-700 transition-colors hover:bg-lilac-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-3">
            <a
              href="#appointment"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-plum-700 px-5 py-3 text-sm font-semibold text-warm-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </a>
            <a
              href={CLINIC.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-plum-300 px-5 py-3 text-sm font-semibold text-plum-700"
            >
              <Phone className="h-4 w-4" />
              Call {CLINIC.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
