import padiposDashboard from "../assets/screenshots/padipos-dashboard.webp";
import padiposCatalog from "../assets/screenshots/padipos-catalog.webp";
import padiposReport from "../assets/screenshots/padipos-report.webp";
import tempoTimers from "../assets/screenshots/tempo-timers.webp";
import tempoTemplates from "../assets/screenshots/tempo-templates.webp";
import tempoFocus from "../assets/screenshots/tempo-focus.webp";
import warmindoPos from "../assets/screenshots/warmindo-pos.webp";
import warmindoStock from "../assets/screenshots/warmindo-stock.webp";
import warmindoReport from "../assets/screenshots/warmindo-report.webp";
import logoPadipos from "../assets/logos/padipos.webp";
import logoTempo from "../assets/logos/tempo.webp";
import logoWarmindo from "../assets/logos/warmindo.webp";
import certSinauKoding from "../assets/certs/sinau-koding-best-graduate.webp";
import certDataScience from "../assets/certs/data-science.webp";
import certGenerativeAi from "../assets/certs/generative-ai.webp";
import certMicrosoftElevate from "../assets/certs/microsoft-elevate-skill-sprint.webp";
import badgeAzure from "../assets/badges/azure-fundamentals.webp";
import badgePowerPlatform from "../assets/badges/power-platform-fundamentals.webp";
import badgeSecurityIdentity from "../assets/badges/security-compliance-identity-fundamentals.webp";

export const NAV_ITEMS = [
  { id: "work" },
  { id: "about" },
  { id: "stack" },
  { id: "certificates" },
  { id: "contact" },
];

export const PROFILE = {
  name: "ZAYNURROYHAN",
  fullName: "Muhammad Zaynurroyhan",
  email: "royhanm35@gmail.com",
  location: "Sukabumi, West Java",
  socials: [
    { label: "GitHub", url: "https://github.com/royhanmh" },
    { label: "LinkedIn", url: "https://linkedin.com/in/royhanmh" },
    { label: "Instagram", url: "https://instagram.com/royhan_zay" },
  ],
};

