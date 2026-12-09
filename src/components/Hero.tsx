import { CalendarCheck, Phone } from 'lucide-react';
import { CLINIC, IMAGES } from '@/config/clinic';

const BADGES = ['BHMS (Pb)', '21+ Years Experience', 'Ludhiana'];

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-header overflow-hidden bg-warm-white pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-plum-200 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-plum-500">
            Welcome to Singh Homeopathic Clinic
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.15] text-plum-700 sm:text-5xl xl:text-6xl">
            Thoughtful Care.
            <span className="block italic text-rose-400">A Calmer Approach.</span>
          </h1>
          <p className="mt-5 text-lg font-medium text-plum-600">
            Personalized Homeopathic Consultation with {CLINIC.doctor}.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-charcoal/70 lg:mx-0">
            Discover a patient-focused approach to homeopathic consultation in Ludhiana, backed by
            over 21 years of professional experience.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#appointment"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum-700 px-7 py-3.5 text-sm font-semibold text-warm-white shadow-soft transition-all hover:bg-plum-600 hover:shadow-lifted sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </a>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-plum-300 bg-white px-7 py-3.5 text-sm font-semibold text-plum-700 transition-all hover:bg-lilac-100 sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              Call Clinic
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-wider text-plum-400 lg:justify-start">
            {BADGES.map((badge, i) => (
              <li key={badge} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-rose-400" />}
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 sm:max-w-lg lg:max-w-none" aria-hidden>
          <div className="pointer-events-none absolute -left-10 top-8 h-40 w-40 rounded-full bg-lilac-200/70 blur-2xl" />
          <div className="pointer-events-none absolute -right-6 bottom-10 h-48 w-48 rounded-full bg-rose-200/50 blur-2xl" />

          <div className="relative z-10 mt-8 overflow-hidden rounded-4xl shadow-lifted">
            <img
              src={IMAGES.heroBottles}
              alt="Homeopathic medicine bottles arranged on a wooden shelf"
              loading="eager"
              className="h-64 w-full object-cover sm:h-72"
            />
          </div>
          <div className="relative z-20 overflow-hidden rounded-4xl shadow-lifted">
            <img
              src={IMAGES.heroConsult}
              alt="Physician consulting a patient during a clinic appointment"
              loading="eager"
              className="h-64 w-full object-cover sm:h-72"
            />
          </div>
          <div className="relative z-30 col-span-2 -mt-6 flex items-stretch gap-4 px-4 sm:px-10">
            <div className="flex-1 overflow-hidden rounded-4xl shadow-lifted">
              <img
                src={IMAGES.heroGlobules}
                alt="White homeopathic globules photographed up close"
                loading="lazy"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
            <div className="flex-1 overflow-hidden rounded-4xl shadow-lifted">
              <img
                src={IMAGES.heroBotanical}
                alt="Fresh botanical leaves beside a bright wall"
                loading="lazy"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
          </div>
          <div className="absolute -bottom-4 left-6 z-40 hidden rotate-3 rounded-2xl bg-white px-5 py-3 shadow-lifted sm:block">
            <p className="font-display text-sm italic text-plum-600">Care, calmly considered.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
