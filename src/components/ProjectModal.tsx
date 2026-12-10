import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FolderGit2, X, CheckCircle2, Search, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import type { ProjectModalMode } from './ProjectCard';
import { computeBookingTotal } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: ProjectItem | null;
  mode: ProjectModalMode;
  onModeChange: (mode: ProjectModalMode) => void;
  onClose: () => void;
}

const IPL_STANDS = [
  { id: 'upper', label: 'Upper Stand', price: 1200 },
  { id: 'east', label: 'East Pavilion', price: 2400 },
  { id: 'club', label: 'Club Terrace', price: 4500 },
] as const;

const BUS_ROUTES = [
  {
    id: 'route-1',
    name: 'Route 01 — Yelahanka Corridor',
    busNumber: 'KA-01-SB-104',
    stops: [
      { stop: 'Yelahanka New Town', time: '07:15 AM', state: 'Departed' },
      { stop: 'Bagalur Cross', time: '07:32 AM', state: 'En Route' },
      { stop: 'Campus Main Gate', time: '07:50 AM', state: 'Scheduled' },
    ],
  },
  {
    id: 'route-2',
    name: 'Route 02 — Hebbal Express',
    busNumber: 'KA-01-SB-208',
    stops: [
      { stop: 'Hebbal Flyover', time: '07:10 AM', state: 'Departed' },
      { stop: 'Kodigehalli Gate', time: '07:25 AM', state: 'Departed' },
      { stop: 'Campus Main Gate', time: '07:45 AM', state: 'Arriving' },
    ],
  },
] as const;

const CAMPUS_FACILITIES = [
  { name: 'Central Library & Digital Archive', block: 'Academic Block A · Ground Floor', kind: 'Study' },
  { name: 'AI & Machine Learning Computing Lab', block: 'Tech Wing · 2nd Floor', kind: 'Lab' },
  { name: 'Main Auditorium', block: 'Central Courtyard · Level 1', kind: 'Events' },
  { name: 'Student Innovation Hub', block: 'Block C · 1st Floor', kind: 'Workspace' },
] as const;

const C_SCHEDULE_TASKS = [
  { slot: '06:30 PM - 07:30 PM', task: 'Data Structures Practice (Trees & Heaps)', priority: 'High' },
  { slot: '07:45 PM - 08:30 PM', task: 'MySQL Normalization Lab Prep', priority: 'Medium' },
  { slot: '09:00 PM - 09:45 PM', task: 'C Pointer & File I/O Revision', priority: 'High' },
] as const;

