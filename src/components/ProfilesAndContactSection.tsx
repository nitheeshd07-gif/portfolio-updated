import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  hasContactFormErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ProfilesAndContactSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);
  const [copiedPlatform, setCopiedPlatform] = useState<'github' | 'linkedin' | 'email' | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (hasContactFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...formValues });
    setFormValues(INITIAL_FORM);
  };

  const handleCopyProfileQuery = (platform: 'github' | 'linkedin' | 'email') => {
    const text =
      platform === 'github'
        ? PROFILE.githubUrl
        : platform === 'linkedin'
          ? PROFILE.linkedinUrl
          : PROFILE.email;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedPlatform(platform);
    setTimeout(() => setCopiedPlatform(null), 2500);
  };

  return (
    <section
      id="contact"
      aria-label="Developer Network and Contact"
      className="w-full border-b border-[#242424]"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-12 px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
        {/* 07 · DEVELOPER NETWORK */}
        <div
          id="profiles"
          className="flex flex-col justify-between rounded-2xl border border-[#242424] bg-[#0A0A0A]/65 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span className="text-[#E62429]">07 · GitHub & LinkedIn</span>
            <span>Developer Network</span>
          </div>

          <div className="py-6">
            <h2 className="font-editorial text-[1.4rem] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-[#E5E5E5] sm:text-4xl text-balance">
              Connect & Start a <span className="text-[#E62429]">Conversation</span>.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
              Open to internships, collaborative software projects, and AI/ML learning opportunities in Bengaluru and beyond.
            </p>

            {/* Straight Single-Column GitHub, LinkedIn & Direct Contact Stack */}
            <div className="mt-5 flex flex-col gap-3.5">
              <div className="wave-card rounded-2xl border border-[#242424] bg-[#050505]/82 p-5 hover:border-[#E62429]">
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-[#E62429]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase tracking-[-0.01em] text-white">
                      GitHub
                    </h3>
                    <p className="font-mono text-[11px] text-[#999999]">Code Repositories & Practice</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#B8B8B8]">
                  Explore code organization across Python, C Programming, Data Structures and Algorithms, React.js, and MySQL projects.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wave-btn-primary inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#E62429] px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open GitHub</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyProfileQuery('github')}
                    className="wave-btn-outline inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#242424] bg-transparent px-3.5 py-1.5 font-display text-xs font-medium text-[#EAEAEA] whitespace-nowrap shrink-0 hover:border-[#E62429] hover:text-white"
                  >
                    {copiedPlatform === 'github' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                        <span>URL Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="wave-card rounded-2xl border border-[#242424] bg-[#050505]/82 p-5 hover:border-[#E62429]">
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-[#E62429]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase tracking-[-0.01em] text-white">
                      LinkedIn
                    </h3>
                    <p className="font-mono text-[11px] text-[#999999]">Academic & Career Network</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#B8B8B8]">
                  Connect regarding Artificial Intelligence and Machine Learning internships, collaborative student engineering projects, and technical roles in Bengaluru.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wave-btn-primary inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#E62429] px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open LinkedIn</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyProfileQuery('linkedin')}
                    className="wave-btn-outline inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#242424] bg-transparent px-3.5 py-1.5 font-display text-xs font-medium text-[#EAEAEA] whitespace-nowrap shrink-0 hover:border-[#E62429] hover:text-white"
                  >
                    {copiedPlatform === 'linkedin' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                        <span>URL Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-[#242424] bg-[#050505]/85 p-5">
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-xs text-[#E5E5E5] transition-colors hover:text-[#E62429]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyProfileQuery('email')}
                    aria-label="Copy email address"
                    className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-[#2C2C2C] bg-[#0F0F0F] px-2.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#D4D4D4] transition-colors hover:border-[#E62429] hover:text-white"
                  >
                    {copiedPlatform === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-[#E62429]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#E62429]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-2.5 border-t border-[#1D1D1D] pt-3 text-xs text-[#E5E5E5] transition-colors hover:text-[#E62429]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
              {PROFILE.university} · {PROFILE.location}
            </span>
            <span className="text-[#EAEAEA] tabular-nums">P. 08</span>
          </div>
        </div>

        {/* 08 · CONTACT DISPATCH (Stacked Straight Below Network) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#141414]/65 p-6 text-[#D4D4D4] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C2C] pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span>08 · Contact Dispatch</span>
            <span className="font-semibold text-[#E62429]">Direct Inquiry</span>
          </div>

          <div className="py-6">
            <div className="wave-card rounded-2xl border border-[#303030] bg-[#0D0D0D]/85 p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] sm:p-6 hover:border-[#E62429]">
              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start justify-center py-6"
                >
                  <div className="flex items-center gap-2.5 text-[#E62429]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#E5E5E5]">
                      Message Prepared
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
                    Thank you, {submittedRecord.name}. Your inquiry regarding{' '}
                    <span className="font-semibold text-[#E5E5E5]">"{submittedRecord.subject}"</span>{' '}
                    has been validated and recorded locally for this session.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(submittedRecord.subject)}&body=${encodeURIComponent(`From: ${submittedRecord.name} (${submittedRecord.email})\n\n${submittedRecord.message}`)}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#E62429] px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#750000]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-[#3A3A3A] bg-transparent px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-[#E0E0E0] transition-colors hover:border-[#E62429] hover:bg-[#242424]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <div className="border-b border-[#2A2A2A] pb-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E62429]">
                      Correspondence Form
                    </p>
                    <p className="mt-1 text-xs text-[#999999]">
                      Directed to {PROFILE.name} · {PROFILE.email} · {PROFILE.phone}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C4C4C4]">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-[#333333] bg-[#1C1C1C] px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#777777] transition-colors focus:border-[#E62429] focus:bg-[#242424]"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E62429]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C4C4C4]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[#333333] bg-[#1C1C1C] px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#777777] transition-colors focus:border-[#E62429] focus:bg-[#242424]"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E62429]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C4C4C4]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formValues.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Project collaboration or internship inquiry"
                      className="mt-2 w-full rounded-xl border border-[#333333] bg-[#1C1C1C] px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#777777] transition-colors focus:border-[#E62429] focus:bg-[#242424]"
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E62429]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C4C4C4]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write your message here..."
                      className="mt-2 w-full rounded-xl border border-[#333333] bg-[#1C1C1C] px-3.5 py-2.5 text-sm text-[#E5E5E5] placeholder:text-[#777777] transition-colors focus:border-[#E62429] focus:bg-[#242424]"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E62429]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="wave-btn-primary inline-flex min-h-[44px] w-fit items-center justify-center gap-2 rounded-xl bg-[#E62429] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap hover:bg-[#750000]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#2C2C2C] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
            <span>© 2026 {PROFILE.name}</span>
            <span className="font-semibold text-[#D4D4D4] tabular-nums">P. 09</span>
          </div>
        </div>
      </div>
    </section>
  );
}
