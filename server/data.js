const categories = [
  { id: 'web-development', name: 'Web Development', icon: '</>', blurb: 'Websites, web apps and APIs' },
  { id: 'graphic-design', name: 'Graphic Design', icon: '✎', blurb: 'Logos, branding and print' },
  { id: 'writing-translation', name: 'Writing & Translation', icon: '¶', blurb: 'Amharic, English and more' },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '↗', blurb: 'Social media, SEO and ads' },
  { id: 'video-animation', name: 'Video & Animation', icon: '▶', blurb: 'Editing, motion and explainers' },
  { id: 'mobile-apps', name: 'Mobile Apps', icon: '▢', blurb: 'Android and iOS development' },
];

const freelancers = [
  {
    slug: 'selam-tesfaye', photo: '/images/freelancers/selam-tesfaye.svg', name: 'Selam Tesfaye', title: 'Full-stack web developer', category: 'web-development',
    location: 'Addis Ababa', hourlyRate: 2800, rating: 4.9, reviews: 64, jobsCompleted: 87, responseTime: 'Within 1 hour',
    languages: ['Amharic', 'English'], skills: ['React', 'Node.js', 'MongoDB', 'Express'], color: '#0B6E4F',
    bio: 'I build fast, clear web apps for small businesses and startups. From a first landing page to a full booking system, I focus on code that is easy to maintain and pages that load quickly on any phone.',
    services: [
      { title: 'Business website', price: 38750, description: 'Up to 5 responsive pages with contact form and SEO basics.' },
      { title: 'Custom web app', price: 139500, description: 'Login, dashboard and database built with the MERN stack.' },
      { title: 'Bug fixes and updates', price: 6200, description: 'Fix an issue or add a feature to your existing site.' },
    ],
  },
  {
    slug: 'dawit-alemu', photo: '/images/freelancers/dawit-alemu.svg', name: 'Dawit Alemu', title: 'Brand and logo designer', category: 'graphic-design',
    location: 'Hawassa', hourlyRate: 2150, rating: 4.8, reviews: 112, jobsCompleted: 140, responseTime: 'Within 3 hours',
    languages: ['Amharic', 'English', 'Sidaama'], skills: ['Logo design', 'Illustrator', 'Packaging', 'Brand guides'], color: '#B5541C',
    bio: 'I help new brands look established. Every project starts with a short interview about your customers, then moves through sketches to a finished identity you can use on signs, packaging and social media.',
    services: [
      { title: 'Logo package', price: 18600, description: '3 concepts, 2 revisions, all file formats.' },
      { title: 'Full brand identity', price: 74400, description: 'Logo, colors, fonts and a one-page brand guide.' },
      { title: 'Social media kit', price: 13950, description: '10 post templates in your brand style.' },
    ],
  },
  {
    slug: 'hiwot-bekele', photo: '/images/freelancers/hiwot-bekele.svg', name: 'Hiwot Bekele', title: 'Amharic and English translator', category: 'writing-translation',
    location: 'Bahir Dar', hourlyRate: 1550, rating: 5.0, reviews: 41, jobsCompleted: 58, responseTime: 'Within 2 hours',
    languages: ['Amharic', 'English', 'Oromo'], skills: ['Translation', 'Proofreading', 'Copywriting', 'Subtitles'], color: '#6B3FA0',
    bio: 'Former newspaper editor with 8 years of experience. I translate documents, websites and subtitles between Amharic and English, keeping the tone natural for the reader.',
    services: [
      { title: 'Document translation', price: 3900, description: 'Per page, with a free proofreading pass.' },
      { title: 'Website copy', price: 23250, description: 'Home, about and service pages written in your voice.' },
      { title: 'Video subtitles', price: 9300, description: 'Timed subtitles for videos up to 10 minutes.' },
    ],
  },
  {
    slug: 'yonas-girma', photo: '/images/freelancers/yonas-girma.svg', name: 'Yonas Girma', title: 'Social media marketer', category: 'digital-marketing',
    location: 'Addis Ababa', hourlyRate: 1850, rating: 4.7, reviews: 76, jobsCompleted: 95, responseTime: 'Within 1 hour',
    languages: ['Amharic', 'English'], skills: ['Facebook Ads', 'Telegram', 'SEO', 'Content plans'], color: '#1D5FA8',
    bio: 'I grow local businesses online. I plan content, run paid campaigns and report results in plain language, so you always know what your budget is doing.',
    services: [
      { title: 'Monthly content plan', price: 17050, description: '30 days of post ideas with captions and a posting schedule.' },
      { title: 'Ad campaign setup', price: 24800, description: 'Facebook and Instagram ads with audience targeting.' },
      { title: 'SEO audit', price: 12400, description: 'A checklist of fixes to help your site rank on Google.' },
    ],
  },
  {
    slug: 'meron-haile', photo: '/images/freelancers/meron-haile.svg', name: 'Meron Haile', title: 'Video editor and motion designer', category: 'video-animation',
    location: 'Mekelle', hourlyRate: 2500, rating: 4.9, reviews: 53, jobsCompleted: 70, responseTime: 'Within 4 hours',
    languages: ['Tigrinya', 'Amharic', 'English'], skills: ['Premiere Pro', 'After Effects', 'Explainers', 'Reels'], color: '#A3243B',
    bio: 'I turn raw footage into short videos people finish watching. Promo clips, product explainers and social reels, delivered with clean sound and captions.',
    services: [
      { title: 'Social reel', price: 7000, description: 'One vertical video up to 60 seconds with captions.' },
      { title: 'Explainer video', price: 49600, description: '60 to 90 second animated explainer with voice-over.' },
      { title: 'YouTube edit', price: 10850, description: 'Full edit for a video up to 15 minutes.' },
    ],
  },
  {
    slug: 'abel-mulugeta', photo: '/images/freelancers/abel-mulugeta.svg', name: 'Abel Mulugeta', title: 'Android and Flutter developer', category: 'mobile-apps',
    location: 'Adama', hourlyRate: 3100, rating: 4.8, reviews: 38, jobsCompleted: 49, responseTime: 'Within 2 hours',
    languages: ['Amharic', 'English'], skills: ['Flutter', 'Kotlin', 'Firebase', 'REST APIs'], color: '#127C84',
    bio: 'I ship mobile apps that work on slow connections. Recent projects include a delivery tracker and a school attendance app used by 3,000 students.',
    services: [
      { title: 'MVP mobile app', price: 186000, description: 'Core features for Android, ready for the Play Store.' },
      { title: 'App redesign', price: 46500, description: 'Modernize screens and navigation of an existing app.' },
      { title: 'API integration', price: 23250, description: 'Connect your app to payments, maps or your backend.' },
    ],
  },
];

module.exports = { categories, freelancers };
