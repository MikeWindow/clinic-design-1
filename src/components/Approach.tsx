const STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'Discuss individual health concerns.',
  },
  {
    number: '02',
    title: 'Consult',
    description: 'Meet with the physician to discuss consultation needs.',
  },
  {
    number: '03',
    title: 'Follow Up',
    description: 'Discuss further consultation requirements.',
  },
];

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-header bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Our Approach
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]">
            A Personal Approach to Consultation
          </h2>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[16.66%] right-[16.66%] top-7 hidden border-t border-dashed border-plum-200 lg:block"
          />
          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step) => (
              <li key={step.number} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-plum-700 font-display text-lg text-warm-white shadow-soft">
                  {step.number}
                </span>
                <div className="lg:mt-6 lg:max-w-xs">
                  <h3 className="font-display text-2xl text-plum-700">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70 lg:mx-auto">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
