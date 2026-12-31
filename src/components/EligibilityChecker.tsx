import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Factory, Landmark, Sprout, Truck, Wheat, Zap } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';

const SECTORS = [
  { id: 'Food Processing', label: 'Food & Agriculture', icon: Wheat },
  { id: 'Manufacturing & MSME', label: 'Manufacturing', icon: Factory },
  { id: 'Agri-Tech', label: 'Agri-Tech & FPO', icon: Sprout },
  { id: 'Export & Cold Chain', label: 'Export & Cold Chain', icon: Truck },
  { id: 'Recycling & Clean Energy', label: 'Energy & Recycling', icon: Zap },
  { id: 'Exports & Services', label: 'Services & SEZ', icon: Landmark },
];

const STAGES = ['New Unit', 'Expansion', 'Running'];
const SIZES = ['Micro', 'Small', 'Medium', 'Large'];
const INVESTMENTS = ['Under ₹1 Cr', '₹1–10 Cr', '₹10–50 Cr', 'Above ₹50 Cr'];

export function EligibilityChecker() {
  const { data } = useCms();
  const [sector, setSector] = useState('Food Processing');
  const [stage, setStage] = useState('New Unit');
  const [unitSize, setUnitSize] = useState('Small');
  const [stateName, setStateName] = useState('Maharashtra');
  const [district, setDistrict] = useState('');
  const [investment, setInvestment] = useState('₹1–10 Cr');

  const statesList = data?.states ?? [];
  const allSchemes = data?.schemes ?? [];

  const matchedSchemes = useMemo(() => {
    const keyword = sector.toLowerCase();
    const stateLower = stateName.toLowerCase();

    const scored = allSchemes
      .filter((sch) => !sch.status || sch.status === 'published')
      .map((sch) => {
        let score = 0;
        if (sch.sector.toLowerCase().includes(keyword.split(' ')[0])) score += 4;
        if (sch.title.toLowerCase().includes(keyword.split(' ')[0])) score += 2;
        if (sch.summary.toLowerCase().includes(keyword.split(' ')[0])) score += 1;
        if (sch.states.some((s) => s.toLowerCase() === stateLower)) score += 3;
        if (sch.states.some((s) => s.toLowerCase() === 'all india')) score += 1;
        if (sch.isFeatured) score += 1;
        return { scheme: sch, score };
      });

    return scored
      .filter((s) => s.score > 1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((s) => s.scheme);
  }, [allSchemes, sector, stateName]);

  const queryParams = new URLSearchParams({
    sector,
    stage,
    size: unitSize,
    state: stateName,
    investment,
    ...(district.trim() ? { district: district.trim() } : {}),
  }).toString();

  return (
    <div
      id="eligibility-checker"
      className="scroll-mt-24 rounded-2xl border border-white/15 bg-[#112F66]/92 p-5 text-white shadow-[0_24px_60px_-16px_rgba(4,16,42,0.65)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFC906]">
            Subsidy Finder
          </p>
          <h2 className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-xl">
            Which schemes fit your project?
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Find government schemes and incentives applicable to your business.
          </p>
        </div>
        <span className="shrink-0 rounded-md border border-[#FFC906]/30 bg-[#FFC906]/10 px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[#FFC906]">
          {matchedSchemes.length} matched
        </span>
      </div>

      {/* 1. Sector */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-200">1. Select Sector</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SECTORS.map((item) => {
            const Icon = item.icon;
            const active = sector === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSector(item.id)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-center text-[11px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#FFC906] bg-[#FDA608] font-semibold text-[#0B214D] shadow-sm'
                    : 'border-white/12 bg-white/5 text-slate-200 hover:border-[#0F98DD]/60 hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="max-w-full truncate whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Project Stage & 3. Unit Size */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-200">2. Project Stage</p>
          <div className="flex rounded-lg border border-white/12 bg-[#0B214D]/60 p-0.5">
            {STAGES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStage(st)}
                className={`flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  stage === st
                    ? 'bg-white font-semibold text-[#0B214D] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-200">3. Unit Size</p>
          <div className="flex rounded-lg border border-white/12 bg-[#0B214D]/60 p-0.5">
            {SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setUnitSize(sz)}
                className={`flex-1 rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  unitSize === sz
                    ? 'bg-white font-semibold text-[#0B214D] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. State, 5. District & 6. Investment / Project Cost */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div>
          <label htmlFor="checker-state" className="mb-1 block text-xs font-medium text-slate-200">
            4. State
          </label>
          <select
            id="checker-state"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            className="h-9.5 w-full rounded-lg border border-white/15 bg-[#0B214D] px-2.5 text-xs text-white transition-colors focus:border-[#FFC906] focus:outline-none"
          >
            {statesList.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="checker-district" className="mb-1 block text-xs font-medium text-slate-200">
            5. District
          </label>
          <input
            id="checker-district"
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="e.g. Nagpur"
            className="h-9.5 w-full rounded-lg border border-white/15 bg-[#0B214D] px-2.5 text-xs text-white placeholder:text-slate-400 transition-colors focus:border-[#FFC906] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="checker-invest" className="mb-1 block text-xs font-medium text-slate-200">
            6. Investment
          </label>
          <select
            id="checker-invest"
            value={investment}
            onChange={(e) => setInvestment(e.target.value)}
            className="h-9.5 w-full rounded-lg border border-white/15 bg-[#0B214D] px-2.5 text-xs text-white transition-colors focus:border-[#FFC906] focus:outline-none"
          >
            {INVESTMENTS.map((inv) => (
              <option key={inv} value={inv}>
                {inv}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dynamically Matched Schemes */}
      <div className="mt-4 border-t border-white/12 pt-3.5">
        <p className="mb-2 text-xs text-slate-300">
          Indicative programmes to evaluate ({matchedSchemes.length}):
        </p>
        {matchedSchemes.length > 0 ? (
          <ul className="divide-y divide-white/10">
            {matchedSchemes.map((sch) => (
              <li key={sch.id}>
                <Link
                  to={`/schemes/${sch.slug}`}
                  className="group flex items-center justify-between gap-3 py-2 text-xs transition-colors hover:text-[#FFC906]"
                >
                  <span className="truncate font-medium text-slate-100 group-hover:text-[#FFC906]">
                    {sch.title}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[#FFC906]">
                    {sch.benefitHeadline}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-2 text-xs text-slate-400">
            No direct match for this filter yet. Request a review for tailored central and state options.
          </p>
        )}
      </div>

      <Link
        to={`/contact?${queryParams}`}
        className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-5 text-sm font-semibold text-[#0B214D] shadow-sm transition-colors hover:bg-[#FFC906] whitespace-nowrap"
      >
        <span>Get a Detailed Eligibility Review</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </Link>
    </div>
  );
}
