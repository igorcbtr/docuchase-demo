import type { DocStatus, Locale } from '../types/docuchase';

export interface Translations {
  brandTagline: string;
  modeClient: string;
  modeAccountant: string;
  resetDemo: string;
  resetDoneToast: string;
  periodLabel: string;
  periodValue: string;
  deadlineLabel: string;
  magicLinkBadge: string;
  magicLinkSub: string;
  progressUploaded: (done: number, total: number) => string;
  allDoneBannerTitle: string;
  allDoneBannerSub: string;
  uploadRealBtn: string;
  demoClearBtn: string;
  demoBlurryBtn: string;
  noActivityToggle: string;
  noActivityActive: string;
  aiScanningTitle: string;
  aiScanningSub: string;
  blurryWarningText: string;
  rejectedBannerPrefix: string;
  vendorLabel: string;
  amountLabel: string;
  dateLabel: string;
  renamedFileLabel: string;
  switchClientNote: string;
  statusLabels: Record<DocStatus, string>;

  dashboardTitle: string;
  dashboardSubtitle: string;
  kpiTotalCompanies: string;
  kpiDebtors: string;
  kpiPendingReview: string;
  kpiApprovedDocs: string;
  filterAll: string;
  filterDebtors: string;
  filterPending: string;
  openClientPhone: string;
  approveBtn: string;
  rejectBtn: string;
  rejectReasonPlaceholder: string;
  rejectQuickChips: string[];
  confirmRejectBtn: string;
  cancelBtn: string;
  remindedAtPrefix: string;
  remindDebtorsBtn: string;
  downloadArchiveBtn: string;
  downloadActBtn: string;

