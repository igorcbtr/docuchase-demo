import type { ClientCompany, DocuChaseState } from '../types/docuchase';

export const SEED_COMPANIES: ClientCompany[] = [
  {
    id: 'primex',
    name: 'SRL PrimEx Logistic',
    idno: '1021600045128',
    contactName: 'Andrei Moraru',
    contactChannel: '@andrei_primex',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-primex-84a9',
    docs: [
      {
        id: 'primex-bank',
        title: {
          ro: 'Extras bancar MAIB (MDL)',
          ru: 'Выписка банка MAIB (MDL)',
          en: 'MAIB Bank Statement (MDL)',
        },
        hint: {
          ro: 'PDF complet pentru 01–30 noiembrie',
          ru: 'Полный PDF за 01–30 ноября',
          en: 'Full PDF for Nov 01–30',
        },
        status: 'approved',
        fileName: '2026-11_MAIB_ExtrasMDL.pdf',
        originalFileName: 'statement_nov26.pdf',
        extracted: {
          vendor: 'BC MAIB SA',
          amount: '184 320,00 MDL',
          date: '30.11.2026',
        },
        updatedAt: '02.12.2026 10:14',
      },
      {
        id: 'primex-orange',
        title: {
          ro: 'Factură fiscală telefonie / internet',
          ru: 'Налоговая фактура связь и интернет',
          en: 'Tax Invoice Telecom / Internet',
        },
        hint: {
          ro: 'e-Factura sau PDF de la operator',
          ru: 'e-Factura или PDF от оператора',
          en: 'e-Factura or operator PDF',
        },
        status: 'ai_verified',
        fileName: '2026-11_Orange_890MDL.pdf',
        originalFileName: 'orange_inv_11.pdf',
        extracted: {
          vendor: 'Orange Moldova SA',
          amount: '890,00 MDL',
          date: '25.11.2026',
        },
        updatedAt: '03.12.2026 16:40',
      },
      {
        id: 'primex-rent',
        title: {
          ro: 'Factură chirie depozit și oficiu',
          ru: 'Фактура аренды склада и офиса',
          en: 'Warehouse & Office Rent Invoice',
        },
        hint: {
          ro: 'Document lunar de la locator',
          ru: 'Ежемесячный акт / фактура арендодателя',
          en: 'Monthly landlord tax invoice',
        },
        status: 'ai_verified',
        fileName: '2026-11_ImobilNord_18500MDL.pdf',
        originalFileName: 'chirie_noiembrie.pdf',
        extracted: {
          vendor: 'SRL Imobil Nord',
          amount: '18 500,00 MDL',
          date: '01.11.2026',
        },
        updatedAt: '04.12.2026 09:05',
      },
      {
        id: 'primex-fuel',
        title: {
          ro: 'Facturi și bonuri combustibil (Lukoil / Rompetrol)',
          ru: 'Фактуры и чеки за топливо (Lukoil / Rompetrol)',
          en: 'Fuel Invoices & Receipts (Lukoil / Rompetrol)',
        },
        hint: {
          ro: 'Foto clar sau PDF din cabinetul furnizorului',
          ru: 'Чёткое фото или PDF из кабинета АЗС',
          en: 'Clear photo or PDF from fuel portal',
        },
        status: 'missing',
      },
      {
        id: 'primex-customs',
        title: {
          ro: 'Declarații vamale / cheltuieli de tranzit',
          ru: 'Таможенные декларации и транзитные расходы',
          en: 'Customs Declarations & Transit Expenses',
        },
        hint: {
          ro: 'Dacă nu au fost importuri, bifați lipsa operațiunilor',
          ru: 'Если импорта не было, отметьте отсутствие операций',
          en: 'If no imports occurred, mark no activity',
        },
        status: 'missing',
      },
    ],
  },
  {
    id: 'codru',
    name: 'SRL Codru Agro',
    idno: '1018600019244',
    contactName: 'Elena Rusu',
    contactChannel: 'elena@codruagro.md',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-codru-19f2',
    docs: [
      {
        id: 'codru-bank',
        title: {
          ro: 'Extras bancar Victoriabank',
          ru: 'Выписка банка Victoriabank',
          en: 'Victoriabank Statement',
        },
        hint: {
          ro: 'PDF oficial lunar',
          ru: 'Официальный PDF за месяц',
          en: 'Official monthly PDF',
        },
        status: 'approved',
        fileName: '2026-11_Victoriabank_Extras.pdf',
        extracted: {
          vendor: 'BC Victoriabank SA',
          amount: '92 140,00 MDL',
          date: '30.11.2026',
        },
        updatedAt: '02.12.2026 11:20',
      },
      {
        id: 'codru-seeds',
        title: {
          ro: 'Factură îngrășăminte și semințe',
          ru: 'Фактура на удобрения и семена',
          en: 'Fertilizer & Seed Invoice',
        },
        hint: {
          ro: 'Factură fiscală semnată',
          ru: 'Подписанная налоговая фактура',
          en: 'Signed tax invoice',
        },
        status: 'rejected',
        fileName: '2026-11_AgroInput_Scan.jpg',
        extracted: {
          vendor: 'SRL AgroInput',
          amount: '24 600,00 MDL',
          date: '14.11.2026',
        },
        rejectionReason: 'Не видна вторая страница фактуры и подпись получателя.',
        updatedAt: '03.12.2026 14:50',
      },
      {
        id: 'codru-fuel',
        title: {
          ro: 'Raport combustibil utilaje',
          ru: 'Ведомость топлива по технике',
          en: 'Machinery Fuel Report',
        },
        hint: {
          ro: 'Borderou sau PDF de la furnizor',
          ru: 'Реестр или PDF от поставщика',
          en: 'Supplier ledger or PDF',
        },
        status: 'missing',
      },
      {
        id: 'codru-payroll',
        title: {
          ro: 'Tabel pontaj sezonieri',
          ru: 'Табель учёта сезонных рабочих',
          en: 'Seasonal Staff Timesheet',
        },
        hint: {
          ro: 'Bifați dacă nu au fost zilieri în noiembrie',
          ru: 'Отметьте, если не было сезонных выплат',
          en: 'Mark no activity if none in November',
        },
        status: 'no_activity',
        updatedAt: '03.12.2026 12:00',
      },
    ],
  },
  {
    id: 'nordic',
    name: 'II Nordic IT Studio',
    idno: '1023600088711',
    contactName: 'Vladislav Ceban',
    contactChannel: '@vceban_dev',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-nordic-55c1',
    docs: [
      {
        id: 'nordic-bank',
        title: {
          ro: 'Extras cont valutar EUR (MICB)',
          ru: 'Валютная выписка EUR (MICB)',
          en: 'EUR Bank Statement (MICB)',
        },
        hint: {
          ro: 'Extras EUR + MDL',
          ru: 'Выписка EUR + MDL',
          en: 'EUR + MDL statement',
        },
        status: 'approved',
        fileName: '2026-11_MICB_EUR_Extras.pdf',
        extracted: {
          vendor: 'BC Moldindconbank SA',
          amount: '6 400,00 EUR',
          date: '30.11.2026',
        },
        updatedAt: '01.12.2026 18:10',
      },
      {
        id: 'nordic-export',
        title: {
          ro: 'Invoice export servicii software',
          ru: 'Инвойсы на экспорт IT-услуг',
          en: 'Software Export Invoices',
        },
        hint: {
          ro: 'PDF-urile facturilor emise clienților UE',
          ru: 'PDF инвойсов клиентам ЕС',
          en: 'PDF invoices issued to EU clients',
        },
        status: 'approved',
        fileName: '2026-11_Nordic_Export_6400EUR.pdf',
        extracted: {
          vendor: 'Nordic Cloud GmbH',
          amount: '6 400,00 EUR',
          date: '29.11.2026',
        },
        updatedAt: '01.12.2026 18:12',
      },
      {
        id: 'nordic-saas',
        title: {
          ro: 'Bonuri abonamente cloud (AWS / Figma)',
          ru: 'Чеки облачных подписок (AWS / Figma)',
          en: 'Cloud Subscription Receipts (AWS / Figma)',
        },
        hint: {
          ro: 'PDF chitanțe de pe cardul firmei',
          ru: 'PDF квитанций по корпоративной карте',
          en: 'PDF receipts from company card',
        },
        status: 'ai_verified',
        fileName: '2026-11_AWS_148USD.pdf',
        extracted: {
          vendor: 'Amazon Web Services EMEA',
          amount: '148,20 USD',
          date: '03.11.2026',
        },
        updatedAt: '04.12.2026 08:30',
      },
      {
        id: 'nordic-rent',
        title: {
          ro: 'Factură coworking Digital Park',
          ru: 'Фактура коворкинга Digital Park',
          en: 'Digital Park Coworking Invoice',
        },
        hint: {
          ro: 'Factură lunară',
          ru: 'Ежемесячная фактура',
          en: 'Monthly invoice',
        },
        status: 'approved',
        fileName: '2026-11_DigitalPark_4200MDL.pdf',
        extracted: {
          vendor: 'SRL Digital Park',
          amount: '4 200,00 MDL',
          date: '05.11.2026',
        },
        updatedAt: '02.12.2026 09:45',
      },
    ],
  },
  {
    id: 'bistro',
    name: 'SRL Aroma Bistro',
    idno: '1019600033890',
    contactName: 'Cristina Lungu',
    contactChannel: '@cristina_aroma',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-bistro-77e4',
    docs: [
      {
        id: 'bistro-z',
        title: {
          ro: 'Rapoarte Z lunare casă de marcat',
          ru: 'Месячные Z-отчёты кассового аппарата',
          en: 'Monthly Fiscal Z-Reports',
        },
        hint: {
          ro: 'Registru sau sumar Z pe noiembrie',
          ru: 'Сводка Z-отчётов за ноябрь',
          en: 'November Z-report summary',
        },
        status: 'ai_verified',
        fileName: '2026-11_ZReport_218900MDL.pdf',
        extracted: {
          vendor: 'Casa fiscală #02',
          amount: '218 900,00 MDL',
          date: '30.11.2026',
        },
        updatedAt: '04.12.2026 11:05',
      },
      {
        id: 'bistro-metro',
        title: {
          ro: 'Facturi furnizor Metro Cash & Carry',
          ru: 'Фактуры поставщика Metro Cash & Carry',
          en: 'Metro Cash & Carry Supplier Invoices',
        },
        hint: {
          ro: 'Toate facturile de marfă din lună',
          ru: 'Все товарные фактуры за месяц',
          en: 'All goods invoices for the month',
        },
        status: 'blurry_warning',
        fileName: '2026-11_Metro_Blurry.jpg',
        updatedAt: '04.12.2026 11:12',
      },
      {
        id: 'bistro-utilities',
        title: {
          ro: 'Facturi Premier Energy și Apă-Canal',
          ru: 'Фактуры Premier Energy и Apă-Canal',
          en: 'Premier Energy & Water Invoices',
        },
        hint: {
          ro: 'Energie electrică și apă',
          ru: 'Электроэнергия и водоснабжение',
          en: 'Electricity and water bills',
        },
        status: 'missing',
      },
      {
        id: 'bistro-bank',
        title: {
          ro: 'Extras terminal POS + cont bancar',
          ru: 'Выписка POS-терминала и расчётного счёта',
          en: 'POS Terminal & Bank Statement',
        },
        hint: {
          ro: 'Extras complet din Internet Banking',
          ru: 'Полная выписка из банк-клиента',
          en: 'Full statement from online banking',
        },
        status: 'missing',
      },
    ],
  },
  {
    id: 'construct',
    name: 'SRL Vega Construct',
    idno: '1015600072015',
    contactName: 'Ion Bodrug',
    contactChannel: 'ion.bodrug@vegaconstruct.md',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-vega-31b8',
    docs: [
      {
        id: 'vega-bank',
        title: {
          ro: 'Extras bancar OTP Bank',
          ru: 'Выписка банка OTP Bank',
          en: 'OTP Bank Statement',
        },
        hint: {
          ro: 'PDF lunar complet',
          ru: 'Полный месячный PDF',
          en: 'Full monthly PDF',
        },
        status: 'approved',
        fileName: '2026-11_OTP_Extras.pdf',
        extracted: {
          vendor: 'OTP Bank SA',
          amount: '412 000,00 MDL',
          date: '30.11.2026',
        },
        updatedAt: '02.12.2026 15:00',
      },
      {
        id: 'vega-materials',
        title: {
          ro: 'Facturi materiale de construcții (Supraten)',
          ru: 'Фактуры стройматериалов (Supraten)',
          en: 'Construction Materials Invoices (Supraten)',
        },
        hint: {
          ro: 'e-Factura sau scan lizibil',
          ru: 'e-Factura или чёткий скан',
          en: 'e-Factura or crisp scan',
        },
        status: 'approved',
        fileName: '2026-11_Supraten_67400MDL.pdf',
        extracted: {
          vendor: 'SRL Supraten',
          amount: '67 400,00 MDL',
          date: '19.11.2026',
        },
        updatedAt: '02.12.2026 15:18',
      },
      {
        id: 'vega-acts',
        title: {
          ro: 'Procese-verbale de recepție lucrări',
          ru: 'Акты выполненных работ (КС-2 / PV)',
          en: 'Work Completion Certificates',
        },
        hint: {
          ro: 'Semnate de beneficiar',
          ru: 'Подписанные заказчиком',
          en: 'Signed by client',
        },
        status: 'approved',
        fileName: '2026-11_PV_Lucrari_Obiect4.pdf',
        extracted: {
          vendor: 'SRL Urban Bloc',
          amount: '155 000,00 MDL',
          date: '27.11.2026',
        },
        updatedAt: '03.12.2026 09:40',
      },
      {
        id: 'vega-sub',
        title: {
          ro: 'Facturi subantreprenori electricieni',
          ru: 'Фактуры субподрядчиков по электрике',
          en: 'Electrical Subcontractor Invoices',
        },
        hint: {
          ro: 'Facturi fiscale din noiembrie',
          ru: 'Налоговые фактуры за ноябрь',
          en: 'November tax invoices',
        },
        status: 'approved',
        fileName: '2026-11_ElectroMontaj_28900MDL.pdf',
        extracted: {
          vendor: 'SRL ElectroMontaj',
          amount: '28 900,00 MDL',
          date: '22.11.2026',
        },
        updatedAt: '03.12.2026 09:45',
      },
    ],
  },
  {
    id: 'meddent',
    name: 'IM MedDent Clinic',
    idno: '1020600061403',
    contactName: 'Dr. Natalia Spinei',
    contactChannel: '@meddent_md',
    period: '2026-11',
    deadline: '05.12.2026',
    magicToken: 'dc-meddent-90d2',
    docs: [
      {
        id: 'med-bank',
        title: {
          ro: 'Extras bancar FinComBank',
          ru: 'Выписка банка FinComBank',
          en: 'FinComBank Statement',
        },
        hint: {
          ro: 'PDF extras cont curent',
          ru: 'PDF выписки расчётного счёта',
          en: 'Checking account PDF statement',
        },
        status: 'approved',
        fileName: '2026-11_FinComBank_Extras.pdf',
        extracted: {
          vendor: 'FinComBank SA',
          amount: '136 500,00 MDL',
          date: '30.11.2026',
        },
        updatedAt: '03.12.2026 17:10',
      },
      {
        id: 'med-consumables',
        title: {
          ro: 'Facturi consumabile stomatologice',
          ru: 'Фактуры на стоматологические материалы',
          en: 'Dental Consumables Invoices',
        },
        hint: {
          ro: 'Facturi DentaMed / MedExpert',
          ru: 'Фактуры DentaMed / MedExpert',
          en: 'DentaMed / MedExpert invoices',
        },
        status: 'ai_verified',
        fileName: '2026-11_DentaMed_19300MDL.pdf',
        extracted: {
          vendor: 'SRL DentaMed',
          amount: '19 300,00 MDL',
          date: '18.11.2026',
        },
        updatedAt: '04.12.2026 10:22',
      },
      {
        id: 'med-lab',
        title: {
          ro: 'Factură laborator tehnică dentară',
          ru: 'Фактура зуботехнической лаборатории',
          en: 'Dental Lab Services Invoice',
        },
        hint: {
          ro: 'Factură lunară centralizată',
          ru: 'Сводная фактура за месяц',
          en: 'Consolidated monthly invoice',
        },
        status: 'missing',
      },
      {
        id: 'med-waste',
        title: {
          ro: 'Act colectare deșeuri medicale',
          ru: 'Акт вывоза медицинских отходов',
          en: 'Medical Waste Disposal Certificate',
        },
        hint: {
          ro: 'Act semnat pe noiembrie',
          ru: 'Подписанный акт за ноябрь',
          en: 'Signed November certificate',
        },
        status: 'approved',
        fileName: '2026-11_EcoMed_Act.pdf',
        extracted: {
          vendor: 'SRL EcoMed Service',
          amount: '1 200,00 MDL',
          date: '26.11.2026',
        },
        updatedAt: '03.12.2026 17:15',
      },
    ],
  },
];

export const createInitialState = (): DocuChaseState => ({
  locale: 'ru',
  mode: 'client',
  activeClientId: 'primex',
  companies: structuredClone(SEED_COMPANIES),
});
