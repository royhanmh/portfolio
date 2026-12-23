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
    {
      label: "Credly",
      url: "https://www.credly.com/users/muhammad-zaynurroyhan/badges",
    },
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
      id: "Point of sale berbasis peran yang memisahkan katalog dan laporan admin dari transaksi kasir. Aplikasi ini memakai Express 5, PostgreSQL, cookie JWT HttpOnly, dan Cloudinary untuk gambar produk.",
    },
    tags: ["React", "Express.js", "PostgreSQL", "JWT / RBAC", "Cloudinary"],
    liveUrl: "https://padipos.vercel.app/",
    githubUrl: "https://github.com/royhanmh/padipos",
    accent: "pos",
    caseStudy: {
      problem: {
        en: "Separate admin catalog/reporting from cashier checkout in one POS without exposing admin routes or browser-readable tokens.",
        id: "Memisahkan katalog dan laporan admin dari kasir dalam satu POS tanpa membuka rute admin atau token yang mudah dibaca browser.",
      },
      architecture: {
        en: "React 19 + Express 5 REST API, PostgreSQL + Sequelize migrations/seeds, Joi validation, bcryptjs, HttpOnly JWT cookies, Cloudinary uploads, and PDF/XLSX export.",
        id: "React 19 + REST API Express 5, PostgreSQL + migrasi/seed Sequelize, validasi Joi, bcryptjs, cookie JWT HttpOnly, unggah Cloudinary, dan ekspor PDF/XLSX.",
      },
      challenge: {
        en: "Enforcing RBAC across /dashboard/* and /kasir/* routes and API middleware, restoring sessions on refresh, creating inactive admins without overwriting cookies, and wiring Cloudinary.",
        id: "Menerapkan RBAC di rute /dashboard/* dan /kasir/* beserta middleware API, menjaga sesi saat refresh, membuat admin baru tanpa menimpa cookie, dan integrasi Cloudinary.",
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
      en: "Personal timer workspace for deep work, study, workout rest, and custom routines. Saves end timestamps so timers stay accurate when you refresh, switch tabs, or reopen the browser.",
      id: "Ruang kerja timer pribadi untuk deep work, belajar, istirahat olahraga, atau rutinitas lain. Waktu akhir tiap timer disimpan sehingga hitungannya tetap tepat meski halaman dimuat ulang, tab ditinggal, atau browser ditutup lalu dibuka lagi.",
    },
    tags: ["React", "Zustand", "Tailwind CSS", "PWA"],
    liveUrl: "https://tempototime.netlify.app/",
    githubUrl: "https://github.com/royhanmh/tempo",
    accent: "timer",
    caseStudy: {
      problem: {
        en: "Browser timers drift or reset whenever a tab sleeps in the background, refreshes, or closes mid-session.",
        id: "Timer di browser sering meleset atau kembali ke awal saat tab tidak aktif, halaman dimuat ulang, atau browser ditutup.",
      },
      architecture: {
        en: "React 18 + Zustand persisted to localStorage, vite-plugin-pwa, Page Visibility API resync, and Notifications API alerts.",
        id: "React 18 + Zustand dengan persistensi localStorage, vite-plugin-pwa, sinkronisasi Page Visibility API, dan notifikasi selesai.",
      },
      challenge: {
        en: "Computing remaining time from stored end timestamps instead of relying on setInterval ticks so throttling and reloads never cause drift.",
        id: "Sisa waktu dihitung dari waktu selesai yang tersimpan, bukan hanya mengandalkan setInterval, supaya tetap tepat saat browser melambatkan tab atau halaman dimuat ulang.",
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
      en: "Frontend-only POS and operations prototype for a noodle shop workflow: ordering with toppings, low-stock alerts, receipt history, and daily summaries saved in localStorage.",
      id: "Prototipe POS dan operasional frontend untuk alur kedai mi: pemesanan dengan topping, peringatan stok menipis, riwayat struk, dan ringkasan harian yang disimpan di localStorage.",
    },
    tags: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Framer Motion"],
    liveUrl: "https://warmindo-six.vercel.app",
    githubUrl: "https://github.com/royhanmh/warmindo",
    accent: "warmindo",
    caseStudy: {
      problem: {
        en: "Practice fast counter workflows (menu toppings, cart, restock alerts, pending/completed receipts) in strict TypeScript before adding a backend.",
        id: "Latihan merancang alur kasir cepat (pilihan topping, keranjang, pengingat stok menipis, dan status tagihan) dengan tipe data TypeScript sebelum masuk ke tahap backend.",
      },
      architecture: {
        en: "React 19 + TypeScript 5.9, Tailwind CSS, Radix UI, Framer Motion, and browser localStorage persistence (no backend; backend + PostgreSQL built later in PadiPOS).",
        id: "React 19 + TypeScript 5.9, Tailwind CSS, Radix UI, Framer Motion, dan persistensi localStorage (tanpa backend; backend + PostgreSQL dibangun di PadiPOS).",
      },
      challenge: {
        en: "Keeping cart totals, inventory restocks, and receipts in sync across typed React contexts without a backend.",
        id: "Menjaga total keranjang, pembaruan stok, dan riwayat struk tetap sinkron di state React tanpa dukungan backend.",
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
  { key: "degree", icon: "award", value: "Cum Laude" },
  { key: "bootcamp", icon: "graduation", value: "2026" },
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
