import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-[#E6DFD2] bg-gradient-to-b from-[#F3EEE4] to-[#FAF7F1] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
            Trust &amp; Transparency
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light text-[#3A352F] sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#665F56]">
            {SITE_INFO.privacySummary}
          </p>
        </div>
      </section>

      <section className="bg-[#FCFBF8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-6">
          <div className="border border-[#E4DDD0] bg-white p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#8F6C46]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-normal text-[#3A352F]">
                Our Commitment to Your Privacy
              </h2>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#5E574E]">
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

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#F0EAE0] pt-8 sm:grid-cols-2">
              <div className="border border-[#EAE4D8] bg-[#FAF7F1] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#3A352F] uppercase">
                  <Lock className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
                  <span>Information We Collect</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#665F56]">
                  Contact information you voluntarily submit through our consultation form—such as
                  your name, company name, email, phone number, address, project type, and timeline.
                </p>
              </div>

              <div className="border border-[#EAE4D8] bg-[#FAF7F1] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#3A352F] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
                  <span>How We Use It</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#665F56]">
                  Solely to coordinate showroom appointments, prepare cabinetry recommendations with
                  our team and sister company Apex Marble when requested, and communicate regarding
                  your project.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#F0EAE0] pt-7">
              <h3 className="font-serif text-2xl text-[#3A352F]">Questions or Data Requests</h3>
              <p className="mt-2 text-sm text-[#665F56]">
                To update or remove any information you have shared with us, please reach out to our
                San Jose showroom team directly:
              </p>
              <div className="mt-4 flex flex-wrap gap-6 text-sm">
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 font-medium text-[#3A352F] hover:text-[#826341]"
                >
                  <Mail className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
                  <span>{SITE_INFO.emailDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-[#3A352F] hover:text-[#826341]"
                >
                  <Phone className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-[#9C7A54] px-6 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#826341]"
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
