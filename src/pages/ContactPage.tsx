import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { EnquiryForm } from '../components/EnquiryForm.tsx';
import { RevealLTR } from '../components/MotionPrimitives.tsx';
import { safeHref } from '../lib/format.ts';

export function ContactPage() {
  const { data } = useCms();
  const [params] = useSearchParams();
  const settings = data?.settings;

  const defaultState = params.get('state') || 'Maharashtra';
  const defaultDistrict = params.get('district') || '';
  const defaultCost = params.get('investment') || '';
  const defaultUnitSize = params.get('size') || '';
  const defaultStage = params.get('stage') || '';
  const defaultService = params.get('sector') ? `Subsidy Advisory — ${params.get('sector')}` : '';

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
        <div className="finraja-container py-14">
          <RevealLTR immediate>
            <p className="text-xs font-semibold text-[#FFC906]">Nagpur Head Office</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Contact Finraja
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Speak directly with our advisory team about government subsidies, DPR preparation, project finance, SEZ setups, or corporate compliance.
            </p>
          </RevealLTR>
        </div>
      </section>

      <div className="finraja-container pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-slate-900">Office Details</h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F98DD]" />
                  <div>
                    <p className="font-semibold text-slate-900">Registered Office</p>
                    <p className="mt-0.5 text-slate-600">{settings?.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F98DD]" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p className="mt-0.5 font-mono text-slate-600">
                      <a href={safeHref(`tel:${settings?.phonePrimary}`)} className="hover:text-[#0B214D]">
                        {settings?.phonePrimary}
                      </a>
                      {settings?.phoneSecondary && (
                        <>
                          <br />
                          <a href={safeHref(`tel:${settings.phoneSecondary}`)} className="hover:text-[#0B214D]">
                            {settings.phoneSecondary}
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F98DD]" />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="mt-0.5 text-slate-600">
                      <a href={safeHref(`mailto:${settings?.emailPrimary}`)} className="hover:text-[#0B214D]">
                        {settings?.emailPrimary}
                      </a>
                      {settings?.emailSecondary && (
                        <>
                          <br />
                          <a href={safeHref(`mailto:${settings.emailSecondary}`)} className="hover:text-[#0B214D]">
                            {settings.emailSecondary}
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#0B214D] p-6 text-white">
              <p className="text-xs font-semibold text-[#FFC906]">Consultation Note</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {settings?.consultationFeeNote || 'Consultation scope and fees are confirmed directly during your callback.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              sourcePage="contact"
              defaultService={defaultService}
              defaultState={defaultState}
              defaultDistrict={defaultDistrict}
              defaultCost={defaultCost}
              defaultUnitSize={defaultUnitSize}
              defaultStage={defaultStage}
              title="Submit Project Consultation Request"
              submitLabel="Send Consultation Request"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
