import { AlertTriangle, Check, Clock, MinusCircle, Sparkles } from 'lucide-react';
import type { DocStatus } from '../types/docuchase';

interface StatusBadgeProps {
  status: DocStatus;
  label: string;
}

const STYLE_MAP: Record<DocStatus, string> = {
  approved: 'border-[#BFE3D1] bg-[#ECF7F1] text-[#1F6E50]',
  ai_verified: 'border-[#F1D7A6] bg-[#FDF6E9] text-[#9A5B13]',
  scanning: 'border-[#F1D7A6] bg-[#FDF6E9] text-[#9A5B13]',
  blurry_warning: 'border-[#ECC3CA] bg-[#FCF0F2] text-[#9B2C3E]',
  rejected: 'border-[#ECC3CA] bg-[#FCF0F2] text-[#9B2C3E]',
  missing: 'border-[#E8E6DC] bg-[#F4F2EA] text-[#5E5D59]',
  no_activity: 'border-[#E8E6DC] bg-[#F4F2EA] text-[#5E5D59]',
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STYLE_MAP[status]}`}
    >
      {status === 'approved' && <Check className="h-3 w-3" />}
      {(status === 'ai_verified' || status === 'scanning') && (
        <Sparkles className="h-3 w-3" />
      )}
      {(status === 'blurry_warning' || status === 'rejected') && (
        <AlertTriangle className="h-3 w-3" />
      )}
      {status === 'missing' && <Clock className="h-3 w-3" />}
      {status === 'no_activity' && <MinusCircle className="h-3 w-3" />}
      <span>{label}</span>
    </span>
  );
}
