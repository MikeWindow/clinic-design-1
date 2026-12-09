import {
  HeartPulse,
  Leaf,
  Sparkles,
  Shield,
  Sun,
  Stethoscope,
} from 'lucide-react';

const AREAS = [
  {
    icon: HeartPulse,
    title: 'General Health',
    description: 'Consultation for everyday health concerns and general well-being.',
  },
  {
    icon: Leaf,
    title: 'Digestive Health',
    description: 'Discussion of digestive discomfort and related lifestyle patterns.',
  },
  {
    icon: Sparkles,
    title: 'Skin Health',
    description: 'Consultation covering common skin concerns and care routines.',
  },
  {
    icon: Shield,
    title: 'Allergies & Immunity',
    description: 'Exploring allergy-related concerns and immunity-focused discussion.',
  },
  {
    icon: Sun,
    title: 'Lifestyle & Wellness',
    description: 'Guidance-oriented conversation around daily habits and wellness.',
  },
  {
    icon: Stethoscope,
    title: 'Chronic Health Concerns',
    description: 'Considered, long-term consultation for ongoing health concerns.',
  },
];

export default function ConsultationAreas() {
  return (
    <section id="treatments" className="scroll-mt-header bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Consultation Areas
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]">
            Consultation for Different Health Concerns
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Every consultation begins with listening. These are some of the areas patients commonly
            discuss during a visit.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-4xl border border-plum-100 bg-lilac-100 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lifted"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lilac-200 text-plum-500 transition-colors duration-300 group-hover:bg-plum-700 group-hover:text-warm-white">
                <Icon className="h-7 w-7" strokeWidth={1.25} />
              </span>
              <h3 className="mt-6 font-display text-xl text-plum-700">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
