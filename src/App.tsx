import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CmsProvider, useCms } from './context/CmsContext.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { FinrajaPreloader } from './components/FinrajaPreloader.tsx';
import { HomePage } from './pages/HomePage.tsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function PublicLayout() {
  const { data, loading, error, refresh } = useCms();
  if (error && !loading) return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] px-4 text-center">
      <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="font-display text-xl font-bold text-[#0B214D]">Unable to load website content</h1>
        <p className="mt-2 text-sm text-slate-600">{error}</p>
        <button type="button" onClick={() => void refresh()} className="mt-5 rounded-lg bg-[#0F98DD] px-5 py-2.5 text-sm font-semibold text-white">Retry</button>
      </div>
    </div>
  );
  return <div className="flex min-h-screen flex-col">
    <FinrajaPreloader branding={data?.branding} ready={!loading} />
    {!loading && <><Header /><main className="flex-1"><HomePage /></main><Footer /></>}
  </div>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><CmsProvider><BrowserRouter><ScrollManager /><Routes><Route path="*" element={<PublicLayout />} /></Routes></BrowserRouter></CmsProvider></MotionConfig>;
}
