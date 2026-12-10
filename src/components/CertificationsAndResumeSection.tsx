import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Check,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  X,
} from 'lucide-react';
import {
  ACADEMIC_TRANSCRIPTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumePdf';
import {
  CredentialPdfModal,
  type CredentialDocumentPreview,
} from './CredentialPdfModal';

export function CertificationsAndResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const [activeDoc, setActiveDoc] = useState<CredentialDocumentPreview | null>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [previewOpen]);

  const handleDownload = () => {
    triggerResumeDownload();
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3500);
  };

  return (
    <section
      id="resume"
      aria-label="Certifications and Resume"
      className="w-full border-b border-[#242424]"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
        {/* 05 · CERTIFICATIONS & ACADEMIC TRANSCRIPTS */}
        <div
          id="certifications"
          className="flex flex-col justify-between rounded-2xl border border-[#242424] bg-[#0A0A0A]/65 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span className="text-[#E62429]">05 · Certifications</span>
            <span>{CERTIFICATIONS.length} Verified Certificates · 2 Transcripts</span>
          </div>

          <div className="py-6">
            <h2 className="font-editorial text-[1.4rem] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] text-white sm:text-3xl text-balance">
              Verified <span className="text-[#E62429]">Credentials</span> & Academic Records.
            </h2>

            {/* Straight Single-Column Certificate Cards */}
            <div className="mt-5 flex flex-col gap-3.5">
              {CERTIFICATIONS.map((cert, index) => (
                <div
                  key={cert.id}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className="wave-card animate-wave-enter flex flex-col justify-between rounded-2xl border border-[#242424] bg-[#050505]/82 p-5 hover:border-[#E62429]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="font-semibold uppercase tracking-[0.16em] text-[#E62429]">
                        {cert.issuer} · {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[#888888]">{cert.issuedDate}</span>
                    </div>

                    <div className="mt-2.5 flex items-start gap-2.5">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                      <h3 className="font-display text-sm font-bold uppercase leading-snug tracking-[-0.01em] text-white sm:text-base">
                        {cert.title}
                      </h3>
                    </div>

                    <p className="mt-1.5 font-mono text-[11px] text-[#999999]">
                      {cert.credentialMeta}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#1E1E1E] pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDoc({
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.focusArea}`,
                          meta: `${cert.issuedDate} · ${cert.credentialMeta}`,
                          pdfUrl: cert.pdfUrl,
                          previewImageUrl: cert.previewImageUrl,
                          verifyUrl: cert.verifyUrl,
                        })
                      }
                      className="wave-btn-primary inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#E62429] px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#750000]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="wave-btn-outline inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#242424] px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D4D4D4] hover:border-[#E62429] hover:text-white"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* REVA University Semester Marksheets Stacked Straight */}
            <div className="mt-5 rounded-2xl border border-[#242424] bg-[#050505] p-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                <span className="inline-flex items-center gap-1.5 text-[#D4D4D4]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                  <span>REVA University Marksheets (DigiLocker)</span>
                </span>
                <span className="text-[#E62429]">B.Tech AI & ML</span>
              </div>

              <div className="mt-3 flex flex-col gap-2.5">
                {ACADEMIC_TRANSCRIPTS.map((term) => (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() =>
                      setActiveDoc({
                        title: `${EDUCATION.institution} — ${term.semesterLabel} Marks`,
                        subtitle: `${term.examSession} · ${term.result}`,
                        meta: `SGPA ${term.sgpa} · Total ${term.totalMarks} · ${term.credits} Credits`,
                        pdfUrl: term.pdfUrl,
                        transcriptSubjects: term.subjects,
                      })
                    }
                    className="flex items-center justify-between rounded-xl border border-[#242424] bg-[#0C0C0C] px-4 py-3 text-left transition-colors hover:border-[#E62429]"
                  >
                    <div>
                      <span className="block font-mono text-xs uppercase tracking-[0.12em] text-[#EAEAEA]">
                        {term.semesterLabel} · SGPA {term.sgpa}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-[#888888]">
                        {term.totalMarks} · {term.examSession}
                      </span>
                    </div>
                    <FileText className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#242424] pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span>Udemy · IBM SkillsBuild · Wadhwani · REVA</span>
            <span className="text-[#EAEAEA] tabular-nums">P. 06</span>
          </div>
        </div>

        {/* 06 · RESUME DOSSIER (Stacked Straight Below Certifications) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#141414]/65 p-6 text-[#D4D4D4] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C2C] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span>06 · Resume</span>
            <span className="font-semibold text-[#E62429]">PDF Dossier</span>
          </div>

          <div className="py-6">
            <div className="wave-card rounded-2xl border border-[#303030] bg-[#0D0D0D]/85 p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] sm:p-7 hover:border-[#E62429]">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#999999]">
                <FileText className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                <span>Nitheesh_Reddy_Resume.pdf</span>
              </div>

              <h3 className="mt-4 font-editorial text-xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[#E5E5E5] sm:text-3xl">
                {PROFILE.name} — Curriculum Vitae
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
                Includes {EDUCATION.degree} at {EDUCATION.institution} ({EDUCATION.location}), semester SGPA records (Sem I: 7.95 · Sem II: 8.31), all {TECHNICAL_SKILLS.length} technical skills, {PROJECTS.length} engineering projects, and {CERTIFICATIONS.length} verified certifications.
              </p>

              <div className="mt-5 border-t border-[#2A2A2A] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E62429]">
                  Document Contents
                </p>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-[#262626] pb-2">
                    <dt className="text-[#999999]">Education</dt>
                    <dd className="font-semibold text-[#E0E0E0]">B.Tech AI & ML · Sem I 7.95 / Sem II 8.31</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#262626] pb-2">
                    <dt className="text-[#999999]">Technical Skills</dt>
                    <dd className="font-mono font-semibold text-[#E62429] tabular-nums">{TECHNICAL_SKILLS.length} Listed</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#262626] pb-2">
                    <dt className="text-[#999999]">Projects</dt>
                    <dd className="font-mono font-semibold text-[#E0E0E0] tabular-nums">{PROJECTS.length} Projects</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#999999]">Certifications</dt>
                    <dd className="font-mono font-semibold text-[#E62429] tabular-nums">{CERTIFICATIONS.length} Verified</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="wave-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E62429] px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
                >
                  {downloadedNotice ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume (PDF)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="wave-btn-outline inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#3A3A3A] bg-transparent px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#E0E0E0] whitespace-nowrap shrink-0 hover:border-[#E62429] hover:bg-[#242424]"
                >
                  <Eye className="h-4 w-4 text-[#E62429]" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#2C2C2C] pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span>Compiled Portfolio Edition</span>
            <span className="font-semibold text-[#D4D4D4] tabular-nums">P. 07</span>
          </div>
        </div>
      </div>

      {/* Certificate / Transcript PDF Viewer Modal */}
      <CredentialPdfModal documentItem={activeDoc} onClose={() => setActiveDoc(null)} />

      {/* Accessible Resume Preview Modal */}
      {previewOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#242424] bg-[#0A0A0A] p-6 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.98)] sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-4">
                <div>
                  <h3 id="resume-preview-title" className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#E62429]">
                    {PROFILE.degree} · {PROFILE.university} · {PROFILE.location}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#999999]">
                    {PROFILE.email} · {PROFILE.phone} · github.com/nitheeshd07-gif
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#242424] bg-[#050505] text-[#B8B8B8] transition-colors hover:border-[#E62429] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm text-[#B8B8B8]">
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#E62429]">
                    Education
                  </h4>
                  <p className="mt-1.5 font-semibold text-white">{EDUCATION.degree}</p>
                  <p className="text-xs text-[#999999]">
                    {EDUCATION.institution} · {EDUCATION.location} · Sem I SGPA: 7.95 · Sem II SGPA: 8.31
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                    Technical Skills
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-[#B8B8B8]">
                    {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#E62429]">
                    Projects
                  </h4>
                  <ul className="mt-2 space-y-3">
                    {PROJECTS.map((project) => (
                      <li key={project.id} className="border-b border-[#242424] pb-3 last:border-none last:pb-0">
                        <p className="font-semibold text-white">
                          {project.title}{' '}
                          <span className="font-mono text-xs font-normal text-[#999999]">
                            ({project.techStack.join(', ')})
                          </span>
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#B8B8B8]">
                          {project.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                    Certifications
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#B8B8B8]">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.id}>
                        <span className="font-semibold text-white">{cert.title}</span> — {cert.issuer} ({cert.issuedDate})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-[#242424] pt-5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="min-h-[40px] rounded-xl border border-[#242424] bg-transparent px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#E62429] hover:bg-[#151515]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#E62429] px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#750000]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
