import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import type { WebsiteBranding } from '../types/cms.ts';

export function FinrajaPreloader({
  branding,
  ready = true,
  previewMode = false,
  onClosePreview,
}: {
  branding?: WebsiteBranding;
  ready?: boolean;
  previewMode?: boolean;
  onClosePreview?: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (previewMode) return true;
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem('finraja_preloader_seen') !== '1';
  });
  const [logoFailed, setLogoFailed] = useState(false);

  const enabled = previewMode ? true : branding?.preloaderEnabled !== false;
  const duration = Math.min(3000, Math.max(300, branding?.preloaderDuration ?? 900));
  const bg = branding?.preloaderBackground || '#FFFFFF';
  const animStyle = branding?.preloaderAnimation || 'rocket_launch';
  const showProgress = branding?.preloaderShowProgress !== false;
  const logoSrc = branding?.preloaderLogo || branding?.primaryLogo || '';
  const primaryBlue = branding?.brandColours?.primaryBlue || '#0F98DD';
  const navy = branding?.brandColours?.secondaryNavy || '#0B214D';
  const yellow = branding?.brandColours?.accentYellow || '#FFC906';
  const orange = branding?.brandColours?.accentOrange || '#FDA608';

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

  useEffect(() => {
    if (previewMode) return;
    if (!enabled) {
      setVisible(false);
      return;
    }
    if (!visible || !ready) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('finraja_preloader_seen', '1');
      } catch {
        // Ignore restricted storage contexts
      }
    }, shouldReduceMotion ? 150 : duration);

    return () => window.clearTimeout(timer);
  }, [enabled, visible, ready, duration, previewMode, shouldReduceMotion]);

  if (!enabled && !previewMode) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="finraja-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
          style={{ backgroundColor: bg }}
          role="status"
          aria-live="polite"
          aria-label="Loading Finraja website"
        >
          {/* Subtle ambient radial glow using official logo colors */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at 25% 30%, ${primaryBlue}33 0%, transparent 45%), radial-gradient(circle at 75% 70%, ${yellow}40 0%, transparent 45%)`,
            }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center">
            {/* Rocket-inspired accent badge */}
            {animStyle === 'rocket_launch' && (
              <div className="mb-5 flex flex-col items-center" aria-hidden="true">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full shadow-sm ${
                    shouldReduceMotion ? '' : 'animate-finraja-rocket'
                  }`}
                  style={{
                    backgroundColor: `${primaryBlue}18`,
                    color: primaryBlue,
                  }}
                >
                  <Rocket className="h-5 w-5 -rotate-45" />
                </div>
                <span
                  className={`-mt-1 h-4 w-1.5 rounded-full ${
                    shouldReduceMotion ? '' : 'animate-finraja-thrust'
                  }`}
                  style={{
                    background: `linear-gradient(to bottom, ${orange}, ${yellow}, transparent)`,
                  }}
                />
              </div>
            )}

            {/* Official Finraja logo */}
            {logoSrc && !logoFailed ? (
              <motion.img
                src={logoSrc}
                alt={branding?.logoAltText || 'Finraja — Idea to Launch'}
                onError={() => setLogoFailed(true)}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={
                  animStyle === 'pulse_glow' && !shouldReduceMotion
                    ? { opacity: [0.85, 1, 0.85], scale: [0.98, 1.02, 0.98] }
                    : { opacity: 1, scale: 1 }
                }
                transition={
                  animStyle === 'pulse_glow' && !shouldReduceMotion
                    ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }
                className="h-auto w-[min(280px,72vw)] object-contain"
              />
            ) : (
              <div className="text-center">
                <p className="font-display text-3xl font-bold tracking-tight" style={{ color: navy }}>
                  <span style={{ color: primaryBlue }}>fin</span>raja.com
                </p>
                <p className="mt-1 text-xs font-medium tracking-widest uppercase" style={{ color: orange }}>
                  Idea to Launch
                </p>
              </div>
            )}

            {/* Branded progress bar */}
            {showProgress && (
              <div className="mt-7 h-1 w-52 overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className={`h-full w-full rounded-full ${
                    shouldReduceMotion ? '' : 'animate-finraja-progress'
                  }`}
                  style={{
                    background: `linear-gradient(90deg, ${navy} 0%, ${primaryBlue} 45%, ${yellow} 80%, ${orange} 100%)`,
                  }}
                />
              </div>
            )}

            {previewMode && onClosePreview && (
              <button
                type="button"
                onClick={onClosePreview}
                className="mt-8 rounded-lg px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                style={{ backgroundColor: navy }}
              >
                Close Preview
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
