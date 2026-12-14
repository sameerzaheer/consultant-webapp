import { linkedin } from '@/lib/catalog';
import { patents } from '@/lib/patents';
import sameerPortrait from '@/images/team/sameer.webp';
import alexanderPortrait from '@/images/team/alexander.webp';
import williamPortrait from '@/images/team/william.webp';
import ahsanPortrait from '@/images/team/ahsan.webp';

export const team = [
  {
    id: 'sameer-zaheer',
    name: 'Sameer Zaheer',
    firstName: 'Sameer',
    portrait: sameerPortrait,
    flags: ['ca', 'us'] as const,
    expertise: 'AI & Machine Learning Engineering',
    bio: 'Sameer builds AI and machine learning systems from prototype through production. His experience includes work at Palantir and SoundHound, and co-founding Actuality, where he led the engineering team as CTO.',
    linkedin,
    patents,
  },
  {
    id: 'alexander-korostylov',
    name: 'Alexander Korostylov',
    firstName: 'Alexander',
    portrait: alexanderPortrait,
    flags: ['ca', 'ua'] as const,
    expertise: 'Machine Learning Research & Engineering',
    bio: 'Alexander is an applied AI researcher who turns ideas into working prototypes and production systems. His work combines software engineering and applied mathematics, taking technologies from research through to pilot deployments.',
    linkedin: 'https://www.linkedin.com/in/alexander-korostylov-3858441a/',
  },
  {
    id: 'william-hopkins',
    name: 'William Hopkins',
    firstName: 'William',
    portrait: williamPortrait,
    flags: ['us', 'ca'] as const,
    expertise: 'Government Strategy & Innovation',
    bio: 'William helps public-sector teams improve how they deliver services. His experience in municipal government spans operations, team leadership, policy and public communications.',
    linkedin: 'https://www.linkedin.com/in/william-hopkins-t/',
  },
  {
    id: 'ahsan-shahid',
    name: 'Ahsan Shahid',
    firstName: 'Ahsan',
    portrait: ahsanPortrait,
    flags: ['ca', 'us'] as const,
    expertise: 'Logistics, Trade & Agriculture',
    bio: 'Ahsan holds an MBA from Queen’s University and has extensive experience in supply chain, logistics and agriculture. His background also includes healthcare and nursing operations.',
    linkedin: 'https://www.linkedin.com/in/ahsanshershahid/',
  },
];
