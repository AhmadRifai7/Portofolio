/* ============================================
   PORTFOLIO — data.js
   Semua konten portfolio lo ada di sini.
   Edit file ini aja kalau mau update info —
   nggak perlu nyentuh HTML sama sekali.
   ============================================ */

const PORTFOLIO = {

  /* ---- Personal Info ---- */
  name:     'Ahmad Rifai',
  initials: 'AR',
  tagline:  'Finance & Program Officer',
  bio:      'International development professional with 4+ years in grant-funded programs. Specializing in donor compliance, procurement, and financial management for forestry & climate finance projects.',
  email:    'rifai@example.com',   // ganti dengan email lo
  cvPath:   'assets/cv.pdf',

  /* ---- Social Links ---- */
  socials: {
    linkedin: 'https://linkedin.com/in/ahmadrif',   // ganti
    github:   'https://github.com/amdrxyz',          // ganti
  },

  /* ---- Hero Headline (2 kata untuk styling) ---- */
  heroLine1: 'Finance &',
  heroLine2: 'Program Officer',
  heroSub:   'Turning complex grant operations into seamless execution — from procurement to donor reporting.',

  /* ---- Projects ---- */
  projects: [
    {
      tag:   'Budget Management',
      title: 'FOLU NC-1 Financial System',
      desc:  'Built a structured budget tracking system for Norway-funded forestry program under Kemenhut/BPDLH, covering multi-donor compliance and VAT exemption workflows.',
      image: 'assets/images/project-1.jpg',   // ganti path gambar lo
      link:  '#',
    },
    {
      tag:   'Procurement',
      title: 'POKJA/LPSE Procurement Flow',
      desc:  'Designed and executed end-to-end procurement operations for PMU FOLU, ensuring compliance with GoI and Norway donor requirements across multiple contract cycles.',
      image: 'assets/images/project-2.jpg',
      link:  '#',
    },
    {
      tag:   'Dashboard',
      title: 'AI Office Assistant',
      desc:  'Built an AI-powered work dashboard (amdrxyz-work.netlify.app) using vanilla JS, integrated with Claude API for document drafting and admin automation.',
      image: 'assets/images/project-3.jpg',
      link:  'https://amdrxyz-work.netlify.app',
    },
  ],

  /* ---- Skills ---- */
  skills: [
    { icon: 'account_balance',    label: 'Budget Mgmt'   },
    { icon: 'inventory_2',        label: 'Procurement'   },
    { icon: 'gavel',              label: 'Donor Compliance'},
    { icon: 'table_chart',        label: 'Excel / VBA'   },
    { icon: 'receipt_long',       label: 'SAP / FMIS'    },
    { icon: 'diversity_3',        label: 'GEDSI'         },
    { icon: 'policy',             label: 'Safeguards'    },
    { icon: 'language',           label: 'Web Dev'       },
    { icon: 'psychology',         label: 'AI Tools'      },
    { icon: 'bar_chart',          label: 'Reporting'     },
    { icon: 'manage_accounts',    label: 'Grant Mgmt'    },
    { icon: 'forest',             label: 'FOLU / NDC'    },
  ],

  /* ---- Contact Section ---- */
  contactHeadline: "Let's Work Together",
  contactSub:      'Open to international program roles, UN/INGO opportunities, and finance advisory work. Drop a message.',

};
