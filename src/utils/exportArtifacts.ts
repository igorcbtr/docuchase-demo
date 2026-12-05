import type { ClientCompany, Locale } from '../types/docuchase';

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const triggerDownload = (filename: string, html: string) => {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const generatedTimestamp = (): string => {
  const now = new Date();
  return now.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
};

export function downloadMonthlyArchiveSample(companies: ClientCompany[], locale: Locale) {
  const heading =
    locale === 'ro'
      ? 'Arhiva documentelor primare — Noiembrie 2026'
      : locale === 'en'
        ? 'Monthly Primary Document Archive — November 2026'
        : 'Архив первичных документов за месяц — Ноябрь 2026';

  const sections = companies
    .map((company) => {
      const readyDocs = company.docs.filter(
        (d) =>
          d.status === 'approved' ||
          d.status === 'ai_verified' ||
          d.status === 'no_activity'
      );
      const rows = readyDocs
        .map((doc) => {
          const nameCell =
            doc.status === 'no_activity'
              ? 'NO_ACTIVITY_CONFIRMED'
              : escapeHtml(doc.fileName ?? '—');
          const vendor = escapeHtml(doc.extracted?.vendor ?? '—');
          const amount = escapeHtml(doc.extracted?.amount ?? '—');
          const ts = escapeHtml(doc.updatedAt ?? '—');
          return `<tr>
            <td>${escapeHtml(doc.title[locale])}</td>
            <td class="mono">${nameCell}</td>
            <td>${vendor}</td>
            <td class="mono">${amount}</td>
            <td class="mono">${ts}</td>
          </tr>`;
        })
        .join('');

      return `
        <section class="company">
          <h2>${escapeHtml(company.name)} <span class="mono idno">IDNO ${escapeHtml(company.idno)}</span></h2>
          <p class="folder mono">/2026-11/${escapeHtml(company.idno)}_${escapeHtml(company.id)}/</p>
          <table>
            <thead>
              <tr>
                <th>Document</th>
                <th>Renamed file</th>
                <th>Vendor</th>
                <th>Amount</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="5">No files yet</td></tr>'}</tbody>
          </table>
        </section>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(heading)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #FAF9F5; color: #141413; margin: 32px auto; max-width: 960px; padding: 0 20px; }
    h1 { font-family: Georgia, serif; font-size: 28px; margin-bottom: 4px; }
    .meta { color: #5E5D59; font-size: 13px; margin-bottom: 24px; }
    .company { background: #fff; border: 1px solid #E8E6DC; border-radius: 12px; padding: 18px; margin-bottom: 18px; }
    h2 { font-size: 17px; margin: 0 0 6px; display: flex; justify-content: space-between; align-items: baseline; }
    .idno { font-size: 12px; color: #5E5D59; font-weight: 500; }
    .folder { font-size: 12px; color: #C96442; margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 8px 10px; border-top: 1px solid #E8E6DC; }
    th { color: #5E5D59; font-weight: 600; background: #FAF9F5; }
    .mono { font-family: ui-monospace, SFMono-Regular, monospace; font-size: 12px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(heading)}</h1>
  <p class="meta">DocuChase Export Summary • Generated ${escapeHtml(generatedTimestamp())}</p>
  ${sections}
</body>
</html>`;

  triggerDownload('DocuChase_2026-11_Archive_Summary.html', html);
}

export function downloadHandoverActSample(companies: ClientCompany[], locale: Locale) {
  const titles: Record<Locale, { h1: string; colCompany: string; colDoc: string; colFile: string; colStatus: string; colStamp: string; signLeft: string; signRight: string }> = {
    ru: {
      h1: 'Акт приёма-передачи первичных документов (Реестр) — Ноябрь 2026',
      colCompany: 'Компания / IDNO',
      colDoc: 'Наименование документа',
      colFile: 'Итоговое имя файла',
      colStatus: 'Сумма / Статус',
      colStamp: 'Штамп времени',
      signLeft: 'Передал (Представители клиентов): подтверждено Magic-Link',
      signRight: 'Принял (Бухгалтерия): ______________________',
    },
    ro: {
      h1: 'Act de predare-primire a documentelor primare (Registru) — Noiembrie 2026',
      colCompany: 'Companie / IDNO',
      colDoc: 'Denumire document',
      colFile: 'Fișier standardizat',
      colStatus: 'Sumă / Statut',
      colStamp: 'Marcaj timp',
      signLeft: 'Predat (Reprezentanți clienți): confirmat prin Magic-Link',
      signRight: 'Primit (Contabilitate): ______________________',
    },
    en: {
      h1: 'Primary Document Handover Act (Registry) — November 2026',
      colCompany: 'Company / IDNO',
      colDoc: 'Document title',
      colFile: 'Standardized filename',
      colStatus: 'Amount / Status',
      colStamp: 'Timestamp',
      signLeft: 'Delivered (Client representatives): verified via Magic-Link',
      signRight: 'Received (Accounting): ______________________',
    },
  };

  const labels = titles[locale];

  const rows = companies
    .flatMap((company) =>
      company.docs
        .filter((d) => d.status === 'approved' || d.status === 'ai_verified')
        .map(
          (doc) => `<tr>
            <td><strong>${escapeHtml(company.name)}</strong><br/><span class="mono">${escapeHtml(company.idno)}</span></td>
            <td>${escapeHtml(doc.title[locale])}</td>
            <td class="mono">${escapeHtml(doc.fileName ?? '—')}</td>
            <td>${escapeHtml(doc.extracted?.amount ?? doc.status.toUpperCase())}</td>
            <td class="mono">${escapeHtml(doc.updatedAt ?? '—')}</td>
          </tr>`
        )
    )
    .join('');

  const html = `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(labels.h1)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #FAF9F5; color: #141413; margin: 32px auto; max-width: 980px; padding: 0 20px; }
    .sheet { background: #fff; border: 1px solid #E8E6DC; border-radius: 14px; padding: 28px; }
    h1 { font-family: Georgia, serif; font-size: 26px; margin: 0 0 6px; }
    .meta { color: #5E5D59; font-size: 13px; margin-bottom: 20px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 9px 10px; border: 1px solid #E8E6DC; vertical-align: top; }
    th { background: #F4F2EA; font-weight: 600; }
    .mono { font-family: ui-monospace, SFMono-Regular, monospace; font-size: 12px; color: #5E5D59; }
    .signs { margin-top: 28px; display: flex; justify-content: space-between; gap: 24px; font-size: 13px; color: #141413; }
    @media print { body { background: #fff; margin: 0; } .sheet { border: none; } }
  </style>
</head>
<body>
  <div class="sheet">
    <h1>${escapeHtml(labels.h1)}</h1>
    <p class="meta">DocuChase Registry Sample • ${escapeHtml(generatedTimestamp())}</p>
    <table>
      <thead>
        <tr>
          <th>${escapeHtml(labels.colCompany)}</th>
          <th>${escapeHtml(labels.colDoc)}</th>
          <th>${escapeHtml(labels.colFile)}</th>
          <th>${escapeHtml(labels.colStatus)}</th>
          <th>${escapeHtml(labels.colStamp)}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="signs">
      <div>${escapeHtml(labels.signLeft)}</div>
      <div>${escapeHtml(labels.signRight)}</div>
    </div>
  </div>
</body>
</html>`;

  triggerDownload('DocuChase_2026-11_Act_Predare_Primire.html', html);
}
