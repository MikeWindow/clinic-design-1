import { CalendarCheck, Phone } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

export default function MobileBottomCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-plum-100 bg-warm-white/95 shadow-lifted backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-3 p-3">
        <a
          href={CLINIC.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-plum-300 bg-white px-4 py-3 text-sm font-semibold text-plum-700"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href="#appointment"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-4 py-3 text-sm font-semibold text-warm-white"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Appointment
        </a>
      </div>
    </div>
  );
}
