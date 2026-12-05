import { useCallback, useState } from 'react';
import { Toast, type ToastMessage } from './components/Toast';
import { TopBar } from './components/TopBar';
import { TRANSLATIONS } from './i18n/translations';
import { getCompanyProgress, useDocuChaseStore } from './state/useDocuChaseStore';

export default function App() {
  const { state, setLocale, setMode, resetDemo } = useDocuChaseStore();
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const t = TRANSLATIONS[state.locale];
  const activeCompany =
    state.companies.find((c) => c.id === state.activeClientId) ?? state.companies[0];
  const progress = getCompanyProgress(activeCompany);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const handleReset = useCallback(() => {
    resetDemo();
    showToast(t.resetDoneToast, 'info');
  }, [resetDemo, showToast, t.resetDoneToast]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      <TopBar
        locale={state.locale}
        mode={state.mode}
        t={t}
        onLocaleChange={setLocale}
        onModeChange={setMode}
        onReset={handleReset}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {state.mode === 'client' ? (
          <section className="mx-auto max-w-[430px] rounded-3xl border border-[#E8E6DC] bg-white p-5 shadow-xs">
            <p className="text-xs font-medium text-[#C96442]">{t.magicLinkBadge}</p>
            <h1 className="mt-1 font-serif text-3xl text-[#141413]">
              {activeCompany.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#5E5D59]">
              IDNO {activeCompany.idno}
            </p>
            <p className="mt-3 text-sm text-[#5E5D59]">
              {t.progressUploaded(progress.done, progress.total)}
            </p>
          </section>
        ) : (
          <section className="rounded-3xl border border-[#E8E6DC] bg-white p-6 shadow-xs">
            <h1 className="font-serif text-3xl text-[#141413]">{t.dashboardTitle}</h1>
            <p className="mt-1 text-sm text-[#5E5D59]">{t.dashboardSubtitle}</p>
          </section>
        )}
      </main>

      <Toast toast={toast} />
    </div>
  );
}
