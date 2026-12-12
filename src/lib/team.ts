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
    expertise: 'AI & Machine Learning Engineering',
    bio: 'Sameer builds AI and machine learning systems from prototype through production. At Palantir, he worked with operators on pipeline scheduling and with engineers on wind-energy site selection. At SoundHound, he built a pipeline that trained and deployed wake-up phrase models for in-car voice assistants. As co-founder and CTO of Actuality, he hired and led the engineering team that brought the product into production.',
    linkedin,
    patents,
  },
  {
    id: 'alexander-korostylov',
    name: 'Alexander Korostylov',
    firstName: 'Alexander',
    portrait: alexanderPortrait,
    expertise: 'Machine Learning Research & Engineering',
    bio: 'Alexander is an applied AI researcher who turns ideas into working prototypes and production systems. His work combines software engineering and applied mathematics across multimodal AI, signal processing, physics simulation and 3D systems. He has taken technologies from fundamental research through pilot deployments and is currently studying mathematical ways to describe meaning, context, perception and communication.',
    linkedin: 'https://www.linkedin.com/in/alexander-korostylov-3858441a/',
  },
  {
    id: 'william-hopkins',
    name: 'William Hopkins',
    firstName: 'William',
    portrait: williamPortrait,
    expertise: 'Government Strategy & Innovation',
    bio: 'William helps public-sector teams improve how they deliver services. As Director of Operations in a Toronto city councillor’s office, he introduced Salesforce and escalation workflows for constituent requests, trained and managed staff, and translated sensitive policy issues into clear public communications. His experience includes coordinating with city staff on transportation projects and resolving constituent service bottlenecks.',
    linkedin: 'https://www.linkedin.com/in/william-hopkins-t/',
  },
  {
    id: 'ahsan-shahid',
    name: 'Ahsan Shahid',
    firstName: 'Ahsan',
    portrait: ahsanPortrait,
    expertise: 'Logistics, Trade & Agriculture',
    bio: 'Ahsan leads supply chain and logistics at Sensei Ag, overseeing transportation, cold-chain operations and international trade. He has redesigned freight networks to reduce costs while maintaining two-day service and set up alternative grower supply to keep orders moving during disruptions. His experience also spans healthcare operations, and he holds an MBA from Queen’s University’s Smith School of Business.',
    linkedin: 'https://www.linkedin.com/in/ahsanshershahid/',
  },
];
