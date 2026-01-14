export type AcademicEvent = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
};

export const academicCalendar: AcademicEvent[] = [
  {
    id: '1',
    title: 'Pengisian KRS',
    date: '2026-02-01',
  },
  {
    id: '2',
    title: 'UTS Semester Genap',
    date: '2026-03-15',
  },
  {
    id: '3',
    title: 'UAS Semester Genap',
    date: '2026-06-20',
  },
];
