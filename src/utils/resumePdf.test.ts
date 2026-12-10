import test from 'node:test';
import assert from 'node:assert/strict';
import { buildResumeLines, generateResumePdfBytes } from './resumePdf';

test('buildResumeLines includes all required verified resume sections', () => {
  const lines = buildResumeLines();
  const joined = lines.map((l) => l.text).join('\n');

  assert.match(joined, /Nitheesh Reddy/);
  assert.match(joined, /B\.Tech Artificial Intelligence and Machine Learning/);
  assert.match(joined, /REVA University/);
  assert.match(joined, /Bengaluru, Karnataka/);
  assert.match(joined, /IPL Ticket Booking Website/);
  assert.match(joined, /School Bus Tracking System/);
  assert.match(joined, /Campus Facility Finder/);
  assert.match(joined, /C Student Time Manager/);
  assert.match(joined, /The Complete Data Structures and Algorithms Course in Python/);
  assert.match(joined, /Python 101 for Data Science/);
  assert.match(joined, /Data Visualization with Python/);
  assert.match(joined, /Ignite India 5\.0 Program/);
  assert.match(joined, /Sem I SGPA: 7\.95 \| Sem II SGPA: 8\.31/);
});

test('generateResumePdfBytes emits a structurally valid PDF 1.4 document', () => {
  const bytes = generateResumePdfBytes();
  const pdfText = new TextDecoder().decode(bytes);

  assert.equal(pdfText.startsWith('%PDF-1.4\n'), true);
  assert.equal(pdfText.trimEnd().endsWith('%%EOF'), true);
  assert.match(pdfText, /\/Type \/Catalog/);
  assert.match(pdfText, /\/Type \/Page/);
  assert.match(pdfText, /xref\n0 7\n/);
  assert.match(pdfText, /Nitheesh Reddy/);
  assert.match(pdfText, /REVA University/);
  assert.match(pdfText, /Ignite India 5\.0 Program/);
});
