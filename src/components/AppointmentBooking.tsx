import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Loader2, Phone, Sun, Sunrise } from 'lucide-react';
import { CLINIC } from '@/config/clinic';
import { supabase } from '@/lib/supabase';

type Session = 'morning' | 'evening';

interface FormValues {
  fullName: string;
  phone: string;
  preferredDate: string;
  preferredSession: Session;
  enquiry: string;
}

interface Errors {
  fullName?: string;
  phone?: string;
  preferredDate?: string;
}

const INITIAL: FormValues = {
  fullName: '',
  phone: '',
  preferredDate: '',
  preferredSession: 'morning',
  enquiry: '',
};

const inputClass =
  'w-full rounded-2xl border border-plum-200 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-plum-300 outline-none transition-colors focus:border-plum-400 focus:ring-2 focus:ring-plum-200';

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits).';
  }
  if (!values.preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else {
    const [y, m, d] = values.preferredDate.split('-').map(Number);
    if (new Date(y, m - 1, d).getDay() === 0) {
      errors.preferredDate = 'The clinic is closed on Sundays. Please pick another day.';
    } else if (values.preferredDate < new Date().toISOString().slice(0, 10)) {
      errors.preferredDate = 'Please choose today or a future date.';
    }
  }
  return errors;
}

function formatPhone(value: string) {
  return value.replace(/[^\d+\-\s()]/g, '').slice(0, 16);
}

export default function AppointmentBooking() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({
      ...v,
      [name]: name === 'phone' ? formatPhone(value) : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const setSession = (session: Session) =>
    setValues((v) => ({ ...v, preferredSession: session }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setServerError(null);
    const { error } = await supabase.from('appointment_requests').insert({
      full_name: values.fullName.trim(),
      phone: values.phone.trim(),
      preferred_date: values.preferredDate,
      preferred_session: values.preferredSession,
      enquiry: values.enquiry.trim() || null,
    });
    setSubmitting(false);

    if (error) {
      setServerError(
        'Your request could not be saved right now. Please try again, or simply call the clinic.',
      );
      return;
    }
    setSubmitted(true);
  };

  const prettyDate = (() => {
    if (!values.preferredDate) return '';
    const [y, m, d] = values.preferredDate.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  })();

  return (
    <section id="appointment" className="scroll-mt-header bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            Appointment
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl lg:text-[2.75rem]">
            Schedule Your Consultation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Share a few details and the clinic will confirm your visit by phone.
          </p>
        </div>

        <div className="mt-10 rounded-4xl border border-plum-100 bg-white p-6 shadow-soft sm:p-10">
          {submitted ? (
            <div className="text-center" role="status">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lilac-200 text-plum-600">
                <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 font-display text-2xl text-plum-700">Request Received</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Thank you, {values.fullName.trim()}. Your appointment request has been noted and is
                subject to confirmation by the clinic.
              </p>
              <dl className="mx-auto mt-6 max-w-sm space-y-3 rounded-2xl bg-lilac-100 p-5 text-left text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-plum-400">Name</dt>
                  <dd className="font-semibold text-plum-700">{values.fullName.trim()}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum-400">Phone</dt>
                  <dd className="font-semibold text-plum-700">{values.phone.trim()}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum-400">Preferred Date</dt>
                  <dd className="text-right font-semibold text-plum-700">{prettyDate}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-plum-400">Session</dt>
                  <dd className="font-semibold capitalize text-plum-700">
                    {values.preferredSession}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-xs text-charcoal/60">
                Your appointment is subject to confirmation by the clinic.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-plum-600"
                >
                  <Phone className="h-4 w-4" />
                  Call Clinic
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setValues(INITIAL);
                    setSubmitted(false);
                  }}
                  className="rounded-full border border-plum-300 px-6 py-3 text-sm font-semibold text-plum-700 transition-colors hover:bg-lilac-100"
                >
                  Make Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-plum-700">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-plum-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="Your contact number"
                    aria-invalid={Boolean(errors.phone)}
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredDate"
                    className="mb-1.5 block text-sm font-semibold text-plum-700"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={values.preferredDate}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className={`${inputClass} ${values.preferredDate ? '' : 'text-plum-300'}`}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.preferredDate}</p>
                  )}
                </div>

                <fieldset>
                  <legend className="mb-1.5 block text-sm font-semibold text-plum-700">
                    Preferred Session
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { key: 'morning', label: 'Morning', icon: Sunrise, hint: '10 AM–2 PM' },
                        { key: 'evening', label: 'Evening', icon: Sun, hint: '5 PM–8 PM' },
                      ] as const
                    ).map(({ key, label, icon: Icon, hint }) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSession(key)}
                        aria-pressed={values.preferredSession === key}
                        className={`flex flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-sm transition-all ${
                          values.preferredSession === key
                            ? 'border-plum-500 bg-plum-700 text-warm-white shadow-soft'
                            : 'border-plum-200 bg-white text-plum-700 hover:bg-lilac-100'
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                        <span className="font-semibold">{label}</span>
                        <span
                          className={`text-[11px] ${
                            values.preferredSession === key ? 'text-warm-white/80' : 'text-plum-400'
                          }`}
                        >
                          {hint}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label htmlFor="enquiry" className="mb-1.5 block text-sm font-semibold text-plum-700">
                    Enquiry <span className="font-normal text-plum-400">(Optional)</span>
                  </label>
                  <textarea
                    id="enquiry"
                    name="enquiry"
                    rows={3}
                    value={values.enquiry}
                    onChange={handleChange}
                    placeholder="Anything you would like to mention ahead of your visit"
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-lilac-100 px-5 py-4 text-xs leading-relaxed text-charcoal/70">
                <p className="font-semibold text-plum-700">Clinic Timings</p>
                <p className="mt-1">
                  Monday–Saturday: {CLINIC.timings.morning} and {CLINIC.timings.evening} · Sunday:{' '}
                  {CLINIC.timings.sunday}
                </p>
              </div>

              {serverError && (
                <p className="mt-4 rounded-2xl bg-red-50 px-5 py-3 text-xs font-medium text-red-600" role="alert">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum-700 px-7 py-3.5 text-sm font-semibold text-warm-white shadow-soft transition-all hover:bg-plum-600 hover:shadow-lifted disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CalendarCheck className="h-4 w-4" />
                )}
                {submitting ? 'Sending Request…' : 'Request Appointment'}
              </button>

              <p className="mt-4 text-center text-xs text-charcoal/60">
                Your appointment is subject to confirmation by the clinic.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
