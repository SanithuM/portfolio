export const profile = {
  first: 'Sanithu',
  last: 'Malhiru',
  role: 'Full-stack developer',
  location: 'Colombo, SL',
  timezone: 'Asia/Colombo',
  email: 'easanithumalhiru@gmail.com',
  graduation: 'B.Sc. Computer Science in Web & Mobile App Development, 2026',
  intro:
    'Fresh graduate building fast, considered products from the database to the last pixel.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/sanithum' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/sanithumalhiru' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/easanithumalhiru' },
    { label: 'Résumé', href: './resume.pdf' },
  ],
}

export const about =
  'I write software the way a carpenter builds furniture — measured twice, joined cleanly, and meant to be used every day. I care about typed APIs, quick feedback loops, and interfaces that feel obvious. Right now I am looking for a team where I can ship real things and learn from people better than me.'

export const stats = [
  { value: '4', label: 'Years of CS at university' },
  { value: '10', label: 'Project completed' },
  { value: '10+', label: 'Tech certifications earned' },
]

export const projects = [
  {
    title: 'UniVerse',
    kind: 'SaaS · Final-year thesis',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    year: '2026',
    blurb: 'Full-stack digital workspace with a WSJF priority engine, TipTap rich-text editor, and real-time collaboration.',
    image: '/images/universe.png',
    href: 'https://universe-nvhg.onrender.com/',
  },
  {
    title: 'Binged',
    kind: 'Mobile · University Project',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Hive'],
    year: '2026',
    blurb: 'Offline-first movie & TV tracker built with Flutter, Riverpod, TMDB API integration, and custom yearly recaps.',
    image: './images/binged.png',
    href: 'https://github.com/SanithuM/Movie_watchlist_app',
  },
  {
    title: 'Laced',
    kind: 'E-Commerce · University Project',
    stack: ['React', 'FastAPI', 'Python', 'Stripe', 'Tailwind CSS'],
    year: '2026',
    blurb: 'Full-stack sneaker platform featuring secure Stripe payments, cart management, and a Python FastAPI backend.',
    image: './images/laced.jpg',
    href: 'https://github.com/ashen-v2/shoestore-group',
  },
  {
    title: 'PixelBros',
    kind: 'Agency · Client Work',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    blurb: 'High-performance static landing page built with Next.js and Tailwind CSS for custom software development showcase.',
    image: './images/pixelbros.png',
    href: 'https://pixelbros.online/',
  },
]

export const toolbox = [
  {
    title: 'Interface',
    note: 'Where people meet the product.',
    items: ['TypeScript', 'React / Next.js', 'Tailwind CSS', 'Motion'],
  },
  {
    title: 'Server',
    note: 'Boring, reliable, well-typed.',
    items: ['Node.js', 'REST & tRPC', 'Auth & sessions', 'Queues'],
  },
  {
    title: 'Data',
    note: 'Schemas first, queries second.',
    items: ['PostgreSQL', 'MongoDB', 'Firebase', 'SQLite'],
  },
  {
    title: 'Shipping',
    note: 'Getting it to real users.',
    items: ['Docker', 'GitHub Actions', 'Vercel / Fly.io', 'Testing (Vitest)'],
  },
]

export const journey = [
  {
    period: '2026',
    title: 'B.Sc. (Hons) Computer Science in Web & Mobile App Development',
    place: 'Kingston University London',
    note: 'Graduated with First Class Honours and awarded the Most Outstanding Performance Award. Focused on modern web and cross-platform mobile application development.',
  },
  {
    period: '2025',
    title: 'Pearson BTEC Level 5 Higher National Diploma in Computing',
    place: 'Person BTEC',
    note: 'Achieved Merit. Mastered full-stack web development, UX/UI design, database systems, IoT, and systems architecture, completing a comprehensive computing research project.',
  },
  {
    period: '2024',
    title: 'Pearson Assured Diploma in Information Technology',
    place: 'Pearson Assured',
    note: 'Achieved Distinction. Built foundational IT, software engineering, Python, and SQL skills, culminating in a desktop application built with C# and SQL.',
  },
  {
    period: '2022',
    title: 'Foundation in Information Technology',
    place: 'ESOFT Metro Campus',
    note: 'First technical qualification introducing core IT concepts, computer fundamentals, and introductory practical projects.',
  },
]
