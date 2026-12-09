import { CalendarClock, GraduationCap, MapPin, UserCheck } from 'lucide-react';

const ITEMS = [
  { icon: CalendarClock, label: '21+ Years Experience' },
  { icon: GraduationCap, label: 'BHMS (Pb)' },
  { icon: UserCheck, label: 'Personalized Consultation' },
  { icon: MapPin, label: 'Ludhiana Clinic' },
];

export default function CredentialsStrip() {
  return (
    <section aria-label="Clinic credentials" className="border-y border-plum-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ITEMS.map(({ icon: Icon, label }, i) => (
          <div
            key={label}
            className={`flex items-center justify-center gap-3 px-2 ${
              i > 0 ? 'lg:border-l lg:border-plum-100' : ''
            }`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lilac-200 text-plum-500">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <span className="text-sm font-semibold text-plum-700">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