export function ProjectModal({
  project,
  mode,
  onModeChange,
  onClose,
}: ProjectModalProps) {
  const [selectedStand, setSelectedStand] = useState<string>(IPL_STANDS[0].id);
  const [seatCount, setSeatCount] = useState(2);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [selectedRoute, setSelectedRoute] = useState<string>(BUS_ROUTES[0].id);
  const [facilityQuery, setFacilityQuery] = useState('');
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);

  useEffect(() => {
    setBookingConfirmed(false);
    setFacilityQuery('');
    setActiveScreenshotIdx(0);
  }, [project?.id, mode]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const activeStand = IPL_STANDS.find((s) => s.id === selectedStand) ?? IPL_STANDS[0];
  const bookingTotal = computeBookingTotal(activeStand.price, seatCount);
  const activeBusRoute = BUS_ROUTES.find((r) => r.id === selectedRoute) ?? BUS_ROUTES[0];
  const filteredFacilities = CAMPUS_FACILITIES.filter(
    (item) =>
      item.name.toLowerCase().includes(facilityQuery.trim().toLowerCase()) ||
      item.block.toLowerCase().includes(facilityQuery.trim().toLowerCase())
  );

  const gallery = project.galleryImages ?? [];
  const activeScreenshot = gallery[activeScreenshotIdx] ?? gallery[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#242424] bg-[#0A0A0A] p-6 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.98)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-5">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E62429]">
              {project.categoryLabel}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#242424] bg-[#050505] text-[#B8B8B8] hover:border-[#E62429] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Project inspection view"
          className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#242424] bg-[#050505] p-1"
        >
          {gallery.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'screenshots'}
              onClick={() => onModeChange('screenshots')}
              className={`min-h-[36px] rounded-lg px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                mode === 'screenshots'
                  ? 'bg-[#E62429] text-white shadow-[0_0_16px_-4px_rgba(230,36,41,0.65)]'
                  : 'text-[#B8B8B8] hover:text-white'
              }`}
            >
              Screenshots ({gallery.length})
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'demo'}
            onClick={() => onModeChange('demo')}
            className={`min-h-[36px] rounded-lg px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
              mode === 'demo'
                ? 'bg-[#E62429] text-white shadow-[0_0_16px_-4px_rgba(230,36,41,0.65)]'
                : 'text-[#B8B8B8] hover:text-white'
            }`}
          >
            Interactive Demo Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'github'}
            onClick={() => onModeChange('github')}
            className={`min-h-[36px] rounded-lg px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
              mode === 'github'
                ? 'bg-[#E62429] text-white shadow-[0_0_16px_-4px_rgba(230,36,41,0.65)]'
                : 'text-[#B8B8B8] hover:text-white'
            }`}
          >
            GitHub Repository & Architecture
          </button>
        </div>

        {mode === 'screenshots' && activeScreenshot ? (
          <div className="mt-6 space-y-4">
            <div className="overflow-hidden rounded-xl border border-[#242424] bg-[#050505]">
              <img
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                referrerPolicy="no-referrer"
                className="w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">
                {activeScreenshot.label}
              </p>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-lg bg-[#E62429] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white whitespace-nowrap hover:bg-[#A50018] shadow-[0_0_18px_-5px_rgba(230,36,41,0.65)] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Live Deployment</span>
                </a>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveScreenshotIdx(idx)}
                  className={`overflow-hidden rounded-lg border text-left transition-colors ${
                    idx === activeScreenshotIdx
                      ? 'border-[#E62429] bg-[#A50018]/20'
                      : 'border-[#242424] bg-[#151515] hover:border-[#E62429]/60'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover object-top"
                  />
                  <p className="truncate px-2 py-1.5 text-[11px] font-medium text-[#B8B8B8]">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : mode === 'github' ? (
          <div className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-[#B8B8B8]">
              {project.architectureNote}
            </p>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#777777]">
                Technology Stack
              </h4>
              <p className="mt-1.5 font-mono text-sm text-[#E62429]">
                {project.techStack.join(' · ')}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#777777]">
                Module Structure
              </h4>
              <ul className="mt-2 divide-y divide-[#242424] rounded-xl border border-[#242424] bg-[#151515] font-mono text-xs text-[#B8B8B8]">
                {project.repoStructure.map((filePath) => (
                  <li key={filePath} className="flex items-center gap-2.5 px-4 py-2.5">
                    <FolderGit2 className="h-3.5 w-3.5 text-[#E62429] shrink-0" aria-hidden="true" />
                    <span>{filePath}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#242424] bg-[#151515] p-4 text-xs leading-relaxed text-[#B8B8B8]">
              No external GitHub repository URL is fabricated here. Connect your live repository URL directly in{' '}
              <span className="font-mono text-[#E62429]">src/data/portfolioData.ts</span>{' '}
              when publishing the repository publicly.
            </div>

            {project.liveDemoUrl && (
              <div className="flex justify-end">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E62429] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white whitespace-nowrap hover:bg-[#A50018] transition-all duration-150 shadow-[0_0_20px_-6px_rgba(230,36,41,0.65)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Deployment</span>
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {project.id === 'ipl-ticket-booking' && (
              <div className="space-y-4 rounded-xl border border-[#242424] bg-[#151515] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242424] pb-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#777777]">Interactive Fixture Flow</p>
                    <p className="font-display text-sm font-semibold text-white">
                      M. Chinnaswamy Stadium · Evening Match
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#E62429]">Bengaluru</span>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium text-[#B8B8B8]">Select Stand Tier</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {IPL_STANDS.map((stand) => (
                      <button
                        key={stand.id}
                        type="button"
                        onClick={() => {
                          setSelectedStand(stand.id);
                          setBookingConfirmed(false);
                        }}
                        className={`rounded-lg border p-3 text-left transition-colors ${
                          selectedStand === stand.id
                            ? 'border-[#E62429] bg-[#A50018]/25 text-white'
                            : 'border-[#242424] bg-[#0A0A0A] text-[#B8B8B8] hover:border-[#E62429]/60'
                        }`}
                      >
                        <p className="text-xs font-semibold text-white">{stand.label}</p>
                        <p className="mt-1 font-mono text-xs text-[#E62429] tabular-nums">
                          INR {stand.price}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242424] pt-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#777777]">Seats</span>
                    <button
                      type="button"
                      aria-label="Decrease seats"
                      onClick={() => {
                        setSeatCount((c) => Math.max(1, c - 1));
                        setBookingConfirmed(false);
                      }}
                      className="h-8 w-8 rounded-lg border border-[#242424] bg-[#0A0A0A] text-sm font-semibold text-white hover:border-[#E62429]"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-mono text-sm font-semibold text-white tabular-nums">
                      {seatCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase seats"
                      onClick={() => {
                        setSeatCount((c) => Math.min(6, c + 1));
                        setBookingConfirmed(false);
                      }}
                      className="h-8 w-8 rounded-lg border border-[#242424] bg-[#0A0A0A] text-sm font-semibold text-white hover:border-[#E62429]"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-[#777777]">Estimated Total</p>
                      <p className="font-mono text-base font-bold text-white tabular-nums">
                        INR {bookingTotal.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingConfirmed(true)}
                      className="min-h-[40px] rounded-lg bg-[#E62429] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A50018] transition-colors"
                    >
                      Reserve Seats
                    </button>
                  </div>
                </div>

                {bookingConfirmed && (
                  <div className="flex items-center gap-2 rounded-lg border border-[#E62429]/60 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                    <span>
                      Preview reservation confirmed: {seatCount} seat(s) in {activeStand.label} (INR {bookingTotal.toLocaleString('en-IN')}).
                    </span>
                  </div>
                )}
              </div>
            )}

            {project.id === 'school-bus-tracking' && (
              <div className="space-y-4 rounded-xl border border-[#242424] bg-[#151515] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#777777]">Select Transport Route</p>
                  <div className="flex gap-2">
                    {BUS_ROUTES.map((route) => (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => setSelectedRoute(route.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          selectedRoute === route.id
                            ? 'bg-[#E62429] text-white'
                            : 'border border-[#242424] bg-[#0A0A0A] text-[#B8B8B8] hover:border-[#E62429] hover:text-white'
                        }`}
                      >
                        {route.busNumber}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#242424] pt-3">
                  <p className="font-display text-sm font-semibold text-white">
                    {activeBusRoute.name}
                  </p>
                  <div className="mt-3 divide-y divide-[#242424] rounded-lg border border-[#242424] bg-[#0A0A0A]">
                    {activeBusRoute.stops.map((stopItem) => (
                      <div
                        key={stopItem.stop}
                        className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                      >
                        <span className="font-medium text-[#B8B8B8]">{stopItem.stop}</span>
                        <div className="flex items-center gap-3 font-mono tabular-nums">
                          <span className="text-[#777777]">{stopItem.time}</span>
                          <span className="text-[#E62429]">{stopItem.state}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {project.id === 'campus-facility-finder' && (
              <div className="space-y-4 rounded-xl border border-[#242424] bg-[#151515] p-5">
                <div>
                  <label htmlFor="facility-search" className="block text-xs font-medium text-[#B8B8B8]">
                    Search Campus Facilities
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#E62429]" aria-hidden="true" />
                    <input
                      id="facility-search"
                      type="text"
                      value={facilityQuery}
                      onChange={(e) => setFacilityQuery(e.target.value)}
                      placeholder="Filter by lab, library, auditorium..."
                      className="w-full rounded-lg border border-[#242424] bg-[#0A0A0A] py-2 pr-3 pl-9 text-sm text-white placeholder:text-[#777777] focus:border-[#E62429]"
                    />
                  </div>
                </div>

                <div className="divide-y divide-[#242424] rounded-lg border border-[#242424] bg-[#0A0A0A]">
                  {filteredFacilities.length > 0 ? (
                    filteredFacilities.map((facility) => (
                      <div key={facility.name} className="flex items-center justify-between gap-4 px-4 py-3 text-xs">
                        <div>
                          <p className="font-semibold text-white">{facility.name}</p>
                          <p className="mt-0.5 text-[#777777]">{facility.block}</p>
                        </div>
                        <span className="font-mono text-[#E62429]">{facility.kind}</span>
                      </div>
                    ))
                  ) : (
                    <p className="px-4 py-4 text-xs text-[#777777]">
                      No matching campus facilities found for "{facilityQuery}".
                    </p>
                  )}
                </div>
              </div>
            )}

            {project.id === 'c-student-time-manager' && (
              <div className="space-y-3 rounded-xl border border-[#242424] bg-[#151515] p-5 font-mono text-xs">
                <p className="text-[#777777]">Console Schedule Output Preview</p>
                <div className="divide-y divide-[#242424] rounded-lg border border-[#242424] bg-[#0A0A0A]">
                  {C_SCHEDULE_TASKS.map((entry) => (
                    <div key={entry.slot} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                      <div>
                        <p className="text-[#B8B8B8]">{entry.task}</p>
                        <p className="mt-0.5 text-[#777777] tabular-nums">{entry.slot}</p>
                      </div>
                      <span className="text-[#E62429]">Priority: {entry.priority}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-[#777777]">
              Interactive simulation demonstrating the application workflow inside the portfolio without requiring an external deployment URL.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
