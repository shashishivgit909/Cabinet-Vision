import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { HEAR_ABOUT_OPTIONS, PROJECT_TYPES, SITE_INFO } from '../data/siteData';

interface FormState {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  countryCode: string;
  phone: string;
  address: string;
  projectTypes: string[];
  designName: string;
  timeline: string;
  hearAbout: string[];
  referredBy: string;
}

const INITIAL_STATE: FormState = {
  firstName: '',
  lastName: '',
  companyName: '',
  email: '',
  countryCode: '+1',
  phone: '',
  address: '',
  projectTypes: [],
  designName: '',
  timeline: '',
  hearAbout: [],
  referredBy: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const toggleMulti = (field: 'projectTypes' | 'hearAbout', value: string) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((v) => v !== value) : [...prev[field], value],
      };
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please complete all required fields marked with *.');
      return;
    }
    if (form.projectTypes.length === 0) {
      setError('Please select at least one Project type.');
      return;
    }
    setError(null);
    setSubmitted(form);
  };

  return (
    <>
      {/* Editorial Taupe Header */}
      <section className="border-b border-[#706C69]/55 bg-gradient-to-b from-[#3E3A39] to-[#4C4847] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
            Contact Us
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light text-white sm:text-6xl">
            Let’s Bring Your Vision to Life
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DDD9CE]">
            We are here to help you bring your cabinet design vision to life. Whether you have inquiries, want to collaborate, or need consultations, feel free to reach out to our team. We are excited to discuss how we can turn your ideas into reality.
          </p>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="bg-[#4C4847] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#706C69]/70 bg-[#585452] p-7 shadow-lg shadow-black/20 sm:p-10">
              <div className="border-b border-[#706C69]/60 pb-6">
                <h2 className="font-serif text-3xl font-normal text-white">
                  Schedule a Consultation
                </h2>
                <p className="mt-2 text-sm text-[#DDD9CE]">
                  All questions with an <span className="font-semibold text-[#BFB79C]">*</span> are
                  required fields. Please see our{' '}
                  <Link
                    to="/privacy-policy"
                    className="font-medium text-white underline decoration-[#BFB79C] underline-offset-4 hover:text-[#DDD9CE]"
                  >
                    privacy policy
                  </Link>{' '}
                  for how we will use your information.
                </p>
                <p className="mt-3 inline-block border border-[#706C69]/75 bg-[#3E3A39] px-3.5 py-2 text-xs font-medium text-[#DDD9CE]">
                  {SITE_INFO.contactAvailability}
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#BFB79C]/50 bg-[#3E3A39] text-[#BFB79C]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-white">
                    Thank You, {submitted.firstName}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#DDD9CE]">
                    Your consultation inquiry for{' '}
                    <span className="font-medium text-white">
                      {submitted.projectTypes.join(', ')}
                    </span>{' '}
                    has been prepared. Our San Jose showroom team will follow up at{' '}
                    <span className="font-medium text-white">{submitted.email}</span> or{' '}
                    <span className="font-medium text-white">
                      {submitted.countryCode} {submitted.phone}
                    </span>
                    .
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call {SITE_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_STATE);
                      }}
                      className="border border-[#DDD9CE]/75 bg-[#3E3A39] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 border border-[#BFB79C] bg-[#3E3A39] px-4 py-3 text-sm text-[#DDD9CE]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* First & Last Name */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        First name <span className="text-[#BFB79C]">*</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        Last name <span className="text-[#BFB79C]">*</span>
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                    >
                      Company name
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        Email <span className="text-[#BFB79C]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        Phone <span className="text-[#BFB79C]">*</span>
                      </label>
                      <div className="mt-2 flex">
                        <select
                          aria-label="Country code"
                          value={form.countryCode}
                          onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                          className="border border-r-0 border-[#706C69] bg-[#4C4847] px-2.5 py-2.5 text-xs text-[#DDD9CE] focus:border-[#DDD9CE] focus:outline-none"
                        >
                          <option value="+1">US +1</option>
                          <option value="+1 (CA)">CA +1</option>
                          <option value="+44">UK +44</option>
                          <option value="+49">DE +49</option>
                        </select>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel-national"
                          placeholder="(408) 555-0199"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white placeholder:text-[#95918B] transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label
                      htmlFor="address"
                      className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                    >
                      Address
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                    />
                  </div>

                  {/* Project Type Checkboxes */}
                  <fieldset>
                    <legend className="text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase">
                      Project type <span className="text-[#BFB79C]">*</span>
                    </legend>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {PROJECT_TYPES.map((type) => {
                        const checked = form.projectTypes.includes(type);
                        return (
                          <label
                            key={type}
                            className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-sm transition-colors ${
                              checked
                                ? 'border-[#DDD9CE] bg-[#4C4847] font-medium text-white'
                                : 'border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#B9B5AC]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleMulti('projectTypes', type)}
                              className="h-4 w-4 accent-[#DDD9CE]"
                            />
                            <span>{type}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Design Name & Timeline */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="designName"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        Design Name
                      </label>
                      <input
                        id="designName"
                        name="designName"
                        type="text"
                        placeholder="e.g., AV-6070 Blackwood, Shaker, etc."
                        value={form.designName}
                        onChange={(e) => setForm({ ...form, designName: e.target.value })}
                        className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white placeholder:text-[#95918B] transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                      >
                        Timeline for project:
                      </label>
                      <input
                        id="timeline"
                        name="timeline"
                        type="text"
                        placeholder="e.g., 2–3 months, Fall 2026"
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white placeholder:text-[#95918B] transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* How did you hear about us? */}
                  <fieldset>
                    <legend className="text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase">
                      How did you hear about us?
                    </legend>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {HEAR_ABOUT_OPTIONS.map((option) => {
                        const checked = form.hearAbout.includes(option);
                        return (
                          <label
                            key={option}
                            className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-sm transition-colors ${
                              checked
                                ? 'border-[#DDD9CE] bg-[#4C4847] font-medium text-white'
                                : 'border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#B9B5AC]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleMulti('hearAbout', option)}
                              className="h-4 w-4 accent-[#DDD9CE]"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Referral */}
                  <div>
                    <label
                      htmlFor="referredBy"
                      className="block text-xs font-medium tracking-[0.1em] text-[#DDD9CE] uppercase"
                    >
                      If you were referred to us, who do we thank for this opportunity?
                    </label>
                    <input
                      id="referredBy"
                      name="referredBy"
                      type="text"
                      value={form.referredBy}
                      onChange={(e) => setForm({ ...form, referredBy: e.target.value })}
                      className="mt-2 w-full border border-[#706C69] bg-[#3E3A39] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#DDD9CE] focus:bg-[#343130] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full border border-[#DDD9CE] bg-[#DDD9CE] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE] sm:w-auto"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Showroom Location, Hours, Map & Privacy */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-[#706C69]/70 bg-[#3E3A39] p-8 text-[#DDD9CE]">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
                San Jose Showroom
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-white">
                Visit Cabinet Visions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#DDD9CE]">
                Located in the heart of Tile Mile in San Jose, inside the Apex Marble warehouse.
              </p>

              <ul className="mt-7 space-y-5 border-t border-[#706C69]/60 pt-6 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{SITE_INFO.addressFull}</p>
                    <a
                      href={SITE_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#DDD9CE] hover:text-white hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B9B5AC]">Phone</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-medium text-white transition-colors hover:text-[#BFB79C]"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B9B5AC]">Email</p>
                    <a
                      href={SITE_INFO.emailHref}
                      className="font-medium text-white transition-colors hover:text-[#BFB79C]"
                    >
                      {SITE_INFO.emailDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Business Hours</p>
                    <p className="mt-0.5 text-xs text-[#DDD9CE]">{SITE_INFO.hoursShort}</p>
                    <p className="mt-1 text-xs font-medium text-[#BFB79C]">{SITE_INFO.hoursNote}</p>
                    <p className="mt-2 text-xs text-[#B9B5AC]">
                      Consultations: Mon–Sat, 9:00 AM – 4:30 PM by appointment. Closed Sunday.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Showroom Map */}
            <div className="overflow-hidden border border-[#706C69]/70 bg-[#3E3A39] shadow-sm">
              <iframe
                title="Cabinet Visions San Jose Showroom Map"
                src={`https://maps.google.com/maps?q=${SITE_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>

            {/* Privacy Assurance Card */}
            <div className="border border-[#706C69]/70 bg-[#585452] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-white uppercase">
                    Your Privacy Matters
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#DDD9CE]">
                    {SITE_INFO.privacySummary}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
