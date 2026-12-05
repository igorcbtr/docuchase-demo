import { FileCheck2, RotateCcw, Smartphone, BriefcaseBusiness } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { AppMode, Locale } from '../types/docuchase';

interface TopBarProps {
  locale: Locale;
  mode: AppMode;
  t: Translations;
  onLocaleChange: (locale: Locale) => void;
  onModeChange: (mode: AppMode) => void;
  onReset: () => void;
}

const LOCALES: Locale[] = ['ro', 'ru', 'en'];

export function TopBar({
  locale,
  mode,
  t,
  onLocaleChange,
  onModeChange,
  onReset,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8E6DC] bg-[#FAF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E8E6DC] bg-white text-[#C96442]">
              <FileCheck2 className="h-4.5 w-4.5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl leading-none tracking-tight text-[#141413]">
                  DocuChase
                </span>
                <span className="hidden font-mono text-[11px] text-[#87857F] sm:inline">
                  v0.1
                </span>
              </div>
              <p className="truncate text-xs text-[#5E5D59]">{t.brandTagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 lg:hidden">
            <div
              className="inline-flex rounded-lg border border-[#E8E6DC] bg-white p-0.5"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => {
                const active = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    data-testid={`lang-${loc}-mobile`}
                    onClick={() => onLocaleChange(loc)}
                    className={`rounded-md px-2 py-1 font-mono text-xs font-medium uppercase transition-colors ${
                      active
                        ? 'bg-[#141413] text-[#FAF9F5]'
                        : 'text-[#5E5D59] hover:text-[#141413]'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onReset}
              title={t.resetDemo}
              aria-label={t.resetDemo}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E6DC] bg-white text-[#5E5D59] transition-colors hover:border-[#D5D1C3] hover:text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div
            className="grid w-full grid-cols-2 rounded-xl border border-[#E8E6DC] bg-[#F4F2EA] p-1 sm:inline-flex sm:w-auto"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'client'}
              data-testid="mode-client"
              onClick={() => onModeChange('client')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                mode === 'client'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#5E5D59] hover:text-[#141413]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#C96442]" />
              <span className="truncate">{t.modeClient}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'accountant'}
              data-testid="mode-accountant"
              onClick={() => onModeChange('accountant')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                mode === 'accountant'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#5E5D59] hover:text-[#141413]'
              }`}
            >
              <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0 text-[#C96442]" />
              <span className="truncate">{t.modeAccountant}</span>
            </button>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <div
              className="inline-flex rounded-xl border border-[#E8E6DC] bg-white p-1"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => {
                const active = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    data-testid={`lang-${loc}`}
                    onClick={() => onLocaleChange(loc)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium uppercase transition-colors ${
                      active
                        ? 'bg-[#141413] text-[#FAF9F5]'
                        : 'text-[#5E5D59] hover:bg-[#FAF9F5] hover:text-[#141413]'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              data-testid="reset-demo"
              onClick={onReset}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E8E6DC] bg-white px-3 py-1.5 text-xs font-medium text-[#5E5D59] transition-colors hover:border-[#D5D1C3] hover:text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.resetDemo}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