  reminderModalTitle: string;
  reminderModalSubtitle: string;
  reminderSelectClient: string;
  reminderChannelLabel: string;
  reminderMissingOnlyNote: string;
  reminderNoDebtors: string;
  reminderSendBtn: string;
  reminderSentToast: (company: string, channel: string) => string;
  approvedToast: (docTitle: string) => string;
  rejectedToast: (docTitle: string) => string;
  uploadedToast: (fileName: string) => string;
  exportedArchiveToast: string;
  exportedActToast: string;
  buildReminderBody: (params: {
    contactName: string;
    companyName: string;
    deadline: string;
    missingTitles: string[];
    magicUrl: string;
  }) => string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  ru: {
    brandTagline: 'Сбор первички без паролей и хаоса',
    modeClient: 'Телефон клиента (Magic-Link)',
    modeAccountant: 'Кабинет бухгалтера',
    resetDemo: 'Сбросить демо',
    resetDoneToast: 'Демо-состояние сброшено к исходному виду',
    periodLabel: 'Период',
    periodValue: 'Ноябрь 2026',
    deadlineLabel: 'Срок сдачи',
    magicLinkBadge: 'Magic-Link без пароля',
    magicLinkSub: 'Персональная ссылка защищена токеном. Вход и регистрация не нужны.',
    progressUploaded: (done, total) => `${done} из ${total} загружено`,
    allDoneBannerTitle: 'Все пункты закрыты',
    allDoneBannerSub: 'Бухгалтер получил комплект документов на финальную сверку.',
    uploadRealBtn: 'Загрузить файл',
    demoClearBtn: 'Демо: Загрузить чёткую фактуру',
    demoBlurryBtn: 'Демо: Загрузить размытый чек',
    noActivityToggle: 'В этом месяце операций по пункту не было',
    noActivityActive: 'Закрыто без файла: операций не было',
    aiScanningTitle: 'AI проверяет документ...',
    aiScanningSub: 'Читаем реквизиты, проверяем резкость и формируем имя файла',
    blurryWarningText: 'Фото размыто: не читается сумма и фискальный код. Пожалуйста, переснимите',
    rejectedBannerPrefix: 'Комментарий бухгалтера:',
    vendorLabel: 'Поставщик',
    amountLabel: 'Сумма',
    dateLabel: 'Дата',
    renamedFileLabel: 'Файл в архиве',
    switchClientNote: 'Вы просматриваете чек-лист клиента',
    statusLabels: {
      missing: 'Ожидается',
      scanning: 'AI-проверка',
      ai_verified: 'Проверено AI',
      blurry_warning: 'Переснять',
      approved: 'Принято',
      rejected: 'Переснять',
      no_activity: 'Нет операций',
    },

    dashboardTitle: 'Сводка закрытия месяца',
    dashboardSubtitle: 'Единый реестр по 6 клиентам: AI-триаж, ручная приёмка и точечные напоминания.',
    kpiTotalCompanies: 'Компаний в работе',
    kpiDebtors: 'Должники',
    kpiPendingReview: 'Ждут проверки',
    kpiApprovedDocs: 'Принято документов',
    filterAll: 'Все',
    filterDebtors: 'Должники',
    filterPending: 'Ждут проверки',
    openClientPhone: 'Открыть экран клиента',
    approveBtn: 'Принять',
    rejectBtn: 'Отклонить с комментарием',
    rejectReasonPlaceholder: 'Укажите причину отклонения для клиента...',
    rejectQuickChips: [
      'Не виден фискальный код',
      'Обрезана подпись и печать',
      'Не тот отчётный период',
    ],
    confirmRejectBtn: 'Отправить на пересдачу',
    cancelBtn: 'Отмена',
    remindedAtPrefix: 'Напомнили:',
    remindDebtorsBtn: 'Напомнить должникам (Telegram / Email)',
    downloadArchiveBtn: 'Скачать архив месяца (образец)',
    downloadActBtn: 'Скачать Акт приёма-передачи (образец реестра)',

    reminderModalTitle: 'Напоминание только по недостающим документам',
    reminderModalSubtitle: 'Система автоматически исключает уже загруженные и закрытые пункты.',
    reminderSelectClient: 'Выберите компанию-должника',
    reminderChannelLabel: 'Канал отправки',
    reminderMissingOnlyNote: 'В список попали только недостающие или отклонённые позиции',
    reminderNoDebtors: 'У всех компаний нет недостающих документов.',
    reminderSendBtn: 'Отправить напоминание',
    reminderSentToast: (company, channel) => `Напоминание отправлено в ${channel} для ${company}`,
    approvedToast: (docTitle) => `Принято: ${docTitle}`,
    rejectedToast: (docTitle) => `Отклонено и передано клиенту: ${docTitle}`,
    uploadedToast: (fileName) => `Файл сохранён как ${fileName}`,
    exportedArchiveToast: 'Сформирован и скачан образец архива месяца',
    exportedActToast: 'Сформирован и скачан Акт приёма-передачи (реестр)',
    buildReminderBody: ({ contactName, companyName, deadline, missingTitles, magicUrl }) =>
      `Добрый день, ${contactName}!\n\nДля закрытия ноября по ${companyName} до ${deadline} остались только ${missingTitles.length} поз.:\n${missingTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nЗагрузить без пароля за 30 секунд:\n${magicUrl}\n\nСпасибо!`,
  },
  ro: {
    brandTagline: 'Colectare documente primare fără parole',
    modeClient: 'Telefon client (Magic-Link)',
    modeAccountant: 'Cabinet contabil',
    resetDemo: 'Resetează demo',
    resetDoneToast: 'Starea demo a fost resetată',
    periodLabel: 'Perioadă',
    periodValue: 'Noiembrie 2026',
    deadlineLabel: 'Termen limită',
    magicLinkBadge: 'Magic-Link fără parolă',
    magicLinkSub: 'Link personal securizat prin token. Fără cont și fără parolă.',
    progressUploaded: (done, total) => `${done} din ${total} încărcate`,
    allDoneBannerTitle: 'Toate pozițiile sunt închise',
    allDoneBannerSub: 'Contabilul a primit setul complet pentru verificarea finală.',
    uploadRealBtn: 'Încarcă fișier',
    demoClearBtn: 'Demo: Încarcă factură clară',
    demoBlurryBtn: 'Demo: Încarcă bon neclar',
    noActivityToggle: 'Nu au fost operațiuni în această lună',
    noActivityActive: 'Închis fără fișier: fără operațiuni',
    aiScanningTitle: 'AI verifică documentul...',
    aiScanningSub: 'Extragem furnizorul, suma, data și redenumim fișierul',
    blurryWarningText:
      'Fotografie neclară: suma și codul fiscal nu sunt lizibile. Vă rugăm să refotografiați',
    rejectedBannerPrefix: 'Comentariu contabil:',
    vendorLabel: 'Furnizor',
    amountLabel: 'Sumă',
    dateLabel: 'Dată',
    renamedFileLabel: 'Fișier în arhivă',
    switchClientNote: 'Vizualizați lista clientului',
    statusLabels: {
      missing: 'Lipsește',
      scanning: 'Verificare AI',
      ai_verified: 'Verificat AI',
      blurry_warning: 'Refotografiați',
      approved: 'Acceptat',
      rejected: 'Refotografiați',
      no_activity: 'Fără operațiuni',
    },

    dashboardTitle: 'Sumar închidere de lună',
    dashboardSubtitle: 'Tablou unic pentru 6 companii: triaj AI, aprobare și notificări punctuale.',
    kpiTotalCompanies: 'Companii active',
    kpiDebtors: 'Restanțieri',
    kpiPendingReview: 'Așteaptă verificare',
    kpiApprovedDocs: 'Documente acceptate',
    filterAll: 'Toate',
    filterDebtors: 'Restanțieri',
    filterPending: 'De verificat',
    openClientPhone: 'Deschide ecranul client',
    approveBtn: 'Acceptă',
    rejectBtn: 'Respinge cu comentariu',
    rejectReasonPlaceholder: 'Specificați motivul respingerii pentru client...',
    rejectQuickChips: [
      'Codul fiscal nu este lizibil',
      'Lipsește semnătura sau ștampila',
      'Perioadă greșită pe document',
    ],
    confirmRejectBtn: 'Trimite la refacere',
    cancelBtn: 'Anulează',
    remindedAtPrefix: 'Notificat:',
    remindDebtorsBtn: 'Notifică restanțierii (Telegram / Email)',
    downloadArchiveBtn: 'Descarcă arhiva lunii (model)',
    downloadActBtn: 'Descarcă Actul de predare-primire (model registru)',

    reminderModalTitle: 'Notificare strict pentru documentele lipsă',
    reminderModalSubtitle: 'Sistemul exclude automat pozițiile deja încărcate sau închise.',
    reminderSelectClient: 'Selectați compania restanțieră',
    reminderChannelLabel: 'Canal de trimitere',
    reminderMissingOnlyNote: 'Lista conține exclusiv pozițiile lipsă sau respinse',
    reminderNoDebtors: 'Nicio companie nu are documente lipsă.',
    reminderSendBtn: 'Trimite notificarea',
    reminderSentToast: (company, channel) => `Notificare trimisă pe ${channel} către ${company}`,
    approvedToast: (docTitle) => `Acceptat: ${docTitle}`,
    rejectedToast: (docTitle) => `Respins și afișat clientului: ${docTitle}`,
    uploadedToast: (fileName) => `Fișier salvat ca ${fileName}`,
    exportedArchiveToast: 'Arhiva lunii (model) a fost descărcată',
    exportedActToast: 'Actul de predare-primire (model) a fost descărcat',
    buildReminderBody: ({ contactName, companyName, deadline, missingTitles, magicUrl }) =>
      `Bună ziua, ${contactName}!\n\nPentru închiderea lunii noiembrie la ${companyName} până la ${deadline}, au rămas doar ${missingTitles.length} poziții:\n${missingTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nÎncărcare fără parolă în 30 secunde:\n${magicUrl}\n\nMulțumim!`,
  },
  en: {
    brandTagline: 'Passwordless primary document collection',
    modeClient: 'Client Phone (Magic-Link)',
    modeAccountant: 'Accountant Desk',
    resetDemo: 'Reset demo',
    resetDoneToast: 'Demo state restored to defaults',
    periodLabel: 'Period',
    periodValue: 'November 2026',
    deadlineLabel: 'Deadline',
    magicLinkBadge: 'Passwordless Magic-Link',
    magicLinkSub: 'Token-secured personal request. No account or password required.',
    progressUploaded: (done, total) => `${done} of ${total} uploaded`,
    allDoneBannerTitle: 'All items completed',
    allDoneBannerSub: 'Your accountant received the full pack for final review.',
    uploadRealBtn: 'Upload file',
    demoClearBtn: 'Demo: Upload clear invoice',
    demoBlurryBtn: 'Demo: Upload blurry receipt',
    noActivityToggle: 'No transactions for this item this month',
    noActivityActive: 'Closed without file: no activity',
    aiScanningTitle: 'AI is checking document...',
    aiScanningSub: 'Extracting vendor, amount, date and standardizing filename',
    blurryWarningText: 'Blurry photo: amount and fiscal code are unreadable. Please retake',
    rejectedBannerPrefix: 'Accountant note:',
    vendorLabel: 'Vendor',
    amountLabel: 'Amount',
    dateLabel: 'Date',
    renamedFileLabel: 'Archived file',
    switchClientNote: 'Viewing client checklist',
    statusLabels: {
      missing: 'Missing',
      scanning: 'AI check',
      ai_verified: 'AI verified',
      blurry_warning: 'Retake',
      approved: 'Approved',
      rejected: 'Retake',
      no_activity: 'No activity',
    },

    dashboardTitle: 'Month-End Close Board',
    dashboardSubtitle: 'Unified workspace for 6 client companies: AI triage, review, and targeted nudges.',
    kpiTotalCompanies: 'Active companies',
    kpiDebtors: 'Debtors',
    kpiPendingReview: 'Awaiting review',
    kpiApprovedDocs: 'Approved docs',
    filterAll: 'All',
    filterDebtors: 'Debtors',
    filterPending: 'Awaiting review',
    openClientPhone: 'Open client phone',
    approveBtn: 'Approve',
    rejectBtn: 'Reject with comment',
    rejectReasonPlaceholder: 'Explain why this document needs a retake...',
    rejectQuickChips: [
      'Fiscal code unreadable',
      'Signature or stamp cut off',
      'Wrong reporting period',
    ],
    confirmRejectBtn: 'Send back to client',
    cancelBtn: 'Cancel',
    remindedAtPrefix: 'Reminded:',
    remindDebtorsBtn: 'Remind debtors (Telegram / Email)',
    downloadArchiveBtn: 'Download monthly archive (sample)',
    downloadActBtn: 'Download Handover Act (registry sample)',

    reminderModalTitle: 'Send reminder with missing items only',
    reminderModalSubtitle: 'Uploaded, approved, and no-activity items are automatically excluded.',
    reminderSelectClient: 'Select debtor company',
    reminderChannelLabel: 'Delivery channel',
    reminderMissingOnlyNote: 'Only missing or rejected documents are included',
    reminderNoDebtors: 'All companies have zero missing items.',
    reminderSendBtn: 'Send reminder',
    reminderSentToast: (company, channel) => `Reminder sent via ${channel} to ${company}`,
    approvedToast: (docTitle) => `Approved: ${docTitle}`,
    rejectedToast: (docTitle) => `Rejected & synced to client: ${docTitle}`,
    uploadedToast: (fileName) => `Saved as ${fileName}`,
    exportedArchiveToast: 'Monthly archive summary downloaded',
    exportedActToast: 'Handover Act registry downloaded',
    buildReminderBody: ({ contactName, companyName, deadline, missingTitles, magicUrl }) =>
      `Hello ${contactName},\n\nTo close November for ${companyName} by ${deadline}, only ${missingTitles.length} item(s) remain:\n${missingTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nUpload without a password in 30 seconds:\n${magicUrl}\n\nThank you!`,
  },
};
