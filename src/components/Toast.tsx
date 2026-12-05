import { CheckCircle2, Info } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="app-toast"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:bottom-6"
    >
      <div className="flex items-center gap-2.5 rounded-xl border border-[#D5D1C3] bg-[#141413] px-4 py-3 text-sm text-[#FAF9F5] shadow-lg">
        {toast.tone === 'info' ? (
          <Info className="h-4 w-4 shrink-0 text-[#E8B298]" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#72C99F]" />
        )}
        <span className="min-w-0 flex-1 leading-snug">{toast.text}</span>
      </div>
    </div>
  );
}
