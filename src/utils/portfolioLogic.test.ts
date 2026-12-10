import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_TRANSCRIPTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import {
  computeBookingTotal,
  filterProjectsByCategory,
  filterSkillsByCategory,
  hasContactFormErrors,
  resolveActiveSectionIndex,
  resolveWheelSpreadTarget,
  validateContactForm,
} from './portfolioLogic';

test('verified profile and curriculum data match exact requirements', () => {
  assert.equal(PROFILE.name, 'Nitheesh Reddy');
  assert.equal(PROFILE.email, 'nitheesh.d07@gmail.com');
  assert.equal(PROFILE.phone, '8247078281');
  assert.equal(PROFILE.githubUrl, 'https://github.com/nitheeshd07-gif');
  assert.equal(PROFILE.linkedinUrl, 'https://lnkd.in/p/dR2_vsgE');
  assert.equal(EDUCATION.degree, 'B.Tech Artificial Intelligence and Machine Learning');
  assert.equal(EDUCATION.institution, 'REVA University');
  assert.equal(EDUCATION.location, 'Bengaluru, Karnataka');

  assert.equal(TECHNICAL_SKILLS.length, 8);
  assert.deepEqual(
    TECHNICAL_SKILLS.map((s) => s.name),
    [
      'Python',
      'C Programming',
      'Data Structures and Algorithms',
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'MySQL',
    ]
  );

  assert.equal(PROJECTS.length, 4);
  assert.deepEqual(
    PROJECTS.map((p) => p.title),
    [
      'IPL Ticket Booking Website',
      'School Bus Tracking System',
      'Campus Facility Finder',
      'C Student Time Manager',
    ]
  );

  const campusFinder = PROJECTS.find((p) => p.id === 'campus-facility-finder');
  assert.equal(campusFinder?.liveDemoUrl, 'https://campus-facility-finder-alpha.vercel.app/');
  assert.equal(campusFinder?.galleryImages?.length, 5);

  assert.equal(CERTIFICATIONS.length, 4);
  assert.deepEqual(
    CERTIFICATIONS.map((c) => c.title),
    [
      'The Complete Data Structures and Algorithms Course in Python',
      'Python 101 for Data Science',
      'Data Visualization with Python',
      'Ignite India 5.0 Program',
    ]
  );
  assert.equal(ACADEMIC_TRANSCRIPTS.length, 2);
  assert.equal(ACADEMIC_TRANSCRIPTS[0].sgpa, '8.31');
  assert.equal(ACADEMIC_TRANSCRIPTS[1].sgpa, '7.95');
});

test('filterSkillsByCategory partitions core and web/database skills accurately', () => {
  const all = filterSkillsByCategory(TECHNICAL_SKILLS, 'all');
  const core = filterSkillsByCategory(TECHNICAL_SKILLS, 'core');
  const webDb = filterSkillsByCategory(TECHNICAL_SKILLS, 'web-db');

  assert.equal(all.length, 8);
  assert.equal(core.length, 3);
  assert.equal(webDb.length, 5);
  assert.equal(core.length + webDb.length, all.length);
});

test('filterProjectsByCategory filters projects cleanly', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 4);
  assert.equal(filterProjectsByCategory(PROJECTS, 'web').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'frontend').length, 1);
  assert.equal(filterProjectsByCategory(PROJECTS, 'systems').length, 1);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalidErrors = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(hasContactFormErrors(invalidErrors), true);
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.subject);
  assert.ok(invalidErrors.message);

  const validErrors = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    subject: 'Internship Opportunity',
    message: 'Hello Nitheesh, reaching out regarding an AI/ML internship role.',
  });
  assert.equal(hasContactFormErrors(validErrors), false);
});

test('computeBookingTotal handles valid and edge inputs safely', () => {
  assert.equal(computeBookingTotal(2400, 3), 7200);
  assert.equal(computeBookingTotal(1200, 0), 0);
  assert.equal(computeBookingTotal(-500, 2), 0);
});

test('resolveWheelSpreadTarget turns spreads only at vertical scroll boundaries', () => {
  assert.equal(
    resolveWheelSpreadTarget({
      deltaY: 60,
      deltaX: 0,
      activeSpread: 0,
      totalSpreads: 6,
      scrollY: 0,
      maxScrollY: 0,
    }),
    1
  );
  assert.equal(
    resolveWheelSpreadTarget({
      deltaY: 60,
      deltaX: 0,
      activeSpread: 3,
      totalSpreads: 6,
      scrollY: 100,
      maxScrollY: 500,
    }),
    null
  );
  assert.equal(
    resolveWheelSpreadTarget({
      deltaY: -50,
      deltaX: 0,
      activeSpread: 3,
      totalSpreads: 6,
      scrollY: 2,
      maxScrollY: 500,
    }),
    2
  );
  assert.equal(
    resolveWheelSpreadTarget({
      deltaY: 10,
      deltaX: 0,
      activeSpread: 0,
      totalSpreads: 6,
      scrollY: 0,
      maxScrollY: 0,
    }),
    null
  );
});

test('resolveActiveSectionIndex identifies active vertical scroll section accurately', () => {
  const sampleRects = [
    { index: 0, top: -900 },
    { index: 1, top: -150 },
    { index: 2, top: 220 },
    { index: 3, top: 980 },
  ];
  assert.equal(resolveActiveSectionIndex(sampleRects, 300), 2);
  assert.equal(resolveActiveSectionIndex(sampleRects, 100), 1);
  assert.equal(resolveActiveSectionIndex([{ index: 0, top: 50 }], 300), 0);
});

