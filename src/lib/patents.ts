interface Patent {
  title: string;
  number: string;
  status: 'Published' | 'Granted';
  date: string;
  note: string;
  href: string;
  relatedHref?: string;
}

export const patents: Patent[] = [
  {
    title: 'System and Methods of Segmenting Vessels from Medical Imaging Data',
    number: 'US 10102633',
    status: 'Granted',
    date: '2018-10-16',
    note: 'Medical imaging segmentation work.',
    href: 'https://patents.google.com/patent/US10102633B2/en',
  },
  {
    title: 'Custom Wake Phrase Training',
    number: 'US 20210050003',
    status: 'Published',
    date: '2021-02-18',
    note: 'Filed while leading the ML team at SoundHound.',
    href: 'https://patents.google.com/patent/US20210050003A1/en',
  },
  {
    title: 'Server-Supported Recognition of Wake Phrases',
    number: 'US 12051403',
    status: 'Granted',
    date: '2024-07-30',
    note: 'Filed while leading the ML team at SoundHound.',
    href: 'https://patents.google.com/patent/US12051403B2/en',
  },
  {
    title: 'Machine Learning and Language Model-Assisted Geospatial Data Analysis and Visualization',
    number: 'US 12625901',
    status: 'Granted',
    date: '2026-05-12',
    note: 'From the wind-siting system built as a Forward Deployed Engineer at Palantir.',
    href: 'https://patents.google.com/patent/US12625901B2/en',
    relatedHref: '/work/geospatial-wind-siting-ml/',
  },
];
