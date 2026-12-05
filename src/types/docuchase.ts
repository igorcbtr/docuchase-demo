export type Locale = 'ro' | 'ru' | 'en';

export type AppMode = 'client' | 'accountant';

export type DocStatus =
  | 'missing'
  | 'scanning'
  | 'ai_verified'
  | 'blurry_warning'
  | 'approved'
  | 'rejected'
  | 'no_activity';

export type LocalizedText = Record<Locale, string>;

export interface ExtractedMeta {
  vendor: string;
  amount: string;
  date: string;
  fiscalCode?: string;
}

export interface DocItem {
  id: string;
  title: LocalizedText;
  hint: LocalizedText;
  status: DocStatus;
  fileName?: string;
  originalFileName?: string;
  extracted?: ExtractedMeta;
  rejectionReason?: string;
  updatedAt?: string;
}

export interface ClientCompany {
  id: string;
  name: string;
  idno: string;
  contactName: string;
  contactChannel: string;
  period: string;
  deadline: string;
  magicToken: string;
  lastRemindedAt?: string;
  docs: DocItem[];
}

export interface DocuChaseState {
  locale: Locale;
  mode: AppMode;
  activeClientId: string;
  companies: ClientCompany[];
}
