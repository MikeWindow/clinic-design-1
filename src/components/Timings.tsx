import { Moon, Phone, Sun } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

export default function Timings() {
  return (
    <section id="timings" className="scroll-mt-header bg-lilac-100 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Clinic Timings
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl">
            Clinic Hours
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-4xl bg-white p-8 shadow-soft">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lilac-200 text-plum-500">
              <Sun className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <h3 className="mt-5 font-display text-xl text-plum-700">{CLINIC.timings.weekdays}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between border-b border-plum-100 pb-3">
                <span className="text-charcoal/70">Morning</span>
                <span className="font-semibold text-plum-700">{CLINIC.timings.morning}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-charcoal/70">Evening</span>
                <span className="font-semibold text-plum-700">{CLINIC.timings.evening}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-4xl bg-plum-700 p-8 shadow-lifted">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-600 text-warm-white">
              <Moon className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <h3 className="mt-5 font-display text-xl text-warm-white">Sunday</h3>
            <p className="mt-4 text-2xl font-semibold tracking-wide text-rose-300">Closed</p>
            <p className="mt-3 text-sm leading-relaxed text-warm-white/70">
              The clinic remains closed on Sundays. We look forward to seeing you on a weekday.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={CLINIC.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-7 py-3.5 text-sm font-semibold text-warm-white shadow-soft transition-all hover:bg-plum-600 hover:shadow-lifted"
          >
            <Phone className="h-4 w-4" />
            Call Clinic
          </a>
        </div>
      </div>
    </section>
  );
}
