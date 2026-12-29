import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-[#706C69]/55 bg-gradient-to-b from-[#3E3A39] to-[#4C4847] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
            Trust &amp; Transparency
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light text-white sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#DDD9CE]">
            {SITE_INFO.privacySummary}
          </p>
        </div>
      </section>

      <section className="bg-[#4C4847] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-6">
          <div className="border border-[#706C69]/70 bg-[#585452] p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#BFB79C]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-normal text-white">
                Our Commitment to Your Privacy
              </h2>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#DDD9CE]">
              <p>
                At {SITE_INFO.brandName}, your trust matters. We collect only the information needed
                to respond to your cabinetry inquiries, schedule showroom or onsite consultations,
                and deliver design and ordering services for your project.
              </p>
              <p>
                We will never sell or share your personal data with third parties for marketing
                purposes. Any contact details, project preferences, or architectural plans you share
                with our team stay private, secure, and in your control.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#706C69]/60 pt-8 sm:grid-cols-2">
              <div className="border border-[#706C69]/65 bg-[#3E3A39] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  <Lock className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>Information We Collect</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#DDD9CE]">
                  Contact information you voluntarily submit through our consultation form—such as
                  your name, company name, email, phone number, address, project type, and timeline.
                </p>
              </div>

              <div className="border border-[#706C69]/65 bg-[#3E3A39] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>How We Use It</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#DDD9CE]">
                  Solely to coordinate showroom appointments, prepare cabinetry recommendations with
                  our team and sister company Apex Marble when requested, and communicate regarding
                  your project.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#706C69]/60 pt-7">
              <h3 className="font-serif text-2xl text-white">Questions or Data Requests</h3>
              <p className="mt-2 text-sm text-[#DDD9CE]">
                To update or remove any information you have shared with us, please reach out to our
                San Jose showroom team directly:
              </p>
              <div className="mt-4 flex flex-wrap gap-6 text-sm">
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 font-medium text-white hover:text-[#BFB79C]"
                >
                  <Mail className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>{SITE_INFO.emailDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-white hover:text-[#BFB79C]"
                >
                  <Phone className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                >
                  Return to Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
