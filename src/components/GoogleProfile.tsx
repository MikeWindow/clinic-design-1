import { MapPin, Navigation, Phone, ExternalLink, User } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

export default function GoogleProfile() {
  return (
    <section id="google-profile" className="scroll-mt-header bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Google Business Profile
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]">
            Find Singh Homeopathic Clinic
          </h2>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-4xl border border-plum-100 shadow-soft lg:grid-cols-5">
          <div className="bg-lilac-100 p-8 sm:p-10 lg:col-span-2">
            <h3 className="font-display text-2xl text-plum-700">{CLINIC.name}</h3>
            <p className="mt-2 text-sm font-medium text-plum-500">Homeopathic Physician</p>

            <dl className="mt-8 space-y-5 text-sm">
              <div className="flex gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-plum-400" strokeWidth={1.5} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-plum-400">Physician</dt>
                  <dd className="mt-0.5 font-semibold text-plum-700">
                    {CLINIC.doctor}, {CLINIC.qualification}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-plum-400" strokeWidth={1.5} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-plum-400">Phone</dt>
                  <dd className="mt-0.5 font-semibold text-plum-700">
                    <a href={CLINIC.phoneHref} className="transition-colors hover:text-rose-400">
                      {CLINIC.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-plum-400" strokeWidth={1.5} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-plum-400">Address</dt>
                  <dd className="mt-0.5 leading-relaxed text-charcoal/80">{CLINIC.addressShort}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={CLINIC.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-plum-600"
              >
                <ExternalLink className="h-4 w-4" />
                View on Google
              </a>
              <a
                href={CLINIC.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-plum-300 bg-white px-6 py-3 text-sm font-semibold text-plum-700 transition-colors hover:bg-lilac-200"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="min-h-[320px] lg:col-span-3">
            <iframe
              title={`Map showing the location of ${CLINIC.name}, Ludhiana`}
              src={CLINIC.mapsEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
