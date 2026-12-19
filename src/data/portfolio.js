export const portfolio = {
  header: {
    resumeUrl:
      "https://drive.google.com/file/d/1QXxy-DhLk1WTOLlNM-MD8bw93UWXJVIO/view?usp=sharing",
    menuItems: [
      { id: "home", label: { id: "Beranda", en: "Home" } },
      { id: "about", label: { id: "Tentang", en: "About" } },
      { id: "experience", label: { id: "Pengalaman", en: "Experience" } },
      { id: "skills", label: { id: "Keahlian", en: "Skills" } },
      { id: "projects", label: { id: "Proyek", en: "Projects" } },
      { id: "contact", label: { id: "Kontak", en: "Contact" } },
    ],
  },
  home: {
    name: "Rafid Faiz Putra",
    location: "Bekasi, Indonesia",
    imageName: "MyFoto.png",
    githubUrl: "https://github.com/raiz317",
    typewriterWords: {
      id: ["Pengembang Web", "Pengembang Fullstack", "Pengembang Backend"],
      en: ["Web Developer", "Fullstack Developer", "Backend Developer"],
    },
    description: {
      id: "Mahasiswa Sistem Informasi yang berfokus pada pengembangan Fullstack dan Backend menggunakan Node.js (Express.js), Laravel, dan React (Vite).",
      en: "An Information Systems undergraduate specializing in Full-Stack and Backend Development using Node.js (Express.js), Laravel and React.js (Vite)",
    },
  },
  about: {
    bio: {
      id: "Mahasiswa Sistem Informasi yang berfokus pada pengembangan Fullstack dan Backend menggunakan Node.js (Express.js), Laravel, dan React.js (Vite). Berpengalaman membangun platform web penjualan properti menggunakan framework Laravel dan MySQL, serta sistem manajemen inventaris yang terintegrasi melalui RESTful API menggunakan React.js dan Express.js. Terampil mengoptimalkan alur kerja pengembangan dan menulis kode yang efisien dengan memanfaatkan tools berbasis AI seperti Google Gemini dan ChatGPT.",
      en: "An Information Systems undergraduate specializing in Full-Stack and Backend Development using Node.js (Express.js), Laravel and React.js (Vite). Experienced in building a property sales web platform using the Laravel framework and MySQL, as well as an inventory management system integrated via RESTful APIs using React.js and Express.js. Skilled in optimizing development workflows and writing efficient code by leveraging AI-powered tools (Google Gemini, ChatGPT).",
    },
    education: {
      school: "Universitas Singaperbangsa Karawang",
      major: { id: "Sistem Informasi", en: "Information Systems" },
      period: { id: "Sep 2023 - Sekarang", en: "Sep 2023 - Present" },
    },
    techStackFocus: [
      "Node.js",
      "Express.js",
      "React.js",
      "Laravel",
      "AI Tools",
    ],
  },
  experience: [
    {
      id: 1,
      role: { id: "Web Developer Intern", en: "Web Developer Intern" },
      company: "Diskominfosantik Kabupaten Bekasi",
      period: { id: "Nov 2025 - Des 2025", en: "Nov 2025 - Dec 2025" },
      responsibilities: [
        {
          id: "Merancang alur logika bisnis, skema database relasional (ERD), diagram interaksi (Use Case), dan prototipe antarmuka untuk platform web penjualan properti.",
          en: "Designing business logic flows, relational database schemas (ERD), interaction diagrams (Use Cases), and interface prototypes for a property sales web platform.",
        },
        {
          id: "Mempercepat efisiensi siklus pengembangan aplikasi dengan menerapkan metode pengembangan berbantuan AI (Vibe Coding) dalam framework Laravel untuk membangun fitur CRUD, autentikasi pengguna, dan dashboard admin.",
          en: "Accelerate application development cycle efficiency by implementing AI-driven development methods (Vibe Coding) within the Laravel framework to build CRUD features, user authentication, and admin dashboards.",
        },
        {
          id: "Melaksanakan pengujian sistem menggunakan metode black-box untuk memastikan seluruh fitur berfungsi dengan baik dan bebas dari bug.",
          en: "Execute system testing using the black-box testing method to ensure the successful functionality of all features and verify they are bug-free.",
        },
      ],
    },
  ],
  skills: [
    {
      id: "backend",
      label: { id: "Backend", en: "Backend" },
      items: [
        "Node.js (Express.js)",
        "PHP (Laravel)",
        "RESTful API",
        "Passport.js",
        "Bcrypt Auth",
      ],
    },
    {
      id: "databases",
      label: { id: "Database", en: "Databases" },
      items: ["PostgreSQL", "MySQL"],
    },
    {
      id: "frontend",
      label: { id: "Frontend", en: "Frontend" },
      items: [
        "JavaScript (ES6+)",
        "HTML5/CSS3",
        "Bootstrap",
        "React",
        "Laravel Blade",
      ],
    },
    {
      id: "tools",
      label: { id: "Tools", en: "Tools" },
      items: ["VS Code", "Git/GitHub", "CLI", "Postman", "Figma"],
    },
    {
      id: "interpersonal",
      label: { id: "Interpersonal", en: "Interpersonal" },
      items: [
        "Problem Solving",
        "AI Prompt Engineering",
        "Analytical Thinking",
        "Self-Management",
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: {
        id: "Sistem Manajemen Inventaris Terintegrasi & Relasi Supplier",
        en: "Integrated Inventory Management and Supplier Relationship System",
      },
      description: {
        id: "Aplikasi berbasis web untuk menyederhanakan pengelolaan inventaris dan memusatkan data relasi supplier. Dibangun dengan backend Node.js/Express menggunakan struktur router modular agar mudah dikembangkan, serta keamanan dan enkripsi melalui Passport.js dan pengelolaan sesi Bcrypt. Sistem ini juga menerapkan pemodelan skema relasional PostgreSQL untuk menjaga integritas data pada hubungan supplier dan barang.",
        en: "A web-based application designed to simplify inventory management and centralize supplier relationship data. Built with a Node.js/Express backend featuring a modular router structure for scalability, it ensures enterprise-grade security and encryption via Passport.js and Bcrypt session handling. Furthermore, it implements robust PostgreSQL relational schema modeling to maintain data integrity across complex supplier and item relationships.",
      },
      repositoryUrl: "https://github.com/raiz317/FE---Instockflow",
      demoUrl: "",
      imageName: "Instockflow.png",
      techStack: [
        "RESTful API",
        "React.js",
        "Node.js",
        "Express.js",
        "Bootstrap 5",
      ],
    },

    {
      id: 2,
      title: {
        id: "Website Penjualan Properti",
        en: "Property Sales Website",
      },
      description: {
        id: "Proyek mandiri yang dikembangkan selama program magang di Diskominfosantik Kabupaten Bekasi dengan bantuan AI untuk digitalisasi pemasaran properti. Dibangun menggunakan Laravel dengan arsitektur Model-View-Controller (MVC), session guard, Eloquent User provider, dan hashing password Bcrypt. MySQL melalui Eloquent ORM digunakan untuk mengelola data pengguna, properti, kontak, dan transaksi.",
        en: "An independent project developed during an internship at Diskominfosantik Bekasi Regency with AI assistance to digitalize property marketing. It is built using the Laravel Framework following a structured Model-View-Controller (MVC) architecture, utilizing secure session guards and Eloquent User providers with native Bcrypt password hashing, and backed by a robust MySQL relational schema via Eloquent ORM to manage users, properties, contacts, and transactions seamlessly.",
      },
      repositoryUrl: "https://github.com/raiz317/Web_Property.git",
      demoUrl: "",
      imageName: "homepage.png",
      techStack: ["RESTful API", "Laravel Blade", "MySQL", "Bootstrap 5"],
    },

    {
      id: 3,
      title: {
        id: "Sistem Katalog & Inventaris Perpustakaan Multi-Role",
        en: "Multi-Role Library Catalog & Inventory System",
      },
      description: {
        id: "Dikembangkan sebagai Final Project Sanbercode Laravel Web Development Bootcamp. Aplikasi ini mendigitalisasi koleksi perpustakaan dan mengelola hak akses multi-role menggunakan arsitektur MVC Laravel. Role-Based Access Control (RBAC) diterapkan melalui middleware khusus: Admin memiliki hak CRUD untuk genre dan buku, sedangkan User memiliki akses baca saja. Seluruh data didukung skema relasional MySQL menggunakan Eloquent ORM.",
        en: "Developed as the Final Project for the Sanbercode Laravel Web Development Bootcamp, this application digitalizes library collections and manages multi-role user access levels using Laravel's MVC architecture. It features strict Role-Based Access Control (RBAC) enforced via customized middleware—granting Admin accounts full CRUD privileges over genres and books while restricting standard Users to read-only capabilities—all backed by an optimized MySQL relational schema utilizing Eloquent ORM.",
      },
      repositoryUrl:
        "https://github.com/raiz317/IM-Sanbercode-Laravel-Web-Dev/tree/main/MyProject-RFP",
      demoUrl: "",
      imageName: "books.png",
      techStack: ["RESTful API", "Laravel Blade", "MySQL", "Bootstrap 5"],
    },

    {
      id: 4,
      title: {
        id: "Visualisasi Pengeluaran & Anggaran",
        en: "Expense & Budget Visualizer",
      },
      description: {
        id: "Dikembangkan sebagai Final Project RevoU Coding Camp melalui alur kerja 'Vibe Coding' bersama Kiro AI. Aplikasi responsif untuk mobile ini menggunakan arsitektur Client-Side Only dengan HTML5, CSS3, dan Vanilla JavaScript (ES6+). Local Storage API digunakan untuk menyimpan data lintas sesi, sedangkan Chart.js melalui CDN menampilkan grafik visualisasi interaktif dan responsif beserta persentase distribusi secara real-time.",
        en: "Developed as the Final Project for the RevoU Coding Camp through a high-velocity 'Vibe Coding' workflow with Kiro AI, this mobile-friendly application is built entirely on a lightweight Client-Side Only Architecture using pure HTML5, CSS3, and Vanilla JavaScript (ES6+). It utilizes the native Browser Local Storage API for secure cross-session state persistence and integrates Chart.js via CDN to render interactive, responsive visualization charts with real-time percentage distribution breakdowns.",
      },
      repositoryUrl:
        "https://github.com/raiz317/Rafid-Faiz-Putra--Mini-Project-RevoU",
      demoUrl:
        "https://raiz317.github.io/Rafid-Faiz-Putra--Mini-Project-RevoU/",
      imageName: "budget.png",
      techStack: ["Vanilla JavaScript (ES6+)", "Kiro", "Chart.js"],
    },

    {
      id: 5,
      title: {
        id: "NusantaraCare — Prototype Portal Pasien Berbasis AI",
        en: "NusantaraCare — AI-Based Patient Portal Prototype",
      },
      description: {
        id: "NusantaraCare merupakan proyek akhir bootcamp Sanbercode. Sistem ini adalah prototype portal pasien berbasis Artificial Intelligence (AI) yang dirancang untuk memudahkan pengguna mengakses informasi administratif dan layanan rumah sakit secara digital.",
        en: "NusantaraCare is the final project for the Sanbercode bootcamp. This system is an Artificial Intelligence (AI)-powered patient portal prototype designed to make it easier for users to access administrative information and hospital services digitally.",
      },
      repositoryUrl: "https://gitlab.com/raizzzptr/nusantaracare-project.git",
      demoUrl: "https://nusantaracare-project-frontend.vercel.app",
      imageName: "nusantaracare.png",
      techStack: ["React.js", "Express.js", "FastAPI", "Supabase"],
    },
  ],

  contact: {
    heading: {
      id: "Mari membangun sesuatu yang skalabel.",
      en: "Let's build something scalable.",
    },
    subheading: {
      id: "Terbuka untuk peluang pengembangan backend, kolaborasi open-source, maupun konsultasi teknis.",
      en: "Available for backend development opportunities, open-source collaborations, or technical consultations.",
    },
    email: "raizzzptr@gmail.com",
    githubUrl: "https://github.com/raiz317",
    linkedinUrl: "https://www.linkedin.com/in/rafid-faiz/",
    whatsappUrl:
      "https://wa.me/62895332104928?text=Hello%20Rafid%20Faiz%20Putra!",
  },
  footer: {
    name: "Rafid Faiz Putra",
    githubUrl: "https://github.com/raiz317",
    linkedinUrl: "https://www.linkedin.com/in/rafid-faiz/",
    email: "raizzzptr@gmail.com",
  },
};

export const copy = {
  id: {
    availability: "Terbuka untuk peluang kolaborasi",
    greeting: "Halo, saya",
    heroEyebrow: "MAHASISWA SISTEM INFORMASI · WEB DEVELOPER",
    heroDescription:
      "Membangun aplikasi web yang fungsional, terstruktur, dan siap dikembangkan. Berfokus pada pengalaman pengguna serta fondasi backend yang andal.",
    viewProjects: "Lihat Proyek",
    contactMe: "Hubungi Saya",
    github: "GitHub",
    scroll: "Gulir untuk menjelajah",
    aboutEyebrow: "KENALI SAYA",
    aboutTitle: "Tentang Saya",
    aboutIntro: "Mengubah ide menjadi solusi digital yang bermanfaat.",
    education: "Pendidikan",
    focus: "Fokus Teknologi",
    experienceEyebrow: "PERJALANAN PROFESIONAL",
    experienceTitle: "Pengalaman",
    experienceIntro:
      "Pengalaman belajar dan berkontribusi dalam lingkungan kerja nyata.",
    skillsEyebrow: "PERANGKAT KERJA SAYA",
    skillsTitle: "Keahlian",
    skillsIntro:
      "Teknologi dan kemampuan yang digunakan untuk membangun solusi digital.",
    projectsEyebrow: "KARYA PILIHAN",
    projectsTitle: "Proyek",
    projectsIntro: "Beberapa proyek yang pernah saya rancang dan kembangkan.",
    repository: "Lihat Repository",
    liveDemo: "Lihat Demo",
    contactEyebrow: "MARI TERHUBUNG",
    contactTitle: "Kontak",
    emailMe: "Kirim Email",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    footerNote:
      "Portofolio resmi Rafid Faiz Putra — Terbuka untuk kolaborasi dan peluang pengembangan perangkat lunak.",
    backToTop: "Kembali ke atas",
    resume: "Resume",
    themeLight: "Ganti ke tema terang",
    themeDark: "Ganti ke tema gelap",
    language: "Ganti bahasa",
    location: "Lokasi",
    responsibilities: "Tanggung Jawab",
    openLink: "Buka tautan eksternal",
    profilePhoto: "Foto profil Rafid Faiz Putra",
    skipToContent: "Lewati ke konten",
    mainNavigation: "Navigasi utama",
    mobileNavigation: "Navigasi mobile",
    homeLink: "Beranda Rafid Faiz Putra",
    projectLabel: "PROYEK",
    floatingStackTitle: "Pengembangan Fullstack",
    floatingStackSubtitle: "Backend · Frontend · API",
    floatingBuildTitle: "Membangun dengan tujuan",
    floatingBuildSubtitle: "Kode · Belajar · Berkembang",
    projectImage: "Pratinjau proyek",
  },
  en: {
    availability: "Open to collaboration opportunities",
    greeting: "Hi, I'm",
    heroEyebrow: "INFORMATION SYSTEMS STUDENT · WEB DEVELOPER",
    heroDescription:
      "Building functional, well-structured, and scalable web applications. Focused on user experience and reliable backend foundations.",
    viewProjects: "View Projects",
    contactMe: "Get in Touch",
    github: "GitHub",
    scroll: "Scroll to explore",
    aboutEyebrow: "GET TO KNOW ME",
    aboutTitle: "About Me",
    aboutIntro: "Turning ideas into useful digital solutions.",
    education: "Education",
    focus: "Tech Stack Focus",
    experienceEyebrow: "PROFESSIONAL JOURNEY",
    experienceTitle: "Experience",
    experienceIntro:
      "Learning experiences and contributions in a real-world work environment.",
    skillsEyebrow: "MY TOOLKIT",
    skillsTitle: "Skills",
    skillsIntro:
      "Technologies and capabilities I use to build digital solutions.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Projects",
    projectsIntro: "A selection of projects I have designed and developed.",
    repository: "View Repository",
    liveDemo: "Live Demo",
    contactEyebrow: "LET'S CONNECT",
    contactTitle: "Contact",
    emailMe: "Send an Email",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    footerNote:
      "Official portfolio of Rafid Faiz Putra — Open for collaboration and software development opportunities.",
    backToTop: "Back to top",
    resume: "Resume",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    language: "Change language",
    location: "Location",
    responsibilities: "Responsibilities",
    openLink: "Open external link",
    profilePhoto: "Profile photo of Rafid Faiz Putra",
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    homeLink: "Rafid Faiz Putra home",
    projectLabel: "PROJECT",
    floatingStackTitle: "Fullstack Development",
    floatingStackSubtitle: "Backend · Frontend · API",
    floatingBuildTitle: "Build with purpose",
    floatingBuildSubtitle: "Code · Learn · Improve",
    projectImage: "Project preview",
  },
};
