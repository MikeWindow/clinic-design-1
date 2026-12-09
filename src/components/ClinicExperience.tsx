import { IMAGES } from '@/config/clinic';

export default function ClinicExperience() {
  return (
    <section aria-labelledby="clinic-experience-heading" className="bg-lilac-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Clinic Experience
          </p>
          <h2
            id="clinic-experience-heading"
            className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]"
          >
            A Comfortable Space for Consultation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            An unhurried setting where conversations about health are given the time they deserve.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <img
              src={IMAGES.clinicConsult}
              alt="A consultation in progress at a calm, professional clinic"
              loading="lazy"
              className="h-72 w-full rounded-4xl object-cover shadow-soft sm:h-96 lg:h-[28rem]"
            />
            <figcaption className="mt-3 text-center text-xs uppercase tracking-widest text-plum-400">
              Professional consultation
            </figcaption>
          </figure>

          <figure className="lg:col-span-5">
            <img
              src={IMAGES.clinicMedicine}
              alt="Homeopathic medicine and herbal preparations on a bright surface"
              loading="lazy"
              className="h-72 w-full rounded-4xl object-cover shadow-soft sm:h-96 lg:h-[28rem]"
            />
            <figcaption className="mt-3 text-center text-xs uppercase tracking-widest text-plum-400">
              Homeopathic medicine
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 lg:col-start-3">
            <img
              src={IMAGES.clinicWaiting}
              alt="A clean and quiet clinic waiting area with comfortable seating"
              loading="lazy"
              className="h-64 w-full rounded-4xl object-cover shadow-soft sm:h-80"
            />
            <figcaption className="mt-3 text-center text-xs uppercase tracking-widest text-plum-400">
              A clean clinic environment
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
