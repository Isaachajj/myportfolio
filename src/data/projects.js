import cHome from '../assets/projects/cruising-home.webp'
import cFull from '../assets/projects/cruising-fullday.webp'
import cSaf from '../assets/projects/cruising-safaris.webp'
import cExp from '../assets/projects/cruising-experiences.webp'
import cDes from '../assets/projects/cruising-destinations.webp'
import cBook from '../assets/projects/cruising-booking.webp'
import cSafD from '../assets/projects/cruising-safari-detail.webp'

import sHome from '../assets/projects/sulesh-home.webp'
import sDes from '../assets/projects/sulesh-destinations.webp'
import sExp from '../assets/projects/sulesh-experiences.webp'
import sSaf from '../assets/projects/sulesh-safaris.webp'
import sSafD from '../assets/projects/sulesh-safari-detail.webp'
import sTour from '../assets/projects/sulesh-tour-detail.webp'

export const clientProjects = [
  {
    id: 'cruising',
    index: '01',
    name: 'Cruising in Zanzibar Tours & Safaris',
    short: 'Cruising in Zanzibar',
    url: 'https://cruisinginzanzibar.com/',
    domain: 'cruisinginzanzibar.com',
    industry: 'Tourism & Travel',
    value: 'TSh 600,000',
    status: 'Completed & deployed',
    statusTone: 'live',
    description:
      "Designed and developed a modern tourism website showcasing Zanzibar's tours, destinations, safari packages and travel experiences, with WhatsApp-based booking communication.",
    deliverables: [
      'Tourism homepage with hero image slider',
      'Tour listings and tour detail pages',
      'Full-day tour packages',
      'Destination pages',
      'Responsive design with multilingual navigation',
      'WhatsApp booking integration',
      'Vercel deployment',
      'Custom domain and DNS configuration',
    ],
    tags: ['React.js', 'JavaScript', 'CSS3', 'Responsive Design', 'Vercel', 'Custom Domain & DNS'],
    shots: [
      { src: cHome, alt: 'Cruising in Zanzibar homepage with hero slider', label: 'Homepage' },
      { src: cFull, alt: 'Full-day trip packages listing', label: 'Full-day packages' },
      { src: cSaf, alt: 'Tanzania safari packages listing', label: 'Safari packages' },
      { src: cExp, alt: 'Zanzibar experiences listing', label: 'Experiences' },
      { src: cDes, alt: 'Destinations explorer', label: 'Destinations' },
      { src: cSafD, alt: 'Safari detail page with booking panel', label: 'Safari detail' },
      { src: cBook, alt: 'Package detail page with booking form', label: 'Booking flow' },
    ],
  },
  {
    id: 'sulesh',
    index: '02',
    name: 'Sulesh Tours & Safaris',
    short: 'Sulesh Tours & Safaris',
    url: 'https://suleshtour.vercel.app/',
    domain: 'suleshtour.vercel.app',
    industry: 'Tourism & Travel',
    value: 'TSh 600,000',
    status: 'Deployed · custom domain pending',
    statusTone: 'pending',
    description:
      'Designed and developed a tourism website to help a tourism business establish a professional online presence and showcase its Zanzibar tours and Tanzania safaris.',
    deliverables: [
      'Website design and responsive frontend',
      'Tourism content presentation',
      'Navigation and user experience',
      'Tour and safari detail pages',
      'Production deployment on Vercel',
      'Prepared for custom domain connection',
    ],
    tags: ['React.js', 'JavaScript', 'CSS3', 'Responsive Design', 'Vercel'],
    shots: [
      { src: sHome, alt: 'Sulesh Tours homepage hero', label: 'Homepage' },
      { src: sDes, alt: 'Explore Zanzibar destinations', label: 'Destinations' },
      { src: sExp, alt: 'Zanzibar experiences listing', label: 'Experiences' },
      { src: sSaf, alt: 'Safari packages listing', label: 'Safari packages' },
      { src: sSafD, alt: 'Ultimate Tanzania Grand Safari detail page', label: 'Safari detail' },
      { src: sTour, alt: 'Mnemba Atoll snorkeling tour detail page', label: 'Tour detail' },
    ],
  },
]

// Add repository links later: set `repo: 'https://github.com/...'`
export const otherProjects = [
  {
    name: 'SmartKilimo',
    kind: 'AI concept',
    status: 'Concept',
    description:
      'AI-powered plant disease detection concept aimed at helping farmers identify crop problems early from photos of their plants.',
    tags: ['Machine Learning', 'Computer Vision', 'Agritech'],
    repo: '',
  },
  {
    name: 'AI-BankGuard',
    kind: 'Fraud detection',
    status: 'Personal project',
    description:
      'A fraud detection project exploring how machine learning can flag suspicious banking transactions.',
    tags: ['Machine Learning', 'Data Science', 'Cybersecurity'],
    repo: '',
  },
  {
    name: 'ConnectHub',
    kind: 'Full stack app',
    status: 'Personal project',
    description:
      'A full stack application built with a React frontend and a Spring Boot REST API backend.',
    tags: ['React.js', 'Spring Boot', 'REST API'],
    repo: '',
  },
  {
    name: 'Smart Training',
    kind: 'Management platform',
    status: 'Personal project',
    description:
      'A training management platform for organising courses, sessions and participants in one place.',
    tags: ['Web App', 'Database', 'Management System'],
    repo: '',
  },
]
