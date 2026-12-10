import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Award, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import type { TranscriptSubjectRow } from '../data/portfolioData';

export interface CredentialDocumentPreview {
  title: string;
  subtitle: string;
  meta: string;
  pdfUrl: string;
  previewImageUrl?: string;
  verifyUrl?: string;
  transcriptSubjects?: TranscriptSubjectRow[];
}

interface CredentialPdfModalProps {
  documentItem: CredentialDocumentPreview | null;
  onClose: () => void;
}

export function CredentialPdfModal({ documentItem, onClose }: CredentialPdfModalProps) {
  useEffect(() => {
    if (!documentItem) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [documentItem, onClose]);

  if (!documentItem) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-pdf-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl border border-[#242424] bg-[#0A0A0A] p-5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.98)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E62429]">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{documentItem.subtitle}</span>
            </div>
            <h3
              id="credential-pdf-title"
              className="mt-1.5 font-display text-lg font-bold uppercase tracking-wide text-white sm:text-xl"
            >
              {documentItem.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-[#999999]">{documentItem.meta}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${documentItem.title} preview`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#242424] bg-[#050505] text-[#B8B8B8] hover:border-[#E62429] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex-1 overflow-y-auto rounded-xl border border-[#242424] bg-[#141414]">
          {documentItem.previewImageUrl ? (
            <div className="flex items-center justify-center bg-[#0F0F0F] p-3 sm:p-5">
              <img
                src={documentItem.previewImageUrl}
                alt={`${documentItem.title} official certificate`}
                className="max-h-[58vh] w-auto max-w-full rounded-lg border border-[#2A2A2A] object-contain shadow-lg"
              />
            </div>
          ) : documentItem.transcriptSubjects ? (
            <div className="p-4 sm:p-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#2C2C2C] font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                      <th className="py-2 pr-4">Course / Subject</th>
                      <th className="px-3 py-2 text-right">Marks</th>
                      <th className="px-3 py-2 text-center">Grade</th>
                      <th className="py-2 pl-3 text-right">Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222222] text-[#D4D4D4]">
                    {documentItem.transcriptSubjects.map((row) => (
                      <tr key={row.name} className="hover:bg-[#1B1B1B]">
                        <td className="py-2.5 pr-4 font-medium text-[#EAEAEA]">{row.name}</td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#B8B8B8]">
                          {row.marks}
                        </td>
                        <td className="px-3 py-2.5 text-center font-mono font-semibold text-[#E62429]">
                          {row.grade}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono tabular-nums text-[#999999]">
                          {row.credits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={documentItem.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#E62429] px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#750000] transition-colors"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Open Full PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {documentItem.verifyUrl && (
              <a
                href={documentItem.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#242424] bg-transparent px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-[#EAEAEA] hover:border-[#E62429] hover:bg-[#151515] transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-[#E62429]" aria-hidden="true" />
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-xl border border-[#242424] bg-transparent px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E62429] hover:bg-[#151515] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
