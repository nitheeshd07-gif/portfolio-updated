import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

interface PdfLineSpec {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spaceAfter: number;
  indent?: number;
}

export function buildResumeLines(): PdfLineSpec[] {
  const lines: PdfLineSpec[] = [];

  lines.push({ text: PROFILE.name, font: 'F2', size: 20, spaceAfter: 6 });
  lines.push({
    text: `${PROFILE.degree} | ${PROFILE.university}`,
    font: 'F1',
    size: 11,
    spaceAfter: 4,
  });
  lines.push({
    text: `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone}`,
    font: 'F1',
    size: 9.5,
    spaceAfter: 4,
  });
  lines.push({
    text: `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
    font: 'F1',
    size: 9,
    spaceAfter: 14,
  });

  lines.push({ text: 'PROFILE SUMMARY', font: 'F2', size: 11, spaceAfter: 6 });
  for (const wrapped of wrapLine(PROFILE.summary, 88)) {
    lines.push({ text: wrapped, font: 'F1', size: 10, spaceAfter: 4 });
  }
  lines.push({ text: '', font: 'F1', size: 8, spaceAfter: 8 });

  lines.push({ text: 'EDUCATION', font: 'F2', size: 11, spaceAfter: 5 });
  lines.push({ text: EDUCATION.degree, font: 'F2', size: 10, spaceAfter: 2 });
  lines.push({
    text: `${EDUCATION.institution} - ${EDUCATION.location} | Sem I SGPA: 7.95 | Sem II SGPA: 8.31`,
    font: 'F1',
    size: 9.5,
    spaceAfter: 10,
  });

  lines.push({ text: 'TECHNICAL SKILLS', font: 'F2', size: 11, spaceAfter: 5 });
  const skillsLine = TECHNICAL_SKILLS.map((s) => s.name).join('  |  ');
  for (const wrapped of wrapLine(skillsLine, 88)) {
    lines.push({ text: wrapped, font: 'F1', size: 9.5, spaceAfter: 3 });
  }
  lines.push({ text: '', font: 'F1', size: 6, spaceAfter: 6 });

  lines.push({ text: 'PROJECTS', font: 'F2', size: 11, spaceAfter: 5 });
  for (const project of PROJECTS) {
    lines.push({
      text: `${project.title} (${project.techStack.join(', ')})`,
      font: 'F2',
      size: 9.5,
      spaceAfter: 2,
    });
    for (const wrapped of wrapLine(project.summary, 88)) {
      lines.push({
        text: wrapped,
        font: 'F1',
        size: 9,
        spaceAfter: 2,
        indent: 10,
      });
    }
    lines.push({ text: '', font: 'F1', size: 4, spaceAfter: 3 });
  }

  lines.push({ text: 'CERTIFICATIONS', font: 'F2', size: 11, spaceAfter: 5 });
  for (const cert of CERTIFICATIONS) {
    lines.push({
      text: `${cert.title} - ${cert.issuer} (${cert.issuedDate})`,
      font: 'F1',
      size: 9.5,
      spaceAfter: 3.5,
    });
  }

  return lines;
}

export function generateResumePdfBytes(): Uint8Array {
  const specs = buildResumeLines();
  const streamCommands: string[] = [];

  let cursorY = 755;
  const marginX = 50;

  // Top accent rule
  streamCommands.push('0.23 0.51 0.96 RG 1.5 w 50 775 m 562 775 l S');

  for (const spec of specs) {
    if (cursorY < 54) {
      break;
    }
    if (spec.text) {
      const x = marginX + (spec.indent ?? 0);
      streamCommands.push('BT');
      streamCommands.push(`/${spec.font} ${spec.size} Tf`);
      if (spec.font === 'F2' && spec.size === 11) {
        streamCommands.push('0.14 0.25 0.56 rg');
      } else {
        streamCommands.push('0.10 0.13 0.20 rg');
      }
      streamCommands.push(`1 0 0 1 ${x} ${cursorY} Tm`);
      streamCommands.push(`(${escapePdfText(spec.text)}) Tj`);
      streamCommands.push('ET');
    }
    cursorY -= spec.size + spec.spaceAfter;
  }

  const contentStream = streamCommands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new TextEncoder().encode(pdf);
}

export function triggerResumeDownload(): void {
  const bytes = generateResumePdfBytes();
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Nitheesh_Reddy_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
