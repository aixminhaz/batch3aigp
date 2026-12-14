import { useEffect } from 'react';
import { X } from 'lucide-react';
import { INFO_MODAL_CONTENT, type InfoModalKey } from '../data/footerData';

interface InfoModalProps {
  activeKey: InfoModalKey | null;
  onClose: () => void;
}

export function InfoModal({ activeKey, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!activeKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeKey, onClose]);

  if (!activeKey) return null;

  const content = INFO_MODAL_CONTENT[activeKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <h2
              id="info-modal-title"
              className="text-xl font-bold text-slate-900 tracking-tight"
            >
              {content.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5 max-h-[65vh] overflow-y-auto">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#2b3847] hover:bg-[#1f2935] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
