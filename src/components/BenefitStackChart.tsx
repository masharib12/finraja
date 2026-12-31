import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { HomepageData } from '../types/cms.ts';

export function BenefitStackChart({ example }: { example: HomepageData['benefitExample'] }) {
  const row: Record<string, string | number> = {
    name: `₹${example.projectCostCr} Cr Project`,
  };
  for (const c of example.components) {
    row[c.label] = c.amountCr;
  }

  const totalIncentives = example.components
    .slice(1)
    .reduce((sum, item) => sum + item.amountCr, 0);

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-xs font-semibold text-[#0F98DD]">Illustrative Capital Breakdown</p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
          ₹{totalIncentives} Cr of ₹{example.projectCostCr} Cr illustrated as incentive layers
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{example.subtitle}</p>
        <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
          {example.components.map((comp) => (
            <li key={comp.label} className="flex items-start justify-between gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: comp.color }}
                  aria-hidden="true"
                />
                <div>
                  <span className="font-medium text-slate-900">{comp.label}</span>
                  <p className="text-xs text-slate-500">{comp.note}</p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-slate-900">
                ₹{comp.amountCr} Cr
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-slate-500">{example.disclaimer}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Stacked Project Cost Structure (₹ Crore)
          </h4>
          <span className="text-xs text-slate-500">Illustrative only</span>
        </div>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[row]} margin={{ top: 12, right: 20, left: 0, bottom: 8 }} barSize={140}>
              <XAxis dataKey="name" tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} unit=" Cr" />
              <Tooltip
                cursor={{ fill: 'rgba(11, 31, 58, 0.04)' }}
                formatter={(val) => [`₹${val} Cr`, '']}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              {example.components.map((comp) => (
                <Bar
                  key={comp.label}
                  dataKey={comp.label}
                  stackId="project"
                  fill={comp.color}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
