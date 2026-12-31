import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { RevealLTR } from '../components/MotionPrimitives.tsx';

export function SuccessStoriesPage() {
  const { data } = useCms();
  const caseStudies = data?.caseStudies ?? [];
  const testimonials = data?.testimonials ?? [];

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
        <div className="finraja-container py-14">
          <RevealLTR immediate>
            <p className="text-xs font-semibold text-[#FFC906]">Verified Outcomes</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Case Studies & Client Results
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Finraja publishes project results strictly after explicit client approval and verification. No synthetic figures or unverified claims are displayed here.
            </p>
          </RevealLTR>
        </div>
      </section>

      <div className="finraja-container pt-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">Client Results Register</h2>
              <p className="mt-1 text-xs text-slate-500">
                Add and publish client-approved case studies from the Admin Panel.
              </p>
            </div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F4F7FB]"
            >
              Manage in Admin CMS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {caseStudies.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                Ready for client-approved case studies
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                Once Finraja records written client consent for a completed subsidy mandate, publish it in the Admin Panel with project cost, sanctioned amount, scheme name, and timeline.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-semibold">Project Title</th>
                      <th className="py-2.5 pr-4 font-semibold">Sector</th>
                      <th className="py-2.5 pr-4 font-semibold">Location</th>
                      <th className="py-2.5 pr-4 font-semibold">Scheme</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">Sanctioned</th>
                      <th className="py-2.5 font-semibold">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {caseStudies.map((cs) => (
                      <tr key={cs.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900">{cs.title}</td>
                        <td className="py-3 pr-4 text-slate-600">{cs.industry}</td>
                        <td className="py-3 pr-4 text-slate-600">{cs.location}</td>
                        <td className="py-3 pr-4 text-slate-600">{cs.schemeName}</td>
                        <td className="py-3 pr-4 text-right font-mono tabular-nums text-slate-900">{cs.sanctionedAmount}</td>
                        <td className="py-3 text-xs font-medium text-[#0F98DD]">{cs.stageReached}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {caseStudies.map((cs) => (
                <article key={cs.id} className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6">
                  <p className="text-xs text-slate-500">
                    {cs.industry} · {cs.location} · {cs.schemeName}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900">{cs.title}</h3>
                  <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">The Problem</p>
                      <p className="mt-1 text-slate-600">{cs.problem}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">What Finraja Did</p>
                      <p className="mt-1 text-slate-600">{cs.finrajaContribution}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">The Result</p>
                      <p className="mt-1 text-slate-600">{cs.result}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {testimonials.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                <footer className="mt-4 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">{t.authorName}</span>
                  {t.designation ? ` · ${t.designation}` : ''}
                  {t.company ? `, ${t.company}` : ''}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
