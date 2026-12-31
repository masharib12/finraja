import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useCms } from '../context/CmsContext.tsx';
import { calculateEmi, formatInr, formatInrCompact } from '../lib/format.ts';
import { RevealLTR } from '../components/MotionPrimitives.tsx';

export function CalculatorsPage() {
  const { data } = useCms();
  const calculators = data?.calculators ?? [];

  const [activeSlug, setActiveSlug] = useState<string>('emi-calculator');

  // EMI state
  const [emiLoan, setEmiLoan] = useState(5000000);
  const [emiRate, setEmiRate] = useState(9.5);
  const [emiYears, setEmiYears] = useState(7);

  // Before / After Interest Subsidy state
  const [cmpLoan, setCmpLoan] = useState(10000000);
  const [cmpRate, setCmpRate] = useState(10);
  const [cmpSubsidy, setCmpSubsidy] = useState(5);
  const [cmpYears, setCmpYears] = useState(7);

  // Maharashtra Interest Subsidy state
  const [mhLoan, setMhLoan] = useState(10000000);
  const [mhRate, setMhRate] = useState(9.75);
  const [mhYears, setMhYears] = useState(7);
  const [mhZone, setMhZone] = useState<'A' | 'B' | 'C' | 'D'>('D');
  const [mhOwner, setMhOwner] = useState<'general' | 'special'>('general');

  const activeCalc = calculators.find((c) => c.slug === activeSlug) || calculators[0];
  const mhCalcConfig = calculators.find((c) => c.type === 'maharashtra_interest_subsidy');

  const getParam = (calc: typeof mhCalcConfig, key: string, fallback: number): number => {
    const found = calc?.parameters?.find((p) => p.key === key);
    return found ? Number(found.value) : fallback;
  };

  const emiResult = useMemo(() => calculateEmi(emiLoan, emiRate, emiYears), [emiLoan, emiRate, emiYears]);

  const cmpBefore = useMemo(() => calculateEmi(cmpLoan, cmpRate, cmpYears), [cmpLoan, cmpRate, cmpYears]);
  const cmpEffectiveRate = Math.max(0, cmpRate - cmpSubsidy);
  const cmpAfter = useMemo(() => calculateEmi(cmpLoan, cmpEffectiveRate, cmpYears), [cmpLoan, cmpEffectiveRate, cmpYears]);

  const mhBaseRate = useMemo(() => {
    if (mhZone === 'A') return getParam(mhCalcConfig, 'zone_a_rate', 0);
    if (mhZone === 'B') return getParam(mhCalcConfig, 'zone_b_rate', 0);
    if (mhZone === 'C') return getParam(mhCalcConfig, 'zone_c_rate', 3);
    return getParam(mhCalcConfig, 'zone_d_rate', 5);
  }, [mhCalcConfig, mhZone]);

  const mhSpecialBonus = mhOwner === 'special' ? getParam(mhCalcConfig, 'special_category_bonus', 0) : 0;
  const mhCap = getParam(mhCalcConfig, 'max_subvention_rate', 5);
  const mhSubventionRate = Math.min(mhRate, Math.min(mhCap, mhBaseRate + mhSpecialBonus));
  const mhBefore = useMemo(() => calculateEmi(mhLoan, mhRate, mhYears), [mhLoan, mhRate, mhYears]);
  const mhAfter = useMemo(() => calculateEmi(mhLoan, Math.max(0, mhRate - mhSubventionRate), mhYears), [mhLoan, mhRate, mhSubventionRate, mhYears]);

  const resetAll = () => {
    setEmiLoan(5000000);
    setEmiRate(9.5);
    setEmiYears(7);
    setCmpLoan(10000000);
    setCmpRate(10);
    setCmpSubsidy(5);
    setCmpYears(7);
    setMhLoan(10000000);
    setMhRate(9.75);
    setMhYears(7);
    setMhZone('D');
    setMhOwner('general');
  };

  return (
    <div className="bg-[#F4F7FB] pb-20">
      {/* Dark Hero Header (Arthmitra-inspired) */}
      <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
        <div className="finraja-container py-14">
          <RevealLTR immediate>
            <p className="text-xs font-semibold text-[#FFC906]">Financial Planning Tools</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Subsidy & Loan Calculators
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Run instant reducing-balance estimates in your browser. Parameters for state-specific estimators are maintained through the Finraja Admin Panel.
            </p>
          </RevealLTR>

          <div className="mt-7 flex flex-wrap gap-2">
            {calculators.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => setActiveSlug(calc.slug)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  (activeCalc?.slug || activeSlug) === calc.slug
                    ? 'bg-[#FDA608]text-[#0B214D]'
                    : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {calc.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="finraja-container pt-10">
        {!activeCalc ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
            No calculators are currently enabled. Enable them from the Admin Panel.
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">{activeCalc.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{activeCalc.description}</p>
              </div>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-[#F4F7FB] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {/* Calculator 1: Standard EMI */}
            {activeCalc.type === 'emi' && (
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-5">
                  <div>
                    <label htmlFor="emi-loan" className="flex justify-between text-sm font-medium text-slate-700">
                      <span>Loan Amount (₹)</span>
                      <span className="font-mono tabular-nums text-[#0B214D]">{formatInrCompact(emiLoan)}</span>
                    </label>
                    <input
                      id="emi-loan"
                      type="number"
                      min={100000}
                      max={1000000000}
                      step={100000}
                      value={emiLoan}
                      onChange={(e) => setEmiLoan(Math.max(0, Number(e.target.value)))}
                      className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                    <input
                      type="range"
                      min={500000}
                      max={100000000}
                      step={500000}
                      value={Math.min(emiLoan, 100000000)}
                      onChange={(e) => setEmiLoan(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F98DD]"
                    />
                  </div>
                  <div>
                    <label htmlFor="emi-rate" className="flex justify-between text-sm font-medium text-slate-700">
                      <span>Interest Rate (% p.a.)</span>
                      <span className="font-mono tabular-nums text-[#0B214D]">{emiRate.toFixed(2)}%</span>
                    </label>
                    <input
                      id="emi-rate"
                      type="number"
                      min={0}
                      max={25}
                      step={0.1}
                      value={emiRate}
                      onChange={(e) => setEmiRate(Math.max(0, Math.min(25, Number(e.target.value))))}
                      className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="emi-years" className="flex justify-between text-sm font-medium text-slate-700">
                      <span>Loan Tenure (Years)</span>
                      <span className="font-mono tabular-nums text-[#0B214D]">{emiYears} yrs ({emiResult.months} mo)</span>
                    </label>
                    <input
                      id="emi-years"
                      type="number"
                      min={1}
                      max={30}
                      value={emiYears}
                      onChange={(e) => setEmiYears(Math.max(1, Math.min(30, Number(e.target.value))))}
                      className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:col-span-7 sm:grid-cols-2">
                  <div className="space-y-4">
                    <div className="rounded-xl bg-[#0B214D] p-5 text-white">
                      <p className="text-xs text-slate-300">Monthly EMI</p>
                      <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-[#FFC906]">
                        {formatInr(emiResult.emi)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-sm">
                      <span className="text-slate-600">Principal Amount</span>
                      <span className="font-mono font-semibold tabular-nums text-slate-900">{formatInr(emiLoan)}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-sm">
                      <span className="text-slate-600">Total Interest Payable</span>
                      <span className="font-mono font-semibold tabular-nums text-[#0F98DD]">{formatInr(emiResult.totalInterest)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-900">Total Payment</span>
                      <span className="font-mono font-bold tabular-nums text-[#0B214D]">{formatInr(emiResult.totalPayment)}</span>
                    </div>
                  </div>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Principal', value: Math.round(emiLoan) },
                            { name: 'Total Interest', value: Math.round(emiResult.totalInterest) },
                          ]}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={56}
                          outerRadius={88}
                          paddingAngle={2}
                        >
                          <Cell fill="#0B214D" />
                          <Cell fill="#FDA608" />
                        </Pie>
                        <Tooltip formatter={(val) => formatInr(Number(val))} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-5 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-[#0B214D]" /> Principal
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-[#FDA608]" /> Interest
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Calculator 2: Before & After Interest Subsidy */}
            {activeCalc.type === 'interest_subsidy_comparison' && (
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div>
                    <label htmlFor="cmp-loan" className="block text-sm font-medium text-slate-700">
                      Term Loan Amount (₹)
                    </label>
                    <input
                      id="cmp-loan"
                      type="number"
                      min={100000}
                      step={100000}
                      value={cmpLoan}
                      onChange={(e) => setCmpLoan(Math.max(0, Number(e.target.value)))}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cmp-rate" className="block text-sm font-medium text-slate-700">
                        Bank Rate (% p.a.)
                      </label>
                      <input
                        id="cmp-rate"
                        type="number"
                        min={0}
                        max={25}
                        step={0.1}
                        value={cmpRate}
                        onChange={(e) => setCmpRate(Math.max(0, Math.min(25, Number(e.target.value))))}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="cmp-sub" className="block text-sm font-medium text-slate-700">
                        Interest Subsidy (% p.a.)
                      </label>
                      <input
                        id="cmp-sub"
                        type="number"
                        min={0}
                        max={15}
                        step={0.25}
                        value={cmpSubsidy}
                        onChange={(e) => setCmpSubsidy(Math.max(0, Math.min(15, Number(e.target.value))))}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cmp-years" className="block text-sm font-medium text-slate-700">
                      Loan Tenure (Years)
                    </label>
                    <input
                      id="cmp-years"
                      type="number"
                      min={1}
                      max={25}
                      value={cmpYears}
                      onChange={(e) => setCmpYears(Math.max(1, Math.min(25, Number(e.target.value))))}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <p className="rounded-lg bg-[#F4F7FB] p-3 text-xs text-slate-600">
                    Effective rate modeled: <strong className="font-mono">{cmpEffectiveRate.toFixed(2)}% p.a.</strong> (e.g., enter 5% to illustrate ADEETIE interest subvention).
                  </p>
                </div>

                <div className="space-y-6 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 p-4">
                      <p className="text-xs text-slate-500">EMI Without Subsidy</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                        {formatInr(cmpBefore.emi)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#0B214D] p-4 text-white">
                      <p className="text-xs text-slate-300">EMI With Subsidy</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#FFC906]">
                        {formatInr(cmpAfter.emi)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#0F98DD]/30 bg-[#EBF6FC] p-4">
                      <p className="text-xs text-[#0B214D]">Total Interest Saved</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#0B214D]">
                        {formatInrCompact(Math.max(0, cmpBefore.totalInterest - cmpAfter.totalInterest))}
                      </p>
                    </div>
                  </div>

                  <div className="h-[250px] rounded-xl border border-slate-200 p-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          {
                            label: 'Before Subsidy',
                            Interest: Math.round(cmpBefore.totalInterest),
                            Principal: Math.round(cmpLoan),
                          },
                          {
                            label: 'After Subsidy',
                            Interest: Math.round(cmpAfter.totalInterest),
                            Principal: Math.round(cmpLoan),
                          },
                        ]}
                        barSize={64}
                      >
                        <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                        <YAxis tickFormatter={(v) => `${(Number(v) / 1e5).toFixed(0)}L`} tick={{ fontSize: 11 }} />
                        <Tooltip formatter={(val) => formatInr(Number(val))} />
                        <Bar dataKey="Principal" stackId="a" fill="#0B214D" />
                        <Bar dataKey="Interest" stackId="a" fill="#FDA608" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Calculator 3: Maharashtra Interest Subsidy Estimator (Adroit-inspired inputs) */}
            {activeCalc.type === 'maharashtra_interest_subsidy' && (
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div>
                    <label htmlFor="mh-loan" className="block text-sm font-medium text-slate-700">
                      Loan Amount (₹)
                    </label>
                    <input
                      id="mh-loan"
                      type="number"
                      min={100000}
                      step={100000}
                      value={mhLoan}
                      onChange={(e) => setMhLoan(Math.max(0, Number(e.target.value)))}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="mh-rate" className="block text-sm font-medium text-slate-700">
                        Bank Interest Rate (% p.a.)
                      </label>
                      <input
                        id="mh-rate"
                        type="number"
                        min={0}
                        max={25}
                        step={0.1}
                        value={mhRate}
                        onChange={(e) => setMhRate(Math.max(0, Math.min(25, Number(e.target.value))))}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="mh-years" className="block text-sm font-medium text-slate-700">
                        Loan Duration (Years)
                      </label>
                      <input
                        id="mh-years"
                        type="number"
                        min={1}
                        max={20}
                        value={mhYears}
                        onChange={(e) => setMhYears(Math.max(1, Math.min(20, Number(e.target.value))))}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm tabular-nums"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="mh-zone" className="block text-sm font-medium text-slate-700">
                      Taluka Category (Zone)
                    </label>
                    <select
                      id="mh-zone"
                      value={mhZone}
                      onChange={(e) => setMhZone(e.target.value as 'A' | 'B' | 'C' | 'D')}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                    >
                      <option value="A">Zone A (Developed)</option>
                      <option value="B">Zone B</option>
                      <option value="C">Zone C</option>
                      <option value="D">Zone D / D+ / No-Industry</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mh-owner" className="block text-sm font-medium text-slate-700">
                      Owner / Promoter Type
                    </label>
                    <select
                      id="mh-owner"
                      value={mhOwner}
                      onChange={(e) => setMhOwner(e.target.value as 'general' | 'special')}
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                    >
                      <option value="general">General Category</option>
                      <option value="special">Women / SC / ST / Special Category</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl bg-[#0B214D] p-5 text-white">
                      <p className="text-xs text-slate-300">Configured Subvention Rate</p>
                      <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-[#FFC906]">
                        {mhSubventionRate.toFixed(2)}%
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-5">
                      <p className="text-xs text-slate-500">Indicative Monthly EMI Saving</p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
                        {formatInr(Math.max(0, mhBefore.emi - mhAfter.emi))}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#0F98DD]/30 bg-[#EBF6FC] p-5">
                      <p className="text-xs text-[#0B214D]">Indicative Total Saving</p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0B214D]">
                        {formatInrCompact(Math.max(0, mhBefore.totalInterest - mhAfter.totalInterest))}
                      </p>
                    </div>
                  </div>

                  {/* Active Admin-Configured Parameters Table */}
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="mb-2 text-xs font-semibold text-slate-700">
                      Active Admin-Configured Parameters
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500">
                            <th className="py-1.5 pr-3 font-medium">Parameter</th>
                            <th className="py-1.5 pr-3 font-medium text-right">Value</th>
                            <th className="py-1.5 font-medium">Note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {mhCalcConfig?.parameters.map((p) => (
                            <tr key={p.id}>
                              <td className="py-2 pr-3 font-medium text-slate-800">{p.label}</td>
                              <td className="py-2 pr-3 text-right font-mono tabular-nums text-slate-900">
                                {p.value} {p.unit}
                              </td>
                              <td className="py-2 text-slate-500">{p.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Mandatory Disclaimer */}
            <p className="mt-8 rounded-lg border border-[#0F98DD]/25 bg-[#EBF6FC] px-4 py-3 text-xs leading-relaxed text-[#0B214D]">
              <strong>Indicative Estimate Disclaimer:</strong> {activeCalc.disclaimer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
