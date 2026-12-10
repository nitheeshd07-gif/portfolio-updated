export interface MagazineSpreadMeta {
  index: number;
  id: string;
  navLabel: string;
  title: string;
  folio: string;
  pageRange: string;
}

export const MAGAZINE_SPREADS: MagazineSpreadMeta[] = [
  {
    index: 0,
    id: 'home',
    navLabel: 'Cover',
    title: 'Cover Spread',
    folio: '01 / 06',
    pageRange: 'PP. 01–02',
  },
  {
    index: 1,
    id: 'about',
    navLabel: 'Profile',
    title: 'Profile & Academia',
    folio: '02 / 06',
    pageRange: 'PP. 03–04',
  },
  {
    index: 2,
    id: 'skills',
    navLabel: 'Skills',
    title: 'Technical Disciplines',
    folio: '03 / 06',
    pageRange: 'PP. 05–06',
  },
  {
    index: 3,
    id: 'projects',
    navLabel: 'Projects',
    title: 'Selected Works',
    folio: '04 / 06',
    pageRange: 'PP. 07–08',
  },
  {
    index: 4,
    id: 'resume',
    navLabel: 'Credentials',
    title: 'Certifications & CV',
    folio: '05 / 06',
    pageRange: 'PP. 09–10',
  },
  {
    index: 5,
    id: 'contact',
    navLabel: 'Contact',
    title: 'Network & Inquiry',
    folio: '06 / 06',
    pageRange: 'PP. 11–12',
  },
];
