import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-header bg-plum-700 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl leading-tight text-warm-white sm:text-4xl lg:text-5xl">
          We Would Be Happy to Hear From You
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-warm-white/70">
          Call, visit, or send a request — the clinic will respond during consultation hours.
        </p>

        <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
          <a
            href={CLINIC.phoneHref}
            className="group rounded-3xl bg-plum-600/60 p-7 transition-colors hover:bg-plum-600"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-white/10 text-rose-300">
              <Phone className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-warm-white/60">
              Phone
            </h3>
            <p className="mt-1.5 font-semibold text-warm-white group-hover:text-rose-300">
              {CLINIC.phoneDisplay}
            </p>
          </a>

          <div className="rounded-3xl bg-plum-600/60 p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-white/10 text-rose-300">
              <MapPin className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-warm-white/60">
              Address
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-warm-white/90">{CLINIC.addressFull}</p>
          </div>

          <div className="rounded-3xl bg-plum-600/60 p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-white/10 text-rose-300">
              <Clock className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-warm-white/60">
              Consultation Hours
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-warm-white/90">
              {CLINIC.timings.weekdays}: {CLINIC.timings.morning} & {CLINIC.timings.evening}
              <br />
              Sunday: {CLINIC.timings.sunday}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={CLINIC.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-warm-white px-7 py-3.5 text-sm font-semibold text-plum-700 transition-colors hover:bg-lilac-200"
          >
            <Phone className="h-4 w-4" />
            Call Clinic
          </a>
          <a
            href={CLINIC.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-white/40 px-7 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-warm-white/10"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
