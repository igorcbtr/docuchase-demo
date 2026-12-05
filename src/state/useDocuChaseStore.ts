import { useCallback, useEffect, useState } from 'react';
import { createInitialState } from '../data/seed';
import type { AppMode, ClientCompany, DocItem, DocuChaseState, Locale } from '../types/docuchase';

export const STORAGE_KEY = 'docuchase_demo_state_v1';

const formatNow = (): string => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const loadStoredState = (): DocuChaseState => {
  if (typeof window === 'undefined') {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as DocuChaseState;
    if (!parsed || !Array.isArray(parsed.companies) || parsed.companies.length === 0) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
};

export const isDocSatisfied = (doc: DocItem): boolean =>
  doc.status === 'approved' || doc.status === 'ai_verified' || doc.status === 'no_activity';

export const isDocMissingForClient = (doc: DocItem): boolean =>
  doc.status === 'missing' || doc.status === 'blurry_warning' || doc.status === 'rejected';

export const isDocAwaitingAccountant = (doc: DocItem): boolean => doc.status === 'ai_verified';

export const getCompanyProgress = (company: ClientCompany) => {
  const total = company.docs.length;
  const done = company.docs.filter(isDocSatisfied).length;
  const missingCount = company.docs.filter(isDocMissingForClient).length;
  const pendingReviewCount = company.docs.filter(isDocAwaitingAccountant).length;
  const approvedCount = company.docs.filter((d) => d.status === 'approved').length;
  return { total, done, missingCount, pendingReviewCount, approvedCount };
};

export const sanitizeFileName = (rawName: string): string => {
  const dotIdx = rawName.lastIndexOf('.');
  const ext = dotIdx > 0 ? rawName.slice(dotIdx + 1).toLowerCase() : 'pdf';
  const base = (dotIdx > 0 ? rawName.slice(0, dotIdx) : rawName)
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 24);
  return `2026-11_${base || 'Document'}.${ext}`;
};

export function useDocuChaseStore() {
  const [state, setState] = useState<DocuChaseState>(loadStoredState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as DocuChaseState;
          if (parsed && Array.isArray(parsed.companies)) {
            setState(parsed);
          }
        } catch {
          // Ignore malformed payload
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  }, []);

  const setMode = useCallback((mode: AppMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const setActiveClientId = useCallback((activeClientId: string) => {
    setState((prev) => ({ ...prev, activeClientId }));
  }, []);

  const updateDoc = useCallback(
    (companyId: string, docId: string, updater: (doc: DocItem) => DocItem) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((company) =>
          company.id === companyId
            ? {
                ...company,
                docs: company.docs.map((doc) => (doc.id === docId ? updater(doc) : doc)),
              }
            : company
        ),
      }));
    },
    []
  );

  const startScanningDoc = useCallback(
    (companyId: string, docId: string) => {
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'scanning',
        rejectionReason: undefined,
      }));
    },
    [updateDoc]
  );

  const completeDemoClearUpload = useCallback(
    (companyId: string, docId: string) => {
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'ai_verified',
        fileName: '2026-11_Lukoil_1450MDL.pdf',
        originalFileName: 'IMG_4821_fuel.jpg',
        rejectionReason: undefined,
        extracted: {
          vendor: 'Lukoil-Moldova SRL',
          amount: '1 450,00 MDL',
          date: '28.11.2026',
          fiscalCode: '1002600005897',
        },
        updatedAt: formatNow(),
      }));
    },
    [updateDoc]
  );

  const completeRealFileUpload = useCallback(
    (companyId: string, docId: string, rawFileName: string) => {
      const renamed = sanitizeFileName(rawFileName);
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'ai_verified',
        fileName: renamed,
        originalFileName: rawFileName,
        rejectionReason: undefined,
        extracted: {
          vendor: 'Furnizor Verificat SRL',
          amount: '2 180,00 MDL',
          date: '29.11.2026',
        },
        updatedAt: formatNow(),
      }));
    },
    [updateDoc]
  );

  const markBlurryDemo = useCallback(
    (companyId: string, docId: string) => {
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'blurry_warning',
        fileName: 'IMG_blurry_receipt.jpg',
        originalFileName: 'IMG_blurry_receipt.jpg',
        extracted: undefined,
        rejectionReason: undefined,
        updatedAt: formatNow(),
      }));
    },
    [updateDoc]
  );

  const toggleNoActivity = useCallback(
    (companyId: string, docId: string) => {
      updateDoc(companyId, docId, (doc) => {
        if (doc.status === 'no_activity') {
          return {
            ...doc,
            status: 'missing',
            updatedAt: undefined,
          };
        }
        return {
          ...doc,
          status: 'no_activity',
          fileName: undefined,
          originalFileName: undefined,
          extracted: undefined,
          rejectionReason: undefined,
          updatedAt: formatNow(),
        };
      });
    },
    [updateDoc]
  );

  const approveDoc = useCallback(
    (companyId: string, docId: string) => {
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'approved',
        rejectionReason: undefined,
        updatedAt: formatNow(),
      }));
    },
    [updateDoc]
  );

  const rejectDoc = useCallback(
    (companyId: string, docId: string, reason: string) => {
      updateDoc(companyId, docId, (doc) => ({
        ...doc,
        status: 'rejected',
        rejectionReason: reason.trim(),
        updatedAt: formatNow(),
      }));
    },
    [updateDoc]
  );

  const markCompanyReminded = useCallback((companyId: string) => {
    setState((prev) => ({
      ...prev,
      companies: prev.companies.map((c) =>
        c.id === companyId ? { ...c, lastRemindedAt: formatNow() } : c
      ),
    }));
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = createInitialState();
    setState((prev) => ({
      ...fresh,
      locale: prev.locale,
      mode: prev.mode,
    }));
  }, []);

  return {
    state,
    setLocale,
    setMode,
    setActiveClientId,
    startScanningDoc,
    completeDemoClearUpload,
    completeRealFileUpload,
    markBlurryDemo,
    toggleNoActivity,
    approveDoc,
    rejectDoc,
    markCompanyReminded,
    resetDemo,
  };
}
