import { useCallback, useState } from 'react';
import { ClientMagicLinkView } from './components/ClientMagicLinkView';
import { Toast, type ToastMessage } from './components/Toast';
import { TopBar } from './components/TopBar';
import { TRANSLATIONS } from './i18n/translations';
import { useDocuChaseStore } from './state/useDocuChaseStore';

export default function App() {
  const {
    state,
    setLocale,
    setMode,
    startScanningDoc,
    completeDemoClearUpload,
    completeRealFileUpload,
    markBlurryDemo,
    toggleNoActivity,
    resetDemo,
  } = useDocuChaseStore();
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const t = TRANSLATIONS[state.locale];
  const activeCompany =
    state.companies.find((c) => c.id === state.activeClientId) ?? state.companies[0];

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

      <main className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
        {state.mode === 'client' ? (
          <ClientMagicLinkView
            company={activeCompany}
            locale={state.locale}
            t={t}
            onStartScan={startScanningDoc}
            onDemoClearDone={completeDemoClearUpload}
            onRealFileDone={completeRealFileUpload}
            onDemoBlurry={markBlurryDemo}
            onToggleNoActivity={toggleNoActivity}
            onNotify={showToast}
          />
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