export const PROJECTS = [
  {
    id: "01",
    title: "PadiPOS",
    logo: { src: logoPadipos, alt: "PadiPOS logo" },
    type: {
      en: "Fullstack POS · RBAC & Object Storage",
      id: "POS Fullstack · RBAC & Object Storage",
    },
    role: {
      en: "Fullstack Developer · Solo",
      id: "Pengembang Fullstack · Solo",
    },
    description: {
      en: "Role-based point of sale separating admin catalog and reporting from cashier checkout. Uses Express 5, PostgreSQL, HttpOnly JWT cookies, and Cloudinary image storage.",
      id: "Point of sale berbasis peran yang memisahkan katalog dan laporan admin dari transaksi kasir. Dibangun dengan Express 5, PostgreSQL, cookie JWT HttpOnly, dan penyimpanan gambar Cloudinary.",
    },
    tags: ["React", "Express.js", "PostgreSQL", "JWT / RBAC", "Cloudinary"],
    liveUrl: "https://padipos.vercel.app/",
    githubUrl: "https://github.com/royhanmh/padipos",
    accent: "pos",
    caseStudy: {
      problem: {
        en: "Small retail counters need one web POS where admins manage inventory and reports while cashiers process orders, without exposing admin routes or storing auth tokens in readable browser storage.",
        id: "Operasional toko kecil memerlukan satu aplikasi POS web yang memisahkan pengelolaan inventaris admin dari transaksi kasir, tanpa membuka rute admin atau menyimpan token autentikasi di storage browser yang mudah dibaca.",
      },
      architecture: {
        en: "React 19 frontend paired with an Express 5 REST API, Sequelize migrations and seed scripts on PostgreSQL, Joi validation, bcryptjs hashing, HttpOnly cookie JWT sessions, Cloudinary product image uploads, and PDF/XLSX report exports.",
        id: "Frontend React 19 terhubung ke REST API Express 5, migrasi dan seed Sequelize di PostgreSQL, validasi Joi, hashing bcryptjs, sesi JWT di cookie HttpOnly, unggah gambar produk via Cloudinary, serta ekspor laporan PDF/XLSX.",
      },
      challenge: {
        en: "Auditing and enforcing RBAC across separate /dashboard/* (admin) and /kasir/* (cashier) routes and API middlewares, restoring sessions across refreshes, creating inactive admin accounts without overwriting the active cookie, and wiring Cloudinary object storage.",
        id: "Meninjau dan menerapkan RBAC di rute terpisah /dashboard/* (admin) dan /kasir/* (kasir) beserta middleware API, menjaga sesi saat refresh, membuat akun admin baru tanpa menimpa cookie aktif, serta mengintegrasikan object storage Cloudinary.",
      },
    },
    demoAccess: {
      note: {
        en: "Demo seed accounts from repository README:",
        id: "Akun demo seed dari README repositori:",
      },
      accounts: [
        {
          role: {
            en: "Admin (/dashboard/login)",
            id: "Admin (/dashboard/login)",
          },
          identifier: "admin@possederhana.com",
          secret: "admin123",
        },
        {
          role: {
            en: "Cashier (/login)",
            id: "Kasir (/login)",
          },
          identifier: "kasir@possederhana.com",
          secret: "kasir123",
        },
      ],
    },
    screenshots: [
      {
        src: padiposDashboard,
        alt: {
          en: "PadiPOS admin dashboard with sales summary",
          id: "Dasbor admin PadiPOS dengan ringkasan penjualan",
        },
      },
      {
        src: padiposCatalog,
        alt: {
          en: "PadiPOS product catalog management",
          id: "Manajemen katalog produk PadiPOS",
        },
      },
      {
        src: padiposReport,
        alt: {
          en: "PadiPOS sales report with filters",
          id: "Laporan penjualan PadiPOS dengan filter",
        },
      },
    ],
  },
  {
    id: "02",
    title: "Tempo",
    logo: { src: logoTempo, alt: "Tempo logo" },
    type: {
      en: "PWA · Persistent Timer Workspace",
      id: "PWA · Ruang Kerja Timer Persisten",
    },
    role: {
      en: "Frontend Developer · Solo",
      id: "Pengembang Frontend · Solo",
    },
    description: {
      en: "Personal timer workspace for deep work, study, workout rest, and custom routines. Persists target timestamps so timers stay accurate across page refreshes, tab backgrounding, and restarts.",
      id: "Ruang kerja timer pribadi untuk deep work, belajar, istirahat olahraga, dan rutinitas kustom. Menyimpan target timestamp agar timer tetap akurat meski halaman di-refresh, di-background, atau dimulai ulang.",
    },
    tags: ["React", "Zustand", "Tailwind CSS", "PWA"],
    liveUrl: "https://tempototime.netlify.app/",
    githubUrl: "https://github.com/royhanmh/tempo",
    accent: "timer",
    caseStudy: {
      problem: {
        en: "Browser-based timers often drift or reset when a tab sleeps in the background, reloads, or closes mid-session.",
        id: "Timer berbasis browser sering meleset atau ter-reset saat tab tidur di latar belakang, dimuat ulang, atau ditutup di tengah sesi.",
      },
      architecture: {
        en: "React 18 + Zustand store persisted in localStorage, packaged with vite-plugin-pwa, using the Page Visibility API to resync active timers and the Notifications API for completion alerts.",
        id: "React 18 + store Zustand yang disimpan di localStorage, dikemas dengan vite-plugin-pwa, memanfaatkan Page Visibility API untuk sinkronisasi ulang timer aktif dan Notifications API untuk pengingat selesai.",
      },
      challenge: {
        en: "Deriving remaining duration from stored end timestamps rather than trusting setInterval ticks alone, keeping countdown accuracy intact across browser throttling and restarts.",
        id: "Menghitung sisa waktu dari timestamp akhir yang tersimpan alih-alih hanya mengandalkan interval tick, sehingga akurasi hitungan mundur terjaga saat browser melakukan throttling atau restart.",
      },
    },
    demoAccess: null,
    screenshots: [
      {
        src: tempoTimers,
        alt: {
          en: "Tempo active timer for deep work",
          id: "Timer aktif Tempo untuk deep work",
        },
      },
      {
        src: tempoTemplates,
        alt: {
          en: "Tempo preset timer templates",
          id: "Templat timer preset Tempo",
        },
      },
      {
        src: tempoFocus,
        alt: {
          en: "Tempo distraction-free focus mode",
          id: "Mode fokus Tempo tanpa gangguan",
        },
      },
    ],
  },
  {
    id: "03",
    title: "Warmindo Ops",
    logo: { src: logoWarmindo, alt: "Warmindo Ops logo" },
    type: {
      en: "Frontend POS Prototype (TypeScript)",
      id: "Prototipe POS Frontend (TypeScript)",
    },
    role: {
      en: "Frontend Developer · Practice Build",
      id: "Pengembang Frontend · Proyek Latihan",
    },
    description: {
      en: "Frontend-only POS and operations prototype for a noodle shop workflow: ordering with toppings, low-stock alerts, receipt history, and daily summaries persisted in localStorage.",
      id: "Prototipe POS dan operasional frontend untuk alur kedai mi: pemesanan dengan topping, peringatan stok menipis, riwayat struk, dan ringkasan harian yang disimpan di localStorage.",
    },
    tags: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Framer Motion"],
    liveUrl: "https://warmindo-six.vercel.app",
    githubUrl: "https://github.com/royhanmh/warmindo",
    accent: "warmindo",
    caseStudy: {
      problem: {
        en: "Practicing fast food-counter workflows (menu customization, cart state, restock actions, and pending/completed bills) with strict TypeScript data models before building a backend service.",
        id: "Melatih alur operasional kasir kuliner cepat (kustomisasi menu, keranjang, restock, dan tagihan pending/selesai) dengan model data TypeScript yang ketat sebelum membangun layanan backend.",
      },
      architecture: {
        en: "React 19 + TypeScript 5.9, Tailwind CSS, Radix UI primitives, and Framer Motion, with client-side admin/cashier role views and browser localStorage persistence (no backend; backend auth and PostgreSQL were later built in PadiPOS).",
        id: "React 19 + TypeScript 5.9, Tailwind CSS, primitif Radix UI, dan Framer Motion, dengan tampilan peran admin/kasir di sisi klien dan persistensi localStorage (tanpa backend; autentikasi backend dan PostgreSQL kemudian dibangun di PadiPOS).",
      },
      challenge: {
        en: "Keeping cart totals, inventory restocks, and transaction receipts consistent across typed client contexts while scoping the app clearly as a frontend UX prototype.",
        id: "Menjaga konsistensi total keranjang, restock inventaris, dan struk transaksi lintas context bertipe di sisi klien sambil membatasi ruang lingkup secara jujur sebagai prototipe UX frontend.",
      },
    },
    demoAccess: {
      note: {
        en: "Mock local PIN login (enter any username):",
        id: "Login PIN lokal demo (isi username bebas):",
      },
      accounts: [
        {
          role: { en: "Admin", id: "Admin" },
          identifier: "PIN",
          secret: "9999",
        },
        {
          role: { en: "Cashier", id: "Kasir" },
          identifier: "PIN",
          secret: "1234",
        },
      ],
    },
    screenshots: [
      {
        src: warmindoPos,
        alt: {
          en: "Warmindo Ops ordering screen with menu grid",
          id: "Layar pemesanan Warmindo Ops dengan grid menu",
        },
      },
      {
        src: warmindoStock,
        alt: {
          en: "Warmindo Ops inventory management table",
          id: "Tabel manajemen inventaris Warmindo Ops",
        },
      },
      {
        src: warmindoReport,
        alt: {
          en: "Warmindo Ops sales report page",
          id: "Halaman laporan penjualan Warmindo Ops",
        },
      },
    ],
  },
];

