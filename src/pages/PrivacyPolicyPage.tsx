import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#4C4847] pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#4C4847] pt-2 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="border border-[#706C69]/70 bg-[#585452] p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#BFB79C]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-normal text-white">
                Our Commitment to Your Privacy
              </h2>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#DDD9CE]">
              <p>{SITE_INFO.privacySummary}</p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#706C69]/60 pt-7 sm:grid-cols-2">
              <div className="border border-[#706C69]/65 bg-[#3E3A39] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  <Lock className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>What We Collect</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#DDD9CE]">
                  Only the contact and project details you submit through our inquiry form.
                </p>
              </div>

              <div className="border border-[#706C69]/65 bg-[#3E3A39] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>How We Use It</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#DDD9CE]">
                  Only to schedule consultations and coordinate your cabinetry project.
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[#706C69]/60 pt-6">
              <h3 className="font-serif text-2xl text-white">Questions or Data Requests</h3>
              <p className="mt-1.5 text-sm text-[#DDD9CE]">
                Contact our San Jose showroom to update or remove your information:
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
