/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { Search } from 'lucide-react';

export const money = (value) => `$${Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
export const dateLabel = (value) => value ? new Date(value).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
export const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#078c59] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_5px_14px_rgba(0,132,80,0.12)] transition hover:bg-[#08754e] disabled:cursor-not-allowed disabled:opacity-50';
export const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#e3eae4] bg-white px-4 py-2.5 text-sm font-medium text-[#42604c] transition hover:bg-[#f3f8f4] disabled:opacity-50';
export const fieldClass = 'w-full rounded-xl border border-[#e2e9e3] bg-white px-4 py-3 text-sm text-[#24382a] outline-none transition placeholder:text-[#a7b3aa] focus:border-[#4da77a] focus:ring-4 focus:ring-[#0c935c]/10';
export const panelClass = 'rounded-[22px] border border-[#edf0ed] bg-white shadow-[0_5px_25px_rgba(28,59,37,0.025)]';

export const SearchField = ({ value, onChange, placeholder = 'Search...' }) => <label className="relative block min-w-0"><Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0ada2]" /><input aria-label={placeholder} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={`${fieldClass} pl-10`} /></label>;

export const EmptyState = ({ title, description }) => <div className="flex min-h-52 flex-col items-center justify-center px-5 text-center"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#e9f4ed] text-[#16895b]"><Search size={21} /></div><h3 className="text-base font-semibold text-[#2e4034]">{title}</h3><p className="mt-1 max-w-sm text-sm text-[#94a097]">{description}</p></div>;

export const StatusPill = ({ children, tone = 'green' }) => {
  const tones = { green: 'bg-[#e6f6ec] text-[#168356]', amber: 'bg-[#fff4e3] text-[#b57b21]', red: 'bg-[#fff0ef] text-[#ba625d]', gray: 'bg-[#eff2ef] text-[#718076]' };
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children}</span>;
};

export const DeleteDialog = ({ item, label, onCancel, onConfirm, busy }) => item ? <div className="fixed inset-0 z-[80] grid place-items-center bg-[#15251b]/45 p-4" role="presentation" onMouseDown={onCancel}><div role="dialog" aria-modal="true" aria-labelledby="delete-heading" onMouseDown={(event) => event.stopPropagation()} className="w-full max-w-md rounded-[22px] bg-white p-6 shadow-2xl"><h2 id="delete-heading" className="text-lg font-semibold text-[#25382a]">Delete {label}?</h2><p className="mt-2 text-sm leading-6 text-[#7d8b80]">This action will remove {item} from your store.</p><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={onCancel} className={secondaryButton}>Cancel</button><button type="button" onClick={onConfirm} disabled={busy} className="rounded-xl bg-[#b85450] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a84642] disabled:opacity-50">{busy ? 'Deleting...' : 'Delete'}</button></div></div></div> : null;