// Certificates. All `image` files are real scanned documents in src/assets/certs.
// `title` is the official credential name as issued, so it is not localized
// (BadgeRow titles work the same way). `issued` is the date printed on the
// credential; an empty value hides the date rather than guessing (R-38).
export const CERTIFICATES = [
  {
    id: "01",
    title: "Best Graduate, Fullstack Web Development Bootcamp",
    issuer: "Sinau Koding",
    issued: "2026-05-05",
    credentialId: "06/BC/OL/20260505/09",
    verifyUrl: "",
    image: certSinauKoding,
  },
  {
    id: "02",
    title: "Microsoft Elevate Training Center Skill Sprint",
    issuer: "Dicoding Indonesia",
    issued: "2026-09-30",
    credentialId: "PRE1AOZUC2",
    verifyUrl: "https://www.dicoding.com/elevate/certificates/PRE1AOZUC2",
    image: certMicrosoftElevate,
  },
  {
    id: "03",
    title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
    issuer: "Dicoding Indonesia",
    issued: "2026-09-12",
    credentialId: "ERZR7G9ONZYV",
    verifyUrl: "https://www.dicoding.com/certificates/ERZR7G9ONZYV",
    image: certDataScience,
  },
  {
    id: "04",
    title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
    issuer: "Dicoding Indonesia",
    issued: "2026-09-17",
    credentialId: "N9ZO054KYXG5",
    verifyUrl: "https://www.dicoding.com/certificates/N9ZO054KYXG5",
    image: certGenerativeAi,
  },
];

// Real records from the public Credly profile
// (https://www.credly.com/users/muhammad-zaynurroyhan/badges).
// Badge titles are official credential names, so they are not localized.
export const CREDLY_PROFILE =
  "https://www.credly.com/users/muhammad-zaynurroyhan/badges";

export const BADGES = [
  {
    id: "01",
    title:
      "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    issuer: "Microsoft",
    issued: "2021-12-17",
    url: "https://www.credly.com/badges/ed5e11f8-a168-48b0-ae92-91d2fa644b20/public_url",
    image: badgeSecurityIdentity,
  },
  {
    id: "02",
    title: "Microsoft Certified: Power Platform Fundamentals",
    issuer: "Microsoft",
    issued: "2021-11-16",
    url: "https://www.credly.com/badges/5fb02718-8051-44eb-a307-6584ef962e26/public_url",
    image: badgePowerPlatform,
  },
  {
    id: "03",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    issued: "2021-10-09",
    url: "https://www.credly.com/badges/20ee157b-67a4-4f7f-87e8-e5728311a803/public_url",
    image: badgeAzure,
  },
];

export const STATS = [
  { key: "years", icon: "terminal", value: "3+" },
  { key: "projects", icon: "package", value: "3" },
  { key: "bootcamp", icon: "graduation", value: "2026" },
  { key: "location", icon: "mapPin", value: "ID" },
];

export const TECH_GROUPS = [
  {
    key: "frontend",
    items: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    key: "backend",
    items: ["Node.js", "Express.js", "PostgreSQL", "MySQL"],
  },
  {
    key: "tools",
    items: ["JWT / RBAC", "REST APIs", "Cloudinary", "Git"],
  },
];
