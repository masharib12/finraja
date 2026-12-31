import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';

export function EnquiryForm({
  sourcePage = 'homepage',
  defaultService = '',
  defaultState = '',
  defaultDistrict = '',
  defaultCost = '',
  defaultUnitSize = '',
  defaultStage = '',
  compact = false,
  variant = 'full',
  dark = false,
  title = 'Request an eligibility consultation',
  submitLabel = 'Submit Enquiry',
}: {
  sourcePage?: string;
  defaultService?: string;
  defaultState?: string;
  defaultDistrict?: string;
  defaultCost?: string;
  defaultUnitSize?: string;
  defaultStage?: string;
  compact?: boolean;
  variant?: 'full' | 'registration';
  dark?: boolean;
  title?: string;
  submitLabel?: string;
}) {
  const { data } = useCms();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [serviceOrScheme, setServiceOrScheme] = useState(defaultService);
  const [industry, setIndustry] = useState('');
  const [state, setState] = useState(defaultState || 'Maharashtra');
  const [district, setDistrict] = useState(defaultDistrict);
  const [projectCost, setProjectCost] = useState(defaultCost);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const isRegistration = variant === 'registration';

  const states = data?.states ?? [];
  const services = data?.services ?? [];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (isRegistration && companyName.trim().length < 2) {
      setError('Please enter your company name.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          serviceOrScheme: (serviceOrScheme || defaultService).trim(),
          industry: isRegistration ? companyName.trim() : industry.trim(),
          state: state.trim(),
          district: district.trim(),
          projectCost: projectCost.trim(),
          unitSize: defaultUnitSize,
          projectStage: defaultStage,
          message: isRegistration
            ? `Company Name: ${companyName.trim()}`
            : message.trim(),
          sourcePage,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(json.error || 'Could not submit your enquiry.');
      }
      setSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setCompanyName('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = dark
    ? 'h-10 w-full rounded-lg border border-white/15 bg-[#0B214D] px-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none'
    : 'h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B214D] focus:outline-none';

  const labelClass = dark ? 'mb-1 block text-xs font-medium text-slate-300' : 'mb-1 block text-xs font-medium text-slate-700';

  if (success) {
    return (
      <div
        className={`rounded-xl border p-6 ${
          dark ? 'border-[#0F98DD]/30 bg-[#0B214D] text-white' : 'border-[#0F98DD]/30 bg-[#EBF6FC] text-slate-900'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F98DD]" />
          <div>
            <h3 className="font-display text-base font-semibold">Enquiry received</h3>
            <p className={`mt-1 text-sm ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              Thank you for contacting Finraja. Your enquiry has been saved for our Nagpur advisory desk.
            </p>
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="mt-4 text-xs font-semibold text-[#0F98DD] hover:underline cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl border p-6 ${
        dark
          ? 'border-white/15 bg-[#12316B] text-white'
          : 'border-slate-200 bg-white text-slate-900 shadow-sm'
      }`}
      noValidate
    >
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className={`mt-1 text-xs ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
        We respond during business hours from our Nagpur office.
      </p>

      <div className={`mt-5 grid grid-cols-1 gap-3.5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={`enq-name-${sourcePage}`} className={labelClass}>
            {isRegistration ? 'Name *' : 'Full Name *'}
          </label>
          <input
            id={`enq-name-${sourcePage}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={isRegistration ? 'Enter your name' : 'Your full name'}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`enq-phone-${sourcePage}`} className={labelClass}>
            {isRegistration ? 'Phone *' : 'Phone / WhatsApp *'}
          </label>
          <input
            id={`enq-phone-${sourcePage}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>
        <div className={compact || isRegistration ? '' : 'sm:col-span-2'}>
          <label htmlFor={`enq-email-${sourcePage}`} className={labelClass}>
            {isRegistration ? 'Email *' : 'Email Address *'}
          </label>
          <input
            id={`enq-email-${sourcePage}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>

        {isRegistration ? (
          <div>
            <label htmlFor={`enq-company-${sourcePage}`} className={labelClass}>
              Company Name *
            </label>
            <input
              id={`enq-company-${sourcePage}`}
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Your company name"
              className={inputClass}
            />
          </div>
        ) : compact ? (
          <div>
            <label htmlFor={`enq-dist-${sourcePage}`} className={labelClass}>
              District & Project Cost
            </label>
            <input
              id={`enq-dist-${sourcePage}`}
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g. Nagpur, ₹5 Cr"
              className={inputClass}
            />
          </div>
        ) : (
          <>
            <div>
              <label htmlFor={`enq-service-${sourcePage}`} className={labelClass}>
                Service / Scheme of Interest
              </label>
              <select
                id={`enq-service-${sourcePage}`}
                value={serviceOrScheme}
                onChange={(e) => setServiceOrScheme(e.target.value)}
                className={inputClass}
              >
                <option value="">Select advisory area</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`enq-ind-${sourcePage}`} className={labelClass}>
                Industry / Sector
              </label>
              <input
                id={`enq-ind-${sourcePage}`}
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Food Processing, Textile"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor={`enq-state-${sourcePage}`} className={labelClass}>
                State
              </label>
              <select
                id={`enq-state-${sourcePage}`}
                value={state}
                onChange={(e) => setState(e.target.value)}
                className={inputClass}
              >
                {states.map((st) => (
                  <option key={st.id} value={st.name}>
                    {st.name}
                  </option>
                ))}
                <option value="Other State">Other State / Union Territory</option>
              </select>
            </div>
            <div>
              <label htmlFor={`enq-dist-${sourcePage}`} className={labelClass}>
                District
              </label>
              <input
                id={`enq-dist-${sourcePage}`}
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Nagpur, Pune"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`enq-cost-${sourcePage}`} className={labelClass}>
                Estimated Project Cost
              </label>
              <input
                id={`enq-cost-${sourcePage}`}
                type="text"
                value={projectCost}
                onChange={(e) => setProjectCost(e.target.value)}
                placeholder="e.g. ₹5 Crore (plant & machinery + civil)"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`enq-msg-${sourcePage}`} className={labelClass}>
                Project Brief
              </label>
              <textarea
                id={`enq-msg-${sourcePage}`}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief outline of your project or compliance requirement..."
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B214D] focus:outline-none"
              />
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FDA608] text-sm font-semibold text-[#0B214D] transition-colors hover:bg-[#FFC906] disabled:opacity-60 cursor-pointer"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{submitting ? 'Submitting...' : submitLabel}</span>
      </button>
    </form>
  );
}
