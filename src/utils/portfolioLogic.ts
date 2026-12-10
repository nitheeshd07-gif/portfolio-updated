import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function filterSkillsByCategory(
  skills: readonly SkillItem[],
  category: SkillCategory
): SkillItem[] {
  if (category === 'all') {
    return [...skills];
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject line.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function computeBookingTotal(seatPrice: number, seatCount: number): number {
  if (seatPrice < 0 || seatCount <= 0) {
    return 0;
  }
  return seatPrice * seatCount;
}

export interface WheelNavigationInput {
  deltaY: number;
  deltaX: number;
  activeSpread: number;
  totalSpreads: number;
  scrollY: number;
  maxScrollY: number;
}

export function resolveWheelSpreadTarget({
  deltaY,
  deltaX,
  activeSpread,
  totalSpreads,
  scrollY,
  maxScrollY,
}: WheelNavigationInput): number | null {
  if (totalSpreads <= 1) return null;
  if (Math.abs(deltaY) < 18 || Math.abs(deltaY) <= Math.abs(deltaX)) {
    return null;
  }

  const boundaryTolerance = 12;
  if (deltaY > 0) {
    const atBottom = scrollY >= maxScrollY - boundaryTolerance;
    if (atBottom && activeSpread < totalSpreads - 1) {
      return activeSpread + 1;
    }
    return null;
  }

  const atTop = scrollY <= boundaryTolerance;
  if (atTop && activeSpread > 0) {
    return activeSpread - 1;
  }
  return null;
}

export interface SectionAnchorRect {
  index: number;
  top: number;
}

export function resolveActiveSectionIndex(
  sections: readonly SectionAnchorRect[],
  viewportAnchorY: number
): number {
  let active = 0;
  for (const section of sections) {
    if (section.top <= viewportAnchorY) {
      active = section.index;
    }
  }
  return active;
}

