import { useState } from 'react';
import {
  BellRing,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  XCircle,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import {
  getCompanyProgress,
  isDocMissingForClient,
} from '../state/useDocuChaseStore';
import type { ClientCompany, Locale } from '../types/docuchase';
import {
  downloadHandoverActSample,
  downloadMonthlyArchiveSample,
} from '../utils/exportArtifacts';
import { ReminderModal } from './ReminderModal';
import { StatusBadge } from './StatusBadge';

type FilterTab = 'all' | 'debtors' | 'pending';

interface AccountantDashboardProps {
  companies: ClientCompany[];
  locale: Locale;
  t: Translations;
  onApproveDoc: (companyId: string, docId: string) => void;
  onRejectDoc: (companyId: string, docId: string, reason: string) => void;
  onOpenClientPhone: (companyId: string) => void;
  onMarkReminded: (companyId: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function AccountantDashboard({
  companies,
  locale,
  t,
  onApproveDoc,
  onRejectDoc,
  onOpenClientPhone,
  onMarkReminded,
  onNotify,
}: AccountantDashboardProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    primex: true,
  });
  const [rejectingDocId, setRejectingDocId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [reminderOpen, setReminderOpen] = useState(false);

  const debtors = companies.filter((c) => c.docs.some(isDocMissingForClient));
  const pendingCompanies = companies.filter((c) =>
    c.docs.some((d) => d.status === 'ai_verified')
  );
  const totalApproved = companies.reduce(
    (sum, c) => sum + c.docs.filter((d) => d.status === 'approved').length,
    0
  );
  const totalDocs = companies.reduce((sum, c) => sum + c.docs.length, 0);

  const visibleCompanies = companies.filter((company) => {
    if (filter === 'debtors') return company.docs.some(isDocMissingForClient);
    if (filter === 'pending') return company.docs.some((d) => d.status === 'ai_verified');
    return true;
  });

  const toggleExpand = (companyId: string) => {
    setExpandedIds((prev) => ({ ...prev, [companyId]: !prev[companyId] }));
  };

  const openRejectForm = (docId: string) => {
    setRejectingDocId(docId);
    setRejectReason('');
  };

  const submitReject = (companyId: string, docId: string, docTitle: string) => {
    const trimmed = rejectReason.trim() || t.rejectQuickChips[0];
    onRejectDoc(companyId, docId, trimmed);
    setRejectingDocId(null);
    setRejectReason('');
    onNotify(t.rejectedToast(docTitle), 'info');
  };

  return (
    <div className="space-y-6">
      {/* Editorial Header + Action Toolbar */}
      <section className="rounded-3xl border border-[#E8E6DC] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-serif text-3xl leading-tight text-[#141413] sm:text-4xl">
              {t.dashboardTitle}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#5E5D59]">
              {t.dashboardSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="remind-debtors-btn"
              onClick={() => setReminderOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#C96442] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B55434]"
            >
              <BellRing className="h-3.5 w-3.5 shrink-0" />
              <span>{t.remindDebtorsBtn}</span>
            </button>

            <button
              type="button"
              data-testid="download-archive-btn"
              onClick={() => {
                downloadMonthlyArchiveSample(companies, locale);
                onNotify(t.exportedArchiveToast);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3.5 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#D5D1C3] hover:bg-[#F4F2EA]"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#C96442]" />
              <span>{t.downloadArchiveBtn}</span>
            </button>

            <button
              type="button"
              data-testid="download-act-btn"
              onClick={() => {
                downloadHandoverActSample(companies, locale);
                onNotify(t.exportedActToast);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E8E6DC] bg-white px-3.5 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#D5D1C3] hover:bg-[#FAF9F5]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-[#1F6E50]" />
              <span>{t.downloadActBtn}</span>
            </button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#E8E6DC] bg-[#FAF9F5] p-3.5">
            <div className="text-xs text-[#5E5D59]">{t.kpiTotalCompanies}</div>
            <div className="mt-1 font-serif text-3xl text-[#141413]">
              {companies.length}
            </div>
          </div>
          <div className="rounded-2xl border border-[#ECC3CA] bg-[#FCF0F2]/60 p-3.5">
            <div className="text-xs text-[#9B2C3E]">{t.kpiDebtors}</div>
            <div className="mt-1 font-serif text-3xl text-[#9B2C3E]">
              {debtors.length}
            </div>
          </div>
          <div className="rounded-2xl border border-[#F1D7A6] bg-[#FDF6E9]/70 p-3.5">
            <div className="text-xs text-[#9A5B13]">{t.kpiPendingReview}</div>
            <div className="mt-1 font-serif text-3xl text-[#9A5B13]">
              {pendingCompanies.length}
            </div>
          </div>
          <div className="rounded-2xl border border-[#BFE3D1] bg-[#ECF7F1]/65 p-3.5">
            <div className="text-xs text-[#1F6E50]">{t.kpiApprovedDocs}</div>
            <div className="mt-1 font-serif text-3xl text-[#1F6E50]">
              {totalApproved}
              <span className="font-mono text-sm text-[#1F6E50]/75">
                /{totalDocs}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: 'all', label: `${t.filterAll} (${companies.length})` },
            { key: 'debtors', label: `${t.filterDebtors} (${debtors.length})` },
            { key: 'pending', label: `${t.filterPending} (${pendingCompanies.length})` },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              data-testid={`filter-${tab.key}`}
              onClick={() => setFilter(tab.key)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#141413] bg-[#141413] text-[#FAF9F5]'
                  : 'border-[#E8E6DC] bg-white text-[#5E5D59] hover:text-[#141413]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Company Accordion List */}
      <div className="space-y-3">
        {visibleCompanies.map((company) => {
          const progress = getCompanyProgress(company);
          const isExpanded = Boolean(expandedIds[company.id]);
          const hasMissing = progress.missingCount > 0;

          return (
            <article
              key={company.id}
              data-testid={`company-card-${company.id}`}
              className="overflow-hidden rounded-2xl border border-[#E8E6DC] bg-white shadow-xs"
            >
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <button
                  type="button"
                  onClick={() => toggleExpand(company.id)}
                  className="flex min-w-0 flex-1 items-start gap-3 text-left"
                >
                  <div className="mt-0.5 rounded-lg border border-[#E8E6DC] bg-[#FAF9F5] p-1.5 text-[#5E5D59]">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h2 className="text-base font-semibold text-[#141413]">
                        {company.name}
                      </h2>
                      <span className="font-mono text-xs text-[#5E5D59]">
                        IDNO {company.idno}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E5D59]">
                      <span>{company.contactName}</span>
                      <span className="font-mono">{company.contactChannel}</span>
                      {company.lastRemindedAt && (
                        <span className="text-[#9A5B13]">
                          {t.remindedAtPrefix} {company.lastRemindedAt}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-2.5 pl-10 sm:pl-0">
                  <span
                    data-testid={`company-progress-${company.id}`}
                    className={`rounded-full border px-2.5 py-1 font-mono text-xs font-medium ${
                      hasMissing
                        ? 'border-[#ECC3CA] bg-[#FCF0F2] text-[#9B2C3E]'
                        : 'border-[#BFE3D1] bg-[#ECF7F1] text-[#1F6E50]'
                    }`}
                  >
                    {progress.done}/{progress.total}
                  </span>

                  <button
                    type="button"
                    data-testid={`open-phone-${company.id}`}
                    onClick={() => onOpenClientPhone(company.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#141413] hover:border-[#D5D1C3]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#C96442]" />
                    <span>{t.openClientPhone}</span>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="divide-y divide-[#E8E6DC] border-t border-[#E8E6DC] bg-[#FAF9F5]/55">
                  {company.docs.map((doc) => {
                    const isRejecting = rejectingDocId === doc.id;
                    const canReview =
                      doc.status === 'ai_verified' ||
                      doc.status === 'approved' ||
                      doc.status === 'blurry_warning';

                    return (
                      <div
                        key={doc.id}
                        data-testid={`accountant-doc-${doc.id}`}
                        className="px-4 py-3.5 sm:px-5"
                      >
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium text-[#141413]">
                                {doc.title[locale]}
                              </span>
                              <StatusBadge
                                status={doc.status}
                                label={t.statusLabels[doc.status]}
                              />
                            </div>

                            {doc.fileName && (
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E5D59]">
                                <span className="inline-flex items-center gap-1 font-mono text-[#141413]">
                                  <FileText className="h-3.5 w-3.5 text-[#C96442]" />
                                  {doc.fileName}
                                </span>
                                {doc.extracted && (
                                  <span>
                                    {doc.extracted.vendor} •{' '}
                                    <span className="font-mono font-medium text-[#141413]">
                                      {doc.extracted.amount}
                                    </span>{' '}
                                    • <span className="font-mono">{doc.extracted.date}</span>
                                  </span>
                                )}
                                {doc.updatedAt && (
                                  <span className="font-mono text-[11px] text-[#87857F]">
                                    {doc.updatedAt}
                                  </span>
                                )}
                              </div>
                            )}

                            {doc.status === 'rejected' && doc.rejectionReason && (
                              <p className="text-xs font-medium text-[#9B2C3E]">
                                {t.rejectedBannerPrefix} {doc.rejectionReason}
                              </p>
                            )}
                          </div>

                          {canReview && (
                            <div className="flex flex-wrap items-center gap-2">
                              {doc.status !== 'approved' && (
                                <button
                                  type="button"
                                  data-testid={`approve-doc-${doc.id}`}
                                  onClick={() => {
                                    onApproveDoc(company.id, doc.id);
                                    onNotify(t.approvedToast(doc.title[locale]));
                                  }}
                                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#BFE3D1] bg-[#ECF7F1] px-3 py-1.5 text-xs font-medium text-[#1F6E50] hover:bg-[#ddf0e6]"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  <span>{t.approveBtn}</span>
                                </button>
                              )}

                              <button
                                type="button"
                                data-testid={`reject-doc-${doc.id}`}
                                onClick={() => openRejectForm(doc.id)}
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#ECC3CA] bg-white px-3 py-1.5 text-xs font-medium text-[#9B2C3E] hover:bg-[#FCF0F2]"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                <span>{t.rejectBtn}</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {isRejecting && (
                          <div className="mt-3 rounded-2xl border border-[#ECC3CA] bg-white p-3.5">
                            <div className="mb-2 flex flex-wrap gap-1.5">
                              {t.rejectQuickChips.map((chip) => (
                                <button
                                  key={chip}
                                  type="button"
                                  onClick={() => setRejectReason(chip)}
                                  className="rounded-lg border border-[#E8E6DC] bg-[#FAF9F5] px-2.5 py-1 text-[11px] text-[#5E5D59] hover:border-[#C96442] hover:text-[#141413]"
                                >
                                  {chip}
                                </button>
                              ))}
                            </div>

                            <div className="flex flex-col gap-2 sm:flex-row">
                              <input
                                type="text"
                                data-testid={`reject-reason-input-${doc.id}`}
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                placeholder={t.rejectReasonPlaceholder}
                                className="min-w-0 flex-1 rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3 py-2 text-xs text-[#141413] outline-none focus:border-[#C96442]"
                              />
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  data-testid={`confirm-reject-${doc.id}`}
                                  onClick={() =>
                                    submitReject(company.id, doc.id, doc.title[locale])
                                  }
                                  className="rounded-xl bg-[#9B2C3E] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#822232]"
                                >
                                  {t.confirmRejectBtn}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setRejectingDocId(null)}
                                  className="rounded-xl border border-[#E8E6DC] bg-white px-3 py-2 text-xs text-[#5E5D59] hover:text-[#141413]"
                                >
                                  {t.cancelBtn}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {reminderOpen && (
        <ReminderModal
          debtors={debtors}
          locale={locale}
          t={t}
          onClose={() => setReminderOpen(false)}
          onSend={(company, channel) => {
            onMarkReminded(company.id);
            setReminderOpen(false);
            onNotify(t.reminderSentToast(company.name, channel));
          }}
        />
      )}
    </div>
  );
}
