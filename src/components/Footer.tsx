import { Phone } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About Doctor', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Approach', href: '#approach' },
  { label: 'Appointment', href: '#appointment' },
  { label: 'Google Profile', href: '#google-profile' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-plum-600/50 bg-plum-700 pb-28 pt-16 text-warm-white sm:pb-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-warm-white font-display text-lg font-semibold text-plum-700">
              S
            </span>
            <p className="font-display text-lg font-semibold leading-tight">
              Singh Homeopathic Clinic
            </p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-warm-white/70">
            Personalized homeopathic consultation in Ludhiana with {CLINIC.doctor}, {CLINIC.qualification}{' '}
            — over 21 years of patient-focused, considered care.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-300">
            Quick Links
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:block sm:space-y-0">
            {NAV.map((link) => (
              <li key={link.href} className="sm:mb-3">
                <a
                  href={link.href}
                  className="text-sm text-warm-white/80 transition-colors hover:text-rose-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-300">
            Reach Us
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-warm-white/80">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              <a href={CLINIC.phoneHref} className="transition-colors hover:text-rose-300">
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li className="leading-relaxed">{CLINIC.addressFull}</li>
            <li className="leading-relaxed">
              {CLINIC.timings.weekdays}: {CLINIC.timings.morning} & {CLINIC.timings.evening}
              <br />
              Sunday: {CLINIC.timings.sunday}
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-plum-600/50 px-4 pt-8 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-warm-white/50">
          © 2026 Singh Homeopathic Clinic. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
