import { GraduationCap, MapPin, CalendarClock } from 'lucide-react';
import { CLINIC, IMAGES } from '@/config/clinic';

const FACTS = [
  { icon: GraduationCap, label: 'Qualification', value: CLINIC.qualification },
  { icon: CalendarClock, label: 'Experience', value: CLINIC.experience },
  { icon: MapPin, label: 'Location', value: 'Model Gram, Ludhiana' },
];

export default function AboutDoctor() {
  return (
    <section id="about" className="scroll-mt-header bg-lilac-200 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-4xl border border-plum-300/50" />
          <img
            src={IMAGES.doctorPortrait}
            alt="Portrait of a physician in a white coat — placeholder image until Dr. Devinder Singh's photograph is available"
            loading="lazy"
            className="relative w-full rounded-4xl object-cover shadow-lifted"
          />
          <p className="mt-3 text-center text-xs text-plum-400">
            Representative photograph — Dr. Singh's own portrait will replace this image.
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            About the Doctor
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]">
            Meet {CLINIC.doctor}
          </h2>
          <div aria-hidden className="mt-5 h-px w-16 bg-rose-400" />
          <p className="mt-6 text-base leading-[1.7] text-charcoal/80 sm:text-lg">
            {CLINIC.doctor} is a qualified BHMS Homeopathic Physician practising in Model Gram,
            Ludhiana. With over 21 years of experience, he provides personalized homeopathic
            consultation with attention to individual patient needs.
          </p>

          <dl className="mt-8 space-y-4">
            {FACTS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-soft"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lilac-200 text-plum-500">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-plum-400">
                    {label}
                  </dt>
                  <dd className="text-sm font-semibold text-plum-700">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
