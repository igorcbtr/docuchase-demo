import { useState } from 'react';
import { Mail, Send, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { isDocMissingForClient } from '../state/useDocuChaseStore';
import type { ClientCompany, Locale } from '../types/docuchase';

interface ReminderModalProps {
  debtors: ClientCompany[];
  locale: Locale;
  t: Translations;
  onClose: () => void;
  onSend: (company: ClientCompany, channel: 'Telegram' | 'Email') => void;
}

export function ReminderModal({
  debtors,
  locale,
  t,
  onClose,
  onSend,
}: ReminderModalProps) {
  const [selectedId, setSelectedId] = useState<string>(debtors[0]?.id ?? '');
  const [channel, setChannel] = useState<'Telegram' | 'Email'>('Telegram');

  const selectedCompany = debtors.find((c) => c.id === selectedId) ?? debtors[0];
  const missingDocs = selectedCompany
    ? selectedCompany.docs.filter(isDocMissingForClient)
    : [];

  const messagePreview = selectedCompany
    ? t.buildReminderBody({
        contactName: selectedCompany.contactName,
        companyName: selectedCompany.name,
        deadline: selectedCompany.deadline,
        missingTitles: missingDocs.map((d) => d.title[locale]),
        magicUrl: `https://docuchase.app/m/${selectedCompany.magicToken}`,
      })
    : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-testid="reminder-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 p-4 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#E8E6DC] bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E8E6DC] bg-[#FAF9F5] px-5 py-4">
          <div>
            <h2 className="font-serif text-2xl text-[#141413]">
              {t.reminderModalTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[#5E5D59]">{t.reminderModalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancelBtn}
            className="rounded-lg border border-[#E8E6DC] bg-white p-1.5 text-[#5E5D59] hover:text-[#141413]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {!selectedCompany ? (
            <p className="rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] p-4 text-sm text-[#5E5D59]">
              {t.reminderNoDebtors}
            </p>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-[#5E5D59]">
                    {t.reminderSelectClient}
                  </span>
                  <select
                    value={selectedCompany.id}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E8E6DC] bg-[#FAF9F5] px-3 py-2 text-sm text-[#141413] outline-none focus:border-[#C96442]"
                  >
                    {debtors.map((company) => {
                      const count = company.docs.filter(isDocMissingForClient).length;
                      return (
                        <option key={company.id} value={company.id}>
                          {company.name} ({count})
                        </option>
                      );
                    })}
                  </select>
                </label>

                <div>
                  <span className="text-xs font-medium text-[#5E5D59]">
                    {t.reminderChannelLabel}
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#E8E6DC] bg-[#F4F2EA] p-1">
                    <button
                      type="button"
                      onClick={() => setChannel('Telegram')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        channel === 'Telegram'
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-[#5E5D59]'
                      }`}
                    >
                      <Send className="h-3.5 w-3.5 text-[#C96442]" />
                      <span>Telegram</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setChannel('Email')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        channel === 'Email'
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-[#5E5D59]'
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C96442]" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#141413]">
                    {selectedCompany.contactName} ({selectedCompany.contactChannel})
                  </span>
                  <span className="text-[#9A5B13]">{t.reminderMissingOnlyNote}</span>
                </div>
                <pre
                  data-testid="reminder-preview-text"
                  className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#E8E6DC] bg-[#FAF9F5] p-3.5 font-sans text-xs leading-relaxed text-[#141413]"
                >
                  {messagePreview}
                </pre>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E8E6DC] bg-[#FAF9F5] px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E8E6DC] bg-white px-4 py-2 text-xs font-medium text-[#5E5D59] hover:text-[#141413]"
          >
            {t.cancelBtn}
          </button>
          {selectedCompany && (
            <button
              type="button"
              data-testid="confirm-send-reminder"
              onClick={() => onSend(selectedCompany, channel)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C96442] px-4 py-2 text-xs font-medium text-white hover:bg-[#B55434]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.reminderSendBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
