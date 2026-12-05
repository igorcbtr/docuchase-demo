import { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FileText,
  KeyRound,
  MinusCircle,
  ScanLine,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { getCompanyProgress } from '../state/useDocuChaseStore';
import type { ClientCompany, DocItem, Locale } from '../types/docuchase';
import { StatusBadge } from './StatusBadge';

interface ClientMagicLinkViewProps {
  company: ClientCompany;
  locale: Locale;
  t: Translations;
  onStartScan: (companyId: string, docId: string) => void;
  onDemoClearDone: (companyId: string, docId: string) => void;
  onRealFileDone: (companyId: string, docId: string, fileName: string) => void;
  onDemoBlurry: (companyId: string, docId: string) => void;
  onToggleNoActivity: (companyId: string, docId: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function ClientMagicLinkView({
  company,
  locale,
  t,
  onStartScan,
  onDemoClearDone,
  onRealFileDone,
  onDemoBlurry,
  onToggleNoActivity,
  onNotify,
}: ClientMagicLinkViewProps) {
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const progress = getCompanyProgress(company);
  const percent = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  const handleDemoClear = (doc: DocItem) => {
    onStartScan(company.id, doc.id);
    const timer = window.setTimeout(() => {
      onDemoClearDone(company.id, doc.id);
      onNotify(t.uploadedToast('2026-11_Lukoil_1450MDL.pdf'));
    }, 1200);
    timersRef.current.push(timer);
  };

  const handleRealFile = (doc: DocItem, file: File | undefined) => {
    if (!file) return;
    const rawName = file.name;
    onStartScan(company.id, doc.id);
    const timer = window.setTimeout(() => {
      onRealFileDone(company.id, doc.id, rawName);
      onNotify(t.uploadedToast(rawName));
    }, 1200);
    timersRef.current.push(timer);
  };

  return (
    <div className="mx-auto w-full max-w-[430px] min-w-0">
      <div className="overflow-hidden rounded-[28px] border border-[#E8E6DC] bg-white shadow-[0_12px_36px_-18px_rgba(20,20,19,0.16)]">
        {/* Magic-Link Header */}
        <div className="border-b border-[#E8E6DC] bg-[#FAF9F5]/75 px-4 pt-5 pb-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E6DC] bg-white px-2.5 py-1 text-xs font-medium text-[#C96442]">
              <KeyRound className="h-3.5 w-3.5 shrink-0" />
              <span>{t.magicLinkBadge}</span>
            </span>
            <span className="font-mono text-[11px] text-[#87857F]">
              #{company.magicToken}
            </span>
          </div>

          <h1
            data-testid="client-company-name"
            className="mt-3 font-serif text-[30px] leading-[1.1] tracking-tight text-[#141413]"
          >
            {company.name}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5E5D59]">
            <span className="font-mono font-medium text-[#141413]">
              IDNO {company.idno}
            </span>
            <span>{company.contactName}</span>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#5E5D59]">
            {t.magicLinkSub}
          </p>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[#E8E6DC] bg-white px-3 py-2">
              <div className="text-[11px] text-[#87857F]">{t.periodLabel}</div>
              <div className="mt-0.5 text-sm font-medium text-[#141413]">
                {t.periodValue}
              </div>
            </div>
            <div className="rounded-xl border border-[#E8E6DC] bg-white px-3 py-2">
              <div className="text-[11px] text-[#87857F]">{t.deadlineLabel}</div>
              <div className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[#141413]">
                <Calendar className="h-3.5 w-3.5 text-[#C96442]" />
                <span>{company.deadline}</span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 rounded-2xl border border-[#E8E6DC] bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span
                data-testid="client-progress"
                className="text-sm font-semibold text-[#141413]"
              >
                {t.progressUploaded(progress.done, progress.total)}
              </span>
              <span className="font-mono text-xs font-medium text-[#C96442]">
                {percent}%
              </span>
            </div>
            <div
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F4F2EA]"
              role="progressbar"
              aria-valuenow={progress.done}
              aria-valuemin={0}
              aria-valuemax={progress.total}
            >
              <div
                className="h-full rounded-full bg-[#C96442] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3 p-4 sm:p-5">
          {progress.done === progress.total && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#BFE3D1] bg-[#ECF7F1] p-3.5 text-[#1F6E50]">
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-semibold">{t.allDoneBannerTitle}</div>
                <p className="mt-0.5 text-xs leading-relaxed opacity-90">
                  {t.allDoneBannerSub}
                </p>
              </div>
            </div>
          )}

          {company.docs.map((doc) => {
            const needsAction =
              doc.status === 'missing' ||
              doc.status === 'blurry_warning' ||
              doc.status === 'rejected';
            const isScanning = doc.status === 'scanning';
            const isNoActivity = doc.status === 'no_activity';

            return (
              <article
                key={doc.id}
                data-testid={`client-doc-${doc.id}`}
                className={`rounded-2xl border p-3.5 transition-colors ${
                  doc.status === 'blurry_warning' || doc.status === 'rejected'
                    ? 'border-[#ECC3CA] bg-[#FCF0F2]/55'
                    : doc.status === 'approved'
                      ? 'border-[#BFE3D1] bg-[#ECF7F1]/40'
                      : 'border-[#E8E6DC] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-semibold leading-snug text-[#141413]">
                      {doc.title[locale]}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5E5D59]">
                      {doc.hint[locale]}
                    </p>
                  </div>
                  <StatusBadge status={doc.status} label={t.statusLabels[doc.status]} />
                </div>

                {/* 1.2s AI scanning state */}
                {isScanning && (
                  <div
                    data-testid={`scanning-state-${doc.id}`}
                    className="mt-3 overflow-hidden rounded-xl border border-[#F1D7A6] bg-[#FDF6E9] p-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#9A5B13]">
                      <ScanLine className="h-4 w-4 shrink-0 animate-pulse" />
                      <span>{t.aiScanningTitle}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#9A5B13]/85">{t.aiScanningSub}</p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1D7A6]/60">
                      <div className="animate-ai-scan h-full w-1/2 rounded-full bg-[#C96442]" />
                    </div>
                  </div>
                )}

                {/* Blurry AI warning */}
                {doc.status === 'blurry_warning' && (
                  <div
                    data-testid={`blurry-warning-${doc.id}`}
                    className="mt-3 flex items-start gap-2 rounded-xl border border-[#ECC3CA] bg-white p-3 text-xs leading-relaxed text-[#9B2C3E]"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="font-medium">{t.blurryWarningText}</span>
                  </div>
                )}

                {/* Accountant rejection reason */}
                {doc.status === 'rejected' && doc.rejectionReason && (
                  <div
                    data-testid={`rejection-reason-${doc.id}`}
                    className="mt-3 flex items-start gap-2 rounded-xl border border-[#ECC3CA] bg-white p-3 text-xs leading-relaxed text-[#9B2C3E]"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="min-w-0">
                      <span className="font-semibold">{t.rejectedBannerPrefix} </span>
                      <span>{doc.rejectionReason}</span>
                    </div>
                  </div>
                )}

                {/* Extracted metadata & auto-renamed filename */}
                {(doc.status === 'ai_verified' || doc.status === 'approved') &&
                  doc.fileName && (
                    <div className="mt-3 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] p-2.5">
                      <div className="flex items-center gap-1.5 text-xs text-[#141413]">
                        <FileText className="h-3.5 w-3.5 shrink-0 text-[#C96442]" />
                        <span
                          data-testid={`doc-filename-${doc.id}`}
                          className="min-w-0 truncate font-mono text-xs font-medium"
                        >
                          {doc.fileName}
                        </span>
                      </div>
                      {doc.extracted && (
                        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-[#E8E6DC] pt-2 text-[11px]">
                          <div className="min-w-0">
                            <dt className="text-[#87857F]">{t.vendorLabel}</dt>
                            <dd className="truncate font-medium text-[#141413]">
                              {doc.extracted.vendor}
                            </dd>
                          </div>
                          <div className="min-w-0">
                            <dt className="text-[#87857F]">{t.amountLabel}</dt>
                            <dd className="truncate font-mono font-semibold text-[#141413]">
                              {doc.extracted.amount}
                            </dd>
                          </div>
                          <div className="min-w-0 col-span-2 flex items-center justify-between">
                            <dt className="text-[#87857F]">{t.dateLabel}</dt>
                            <dd className="font-mono text-[#5E5D59]">
                              {doc.extracted.date}
                            </dd>
                          </div>
                        </dl>
                      )}
                    </div>
                  )}

                {/* No activity state */}
                {isNoActivity && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3 py-2 text-xs text-[#5E5D59]">
                    <span className="inline-flex items-center gap-1.5">
                      <MinusCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.noActivityActive}</span>
                    </span>
                  </div>
                )}

                {/* Action buttons (thumb-friendly >= 44px) */}
                {needsAction && (
                  <div className="mt-3 flex flex-col gap-2">
                    <label className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C96442] px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B55434]">
                      <Upload className="h-4 w-4 shrink-0" />
                      <span>{t.uploadRealBtn}</span>
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        className="sr-only"
                        data-testid={`file-input-${doc.id}`}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          handleRealFile(doc, file);
                        }}
                      />
                    </label>

                    <button
                      type="button"
                      data-testid={`demo-upload-clear-${doc.id}`}
                      onClick={() => handleDemoClear(doc)}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#D5D1C3] hover:bg-[#F4F2EA]"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C96442]" />
                      <span className="text-left leading-tight">{t.demoClearBtn}</span>
                    </button>

                    <button
                      type="button"
                      data-testid={`demo-upload-blurry-${doc.id}`}
                      onClick={() => onDemoBlurry(company.id, doc.id)}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#ECC3CA] bg-white px-3 py-2 text-xs font-medium text-[#9B2C3E] transition-colors hover:bg-[#FCF0F2]"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span className="text-left leading-tight">{t.demoBlurryBtn}</span>
                    </button>
                  </div>
                )}

                {/* No-activity toggle */}
                {(doc.status === 'missing' ||
                  doc.status === 'blurry_warning' ||
                  doc.status === 'rejected' ||
                  isNoActivity) && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isNoActivity}
                    data-testid={`toggle-no-activity-${doc.id}`}
                    onClick={() => onToggleNoActivity(company.id, doc.id)}
                    className="mt-2.5 flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-[#E8E6DC] bg-white px-3 py-2 text-left text-xs text-[#5E5D59] transition-colors hover:bg-[#FAF9F5]"
                  >
                    <span className="leading-snug">{t.noActivityToggle}</span>
                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        isNoActivity ? 'bg-[#141413]' : 'bg-[#D5D1C3]'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                          isNoActivity ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
