export interface SkillItem {
  name: string;
  category: string;
  iconType: 'devicon' | 'svg';
  iconClass?: string;
  svgPath?: string;
  svgViewBox?: string;
  svgColor?: string;
}

export interface CaseStudy {
  id: string;
  categoryId: string;
  categoryEn: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  problemId: string;
  problemEn: string;
  solutionId: string;
  solutionEn: string;
  impactId: string[];
  impactEn: string[];
  stack: string[];
  liveUrl: string;
  secondaryUrl?: string;
  secondaryLabelId?: string;
  secondaryLabelEn?: string;
  buttonLabelId: string;
  buttonLabelEn: string;
  // Optional: for nylekitho dual-app buttons
  posUrl?: string;
  posLabelId?: string;
  posLabelEn?: string;
  posCredentials?: { role: string; username: string; password: string }[];
  previewType: 'nylekitho' | 'situsindo' | 'tjakra' | 'courtfinderr';
}

export interface Testimonial {
  quoteId: string;
  quoteEn: string;
  author: string;
  roleId: string;
  roleEn: string;
  project: string;
}

export const skillsList: SkillItem[] = [
  { name: 'HTML5', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-html5-plain colored' },
  { name: 'CSS3', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-css3-plain colored' },
  { name: 'Tailwind CSS', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-tailwindcss-original colored' },
  { name: 'Bootstrap 5', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-bootstrap-plain colored' },
  { name: 'JavaScript', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-javascript-plain colored' },
  { name: 'TypeScript', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-typescript-plain colored' },
  { name: 'React', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-react-original colored' },
  { name: 'Next.js', category: 'Fullstack', iconType: 'devicon', iconClass: 'devicon-nextjs-plain dark:text-white' },
  { name: 'Astro', category: 'Frontend', iconType: 'devicon', iconClass: 'devicon-astro-plain colored' },
  { name: 'PHP', category: 'Backend', iconType: 'devicon', iconClass: 'devicon-php-plain colored' },
  { name: 'Laravel', category: 'Backend', iconType: 'devicon', iconClass: 'devicon-laravel-original colored' },
  { name: 'C#', category: 'Backend', iconType: 'devicon', iconClass: 'devicon-csharp-plain colored' },
  { name: 'MySQL', category: 'Database', iconType: 'devicon', iconClass: 'devicon-mysql-original colored' },
  {
    name: 'phpMyAdmin',
    category: 'Database Admin',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#6C78AF',
    svgPath: 'M3 4h18v16H3V4zm2 2v12h14V6H5zm2 3h4v2H7V9zm6 0h4v2h-4V9zm-6 4h4v2H7v-2zm6 0h4v2h-4v-2z',
  },
  { name: 'SQL Server', category: 'Database', iconType: 'devicon', iconClass: 'devicon-microsoftsqlserver-plain colored' },
  { name: 'Firebase', category: 'Cloud & DB', iconType: 'devicon', iconClass: 'devicon-firebase-plain colored' },
  { name: 'Figma', category: 'UI/UX Design', iconType: 'devicon', iconClass: 'devicon-figma-plain colored' },
  { name: 'Git', category: 'Version Control', iconType: 'devicon', iconClass: 'devicon-git-plain colored' },
  { name: 'GitHub', category: 'Repository', iconType: 'devicon', iconClass: 'devicon-github-original dark:text-white' },
  { name: 'Vercel', category: 'Deployment', iconType: 'devicon', iconClass: 'devicon-vercel-original dark:text-white' },
  { name: 'Netlify', category: 'Deployment', iconType: 'devicon', iconClass: 'devicon-netlify-plain colored' },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'nylekitho',
    categoryId: 'Fullstack Web & Sistem POS Real-Time',
    categoryEn: 'Fullstack Web & Real-Time POS System',
    titleId: 'E-Menu & Sistem POS Restoran Nasi Goreng Nylekitho',
    titleEn: 'E-Menu & POS System — Nasi Goreng Nylekitho Restaurant',
    summaryId:
      'Transformasi digital pemesanan meja berbasis QR Code yang terhubung langsung dengan dashboard kasir (POS) dapur secara real-time menggunakan Firebase Realtime Database.',
    summaryEn:
      'Digital transformation of QR Code table ordering seamlessly synchronized with the kitchen Point of Sale (POS) dashboard in real time using Firebase Realtime Database.',
    problemId:
      'Pencatatan pesanan manual menyebabkan antrean kasir menumpuk saat jam ramai serta sering terjadi kesalahan pencatatan level pedas dan topping tambahan.',
    problemEn:
      'Manual order taking caused cashier bottlenecks during peak hours and frequent errors in recording spice levels and extra toppings.',
    solutionId:
      'Membangun ekosistem dual-app: aplikasi pelanggan (nylekitho.netlify.app) untuk pemesanan mandiri via QR meja dan aplikasi kasir (nylekithopos.netlify.app) untuk manajemen status pesanan, meja, dan laporan penjualan.',
    solutionEn:
      'Engineered a dual-app ecosystem: a customer self-ordering web app (nylekitho.netlify.app) via table QR codes and a cashier dashboard (nylekithopos.netlify.app) for order status, table tracking, and sales reporting.',
    impactId: [
      'Memangkas waktu tunggu pencatatan pesanan hingga 60% saat jam operasional padat.',
      'Sinkronisasi data pesanan instan tanpa perlu refresh halaman menggunakan Firebase Realtime Database.',
      'Mengurangi kesalahan input kustomisasi menu dan level pedas hingga mendekati nol.',
    ],
    impactEn: [
      'Reduced order-taking wait times by up to 60% during peak operational hours.',
      'Instant order data synchronization without page reloads via Firebase Realtime Database.',
      'Eliminated manual errors in spice level and topping customizations.',
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript (ES6)', 'Firebase Realtime DB', 'Netlify'],
    liveUrl: 'https://nylekitho.netlify.app',
    secondaryUrl: 'https://nylekithopos.netlify.app',
    secondaryLabelId: 'Buka Dashboard POS',
    secondaryLabelEn: 'Open POS Dashboard',
    posUrl: 'https://nylekithopos.netlify.app',
    posLabelId: 'Sistem Manajemen / POS',
    posLabelEn: 'Management System / POS',
    posCredentials: [
      { role: 'Admin', username: 'admin', password: 'admin321' },
      { role: 'Kasir', username: 'kasir', password: '123456' },
    ],
    buttonLabelId: 'E-Menu Pelanggan',
    buttonLabelEn: 'Customer E-Menu',
    previewType: 'nylekitho',
  },
  {
    id: 'situsindo',
    categoryId: 'UI/UX Design & Digital Branding (MBKM 2025)',
    categoryEn: 'UI/UX Design & Digital Branding (MBKM 2025)',
    titleId: 'Redesign UI Website & Identitas Digital CV. Situsindo Prima',
    titleEn: 'Website UI Redesign & Digital Identity — CV. Situsindo Prima',
    summaryId:
      'Perancangan ulang antarmuka website profil perusahaan menggunakan pendekatan User-Centered Design (UCD), lengkap dengan prototipe interaktif Figma, manual book sistem, dan strategi konten.',
    summaryEn:
      'Comprehensive corporate website UI redesign applying User-Centered Design (UCD) principles, complete with an interactive Figma prototype, system manual book, and digital branding strategy.',
    problemId:
      'Tampilan website lama kurang responsif pada perangkat seluler dan struktur informasi layanan perusahaan sulit dipahami calon klien korporat.',
    problemEn:
      'The legacy website lacked mobile responsiveness and presented corporate service information in a cluttered layout that hindered client conversions.',
    solutionId:
      'Melakukan riset kebutuhan pengguna, menyusun wireframe hingga high-fidelity interactive prototype di Figma dengan hirarki visual modern, serta menyusun dokumentasi panduan penggunaan sistem.',
    solutionEn:
      'Conducted user needs research, crafted wireframes to high-fidelity interactive prototypes in Figma with clear visual hierarchy, and authored comprehensive user manual documentation.',
    impactId: [
      'Meningkatkan kejelasan alur navigasi layanan perusahaan berdasarkan evaluasi Usability Testing.',
      'Menghasilkan sistem desain terstandar yang siap diimplementasikan ke tahap produksi frontend.',
      'Memperkuat citra profesional perusahaan di ranah digital.',
    ],
    impactEn: [
      'Improved service navigation clarity validated through Usability Testing sessions.',
      'Delivered a standardized design system ready for production frontend implementation.',
      'Elevated corporate digital presence and brand credibility.',
    ],
    stack: ['Figma', 'User-Centered Design (UCD)', 'UI Prototyping', 'Usability Testing'],
    liveUrl: 'https://www.figma.com/design/vp6h9VUAPTdwuRAov1qpVD/Untitled?node-id=0-1&t=ukqDJpWkImhDOFZm-1',
    buttonLabelId: 'Periksa Situs/UI',
    buttonLabelEn: 'Inspect Site/UI',
    previewType: 'situsindo',
  },
  {
    id: 'tjakra',
    categoryId: 'Fullstack Web Application',
    categoryEn: 'Fullstack Web Application',
    titleId: 'Sistem Booking & Manajemen Kost — The Tjakra Mulawarman',
    titleEn: 'Boarding House Booking & Management System — The Tjakra Mulawarman',
    summaryId:
      'Platform reservasi kamar dan pengelolaan operasional properti hunian di Semarang dengan arsitektur modern berbasis Next.js, TypeScript, Laravel, dan Firebase.',
    summaryEn:
      'Room reservation and property operations management platform in Semarang built with Next.js, TypeScript, Laravel, and Firebase.',
    problemId:
      'Pengelolaan ketersediaan kamar, data penghuni, dan konfirmasi pemesanan masih tersebar di berbagai catatan terpisah.',
    problemEn:
      'Room availability tracking, tenant records, and booking confirmations were scattered across disconnected spreadsheets and chats.',
    solutionId:
      'Membangun portal terpadu untuk calon penghuni mengecek ketersediaan unit secara langsung dan melakukan booking, terintegrasi dengan panel manajemen pengelola.',
    solutionEn:
      'Developed a unified portal allowing prospective tenants to check real-time unit availability and submit bookings, integrated with a management dashboard.',
    impactId: [
      'Sentralisasi data ketersediaan kamar dan riwayat transaksi penghuni.',
      'Performa akses cepat dan SEO-friendly dengan arsitektur Next.js.',
    ],
    impactEn: [
      'Centralized unit availability data and tenant transaction history.',
      'Fast rendering and SEO-ready architecture powered by Next.js.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Firebase'],
    liveUrl: 'https://github.com/rzq321/portal-kost',
    buttonLabelId: 'Periksa Repositori',
    buttonLabelEn: 'Inspect Repository',
    previewType: 'tjakra',
  },
  {
    id: 'courtfinderr',
    categoryId: 'Enterprise Web & Distributed Systems',
    categoryEn: 'Enterprise Web & Distributed Systems',
    titleId: 'CourtFinderr — Sistem Reservasi Lapangan Olahraga',
    titleEn: 'CourtFinderr — Sports Court Reservation System',
    summaryId:
      'Aplikasi web pemesanan jadwal lapangan olahraga berbasis arsitektur terdistribusi menggunakan C# ASP.NET MVC, Entity Framework, dan SQL Server.',
    summaryEn:
      'Distributed sports court scheduling and booking web application engineered with C# ASP.NET MVC, Entity Framework, and SQL Server.',
    problemId:
      'Bentrok jadwal penyewaan lapangan akibat pemesanan manual dan keterlambatan pembaruan status slot waktu.',
    problemEn:
      'Double-booked court schedules resulting from manual reservations and delayed slot status updates.',
    solutionId:
      'Merancang validasi slot berbasis transaksi database SQL Server dan arsitektur terdistribusi untuk menjamin konsistensi jadwal secara real-time.',
    solutionEn:
      'Implemented transactional slot locking in SQL Server and distributed service layers to guarantee real-time schedule consistency.',
    impactId: [
      'Mencegah terjadinya double-booking pada jam yang sama secara sistematis.',
      'Struktur database relasional terintegrasi dengan Entity Framework.',
    ],
    impactEn: [
      'Systematically prevented double-booking conflicts across identical time slots.',
      'Clean relational data modeling powered by Entity Framework.',
    ],
    stack: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL Server'],
    liveUrl: 'https://github.com/rzq321',
    buttonLabelId: 'Periksa Kode Sumber',
    buttonLabelEn: 'Inspect Source Code',
    previewType: 'courtfinderr',
  },
];

export const testimonials: Testimonial[] = [
  {
    quoteId:
      'Sistem E-Menu QR dan kasir POS yang dikembangkan Mas Rizqi sangat membantu operasional harian warung kami. Pelanggan tinggal scan dari meja, pesanan langsung masuk ke kasir lengkap dengan catatan pedas dan topping tanpa salah catat lagi.',
    quoteEn:
      'The QR E-Menu and POS cashier system developed by Rizqi greatly streamlined our daily restaurant operations. Customers simply scan from their table, and orders arrive straight at the cashier with exact spice and topping notes.',
    author: 'Pengelola Operasional',
    roleId: 'Restoran Nasi Goreng Nylekitho',
    roleEn: 'Nasi Goreng Nylekitho Restaurant',
    project: 'E-Menu & POS Web System',
  },
  {
    quoteId:
      'Hasil perancangan ulang antarmuka website di Figma serta penyusunan materi digital selama program magang sangat rapi, terstruktur, dan mudah dipahami. Sangat membantu meningkatkan tampilan profesional perusahaan kami.',
    quoteEn:
      'The website UI redesign in Figma and digital branding deliverables during the internship were well-structured, clean, and intuitive. It significantly elevated our company’s professional online presence.',
    author: 'Tim Manajemen & Pembimbing',
    roleId: 'CV. Situsindo Prima',
    roleEn: 'CV. Situsindo Prima',
    project: 'UI/UX Redesign & Digital Branding',
  },
];
