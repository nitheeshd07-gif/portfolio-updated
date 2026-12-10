import { useState } from 'react';
import { BookOpen, FileText, GraduationCap, MapPin } from 'lucide-react';
import { ACADEMIC_TRANSCRIPTS, EDUCATION, PROFILE } from '../data/portfolioData';
import {
  CredentialPdfModal,
  type CredentialDocumentPreview,
} from './CredentialPdfModal';

export function AboutAndEducationSection() {
  const [activeTranscript, setActiveTranscript] = useState<CredentialDocumentPreview | null>(null);

  return (
    <section
      id="about"
      aria-label="Profile and Education"
      className="w-full border-b border-[#242424]"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
        {/* 01 · ABOUT ME */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#242424] bg-[#0A0A0A]/65 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span className="text-[#E62429]">01 · About Me</span>
            <span>Editorial Monograph</span>
          </div>

          <div className="py-6">
            <h2 className="font-editorial text-[1.45rem] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-[#E5E5E5] sm:text-4xl text-balance">
              Grounded in <span className="text-[#E62429]">First Principles</span> & Software Craft.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#B8B8B8] sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:text-4xl first-letter:font-extrabold first-letter:leading-[0.88] first-letter:text-[#E62429]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-[#242424] pt-6">
              <div className="wave-card rounded-2xl border border-[#242424] bg-[#050505]/80 p-5 hover:border-[#E62429]">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#E62429]">
                  Core Engineering Focus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                  Applying Python, C Programming, and Data Structures & Algorithms to solve structured problems cleanly.
                </p>
              </div>
              <div className="wave-card rounded-2xl border border-[#242424] bg-[#050505]/80 p-5 hover:border-[#E62429]">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#D4D4D4]">
                  Full-Stack Web Practice
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                  Designing accessible interfaces with HTML, CSS, JavaScript, and React.js backed by relational MySQL schemas.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#242424] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span>Computer Science & Web Architecture</span>
            <span className="text-[#B8B8B8] tabular-nums">P. 02</span>
          </div>
        </div>

        {/* 02 · EDUCATION (Stacked Straight Below About Me) */}
        <div
          id="education"
          className="flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#141414]/65 p-6 text-[#D4D4D4] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C2C] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span>02 · Education</span>
            <span className="font-semibold text-[#E62429]">Academic Ledger</span>
          </div>

          <div className="space-y-5 py-6">
            <div className="wave-card rounded-2xl border border-[#303030] bg-[#0D0D0D]/85 p-5 sm:p-6 hover:border-[#E62429]">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E62429]">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Undergraduate Degree</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold uppercase leading-snug tracking-[-0.015em] text-[#E5E5E5] sm:text-2xl">
                {EDUCATION.degree}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#B8B8B8]">
                <span className="font-semibold text-[#E0E0E0]">{EDUCATION.institution}</span>
                <span aria-hidden="true" className="text-[#E62429]">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                  {EDUCATION.location}
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#262626] pt-4">
                {ACADEMIC_TRANSCRIPTS.map((term) => (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() =>
                      setActiveTranscript({
                        title: `${EDUCATION.institution} — ${term.semesterLabel} Statement of Marks`,
                        subtitle: `${term.examSession} · Result: ${term.result}`,
                        meta: `SGPA ${term.sgpa} · Grand Total ${term.totalMarks} · ${term.credits} Credits`,
                        pdfUrl: term.pdfUrl,
                        transcriptSubjects: term.subjects,
                      })
                    }
                    className="wave-btn-outline group flex items-center justify-between rounded-xl border border-[#2C2C2C] bg-[#161616] px-4 py-3 text-left hover:border-[#E62429]"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                        {term.semesterLabel} · {term.examSession}
                      </span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-[#E5E5E5] tabular-nums">
                        SGPA {term.sgpa} ({term.totalMarks})
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E62429] group-hover:underline">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Marks PDF</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="wave-card rounded-2xl border border-[#303030] bg-[#0D0D0D]/85 p-5 sm:p-6 hover:border-[#E62429]">
              <div className="flex items-center justify-between gap-2 border-b border-[#2A2A2A] pb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#999999]">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                  <span>Foundational Areas</span>
                </span>
                <span className="text-[#E62429] tabular-nums">
                  {String(EDUCATION.courseworkFocus.length).padStart(2, '0')} Subjects
                </span>
              </div>

              <ul className="mt-3 divide-y divide-[#262626] text-sm text-[#C4C4C4]">
                {EDUCATION.courseworkFocus.map((topic, index) => (
                  <li key={topic} className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                    <span>{topic}</span>
                    <span className="font-mono text-xs text-[#E62429] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#2C2C2C] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span>{EDUCATION.institution} · Bengaluru</span>
            <span className="font-semibold text-[#D4D4D4] tabular-nums">P. 03</span>
          </div>
        </div>
      </div>

      <CredentialPdfModal
        documentItem={activeTranscript}
        onClose={() => setActiveTranscript(null)}
      />
    </section>
  );
}
