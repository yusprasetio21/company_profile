/**
 * ============================================================
 * PANDUAN UPDATE KONTEN COMPANY PROFILE
 * ============================================================
 * 
 * File ini berisi semua data konten website yang dapat Anda ubah
 * tanpa perlu memodifikasi kode lainnya.
 * 
 * CARA MENGUPDATE:
 * 1. Buka file ini di editor teks/VS Code
 * 2. Ubah nilai yang diinginkan
 * 3. Simpan file
 * 4. Website akan otomatis terupdate
 * 
 * TIPS:
 * - Jangan hapus tanda kutip (" atau ')
 * - Pastikan koma (,) di akhir setiap item tetap ada
 * - Untuk baris baru, gunakan \n di dalam teks
 * ============================================================
 */

// ========================================
// INFORMASI PERUSAHAAN UTAMA
// ========================================
export const companyInfo = {
  // Nama perusahaan
  name: "Nusantara Digital Solutions",
  
  // Tagline/slogan perusahaan
  tagline: "Solusi Digital Terdepan untuk Bisnis Modern",
  
  // Deskripsi singkat untuk SEO dan meta tags
  description: "Kami adalah perusahaan teknologi yang menyediakan solusi digital inovatif untuk membantu bisnis Anda berkembang di era digital.",
  
  // Logo - gunakan path ke file logo Anda di folder public
  logo: "/logo.svg",
  
  // Tahun berdiri
  establishedYear: 2020,
  
  // Lokasi kantor
  location: "Jakarta, Indonesia",
  
  // Kontak
  email: "info@nusantaradigital.id",
  phone: "+62 21 1234 5678",
  whatsapp: "+6281234567890",
  
  // Alamat lengkap
  address: "Jl. Sudirman No. 123, Jakarta Pusat 10220, Indonesia",
  
  // Jam operasional
  businessHours: "Senin - Jumat: 09:00 - 18:00 WIB",
  
  // Media sosial - kosongkan dengan "" jika tidak ada
  socialMedia: {
    instagram: "https://instagram.com/nusantaradigital",
    facebook: "https://facebook.com/nusantaradigital",
    twitter: "https://twitter.com/nusantaradigital",
    linkedin: "https://linkedin.com/company/nusantaradigital",
    youtube: "",
    tiktok: "",
  },
}

// ========================================
// HERO SECTION (Bagian Atas Website)
// ========================================
export const heroSection = {
  // Judul utama
  title: "Transformasi Digital untuk Kesuksesan Bisnis Anda",
  
  // Subjudul/deskripsi
  subtitle: "Kami membantu bisnis berkembang melalui solusi teknologi inovatif, desain modern, dan strategi digital yang terukur.",
  
  // Tombol CTA (Call to Action)
  primaryButton: {
    text: "Hubungi Kami",
    link: "#contact",
  },
  secondaryButton: {
    text: "Lihat Layanan",
    link: "#services",
  },
  
  // Statistik yang ditampilkan
  stats: [
    { value: "500+", label: "Klien Puas" },
    { value: "1000+", label: "Proyek Selesai" },
    { value: "5+", label: "Tahun Pengalaman" },
    { value: "24/7", label: "Dukungan" },
  ],
}

// ========================================
// ABOUT SECTION (Tentang Kami)
// ========================================
export const aboutSection = {
  // Judul section
  title: "Tentang Kami",
  
  // Subjudul
  subtitle: "Mengenal Lebih Dekat Nusantara Digital Solutions",
  
  // Deskripsi utama
  description: `Nusantara Digital Solutions adalah perusahaan teknologi yang didirikan pada tahun 2020 dengan misi membantu bisnis Indonesia bertransformasi ke era digital. 

Dengan tim profesional yang berpengalaman dan passionate terhadap inovasi, kami telah membantu ratusan perusahaan dari berbagai industri untuk mencapai tujuan digital mereka.

Kami percaya bahwa setiap bisnis memiliki potensi unik yang dapat dikembangkan melalui teknologi yang tepat. Itulah mengapa kami selalu mengutamakan pendekatan personal dan solusi yang disesuaikan dengan kebutuhan spesifik setiap klien.`,
  
  // Poin-poin keunggulan
  highlights: [
    {
      title: "Tim Profesional",
      description: "Didukung oleh tim ahli bersertifikasi di berbagai bidang teknologi",
    },
    {
      title: "Solusi Terintegrasi",
      description: "Menyediakan layanan end-to-end dari konsultasi hingga implementasi",
    },
    {
      title: "Support 24/7",
      description: "Dukungan teknis tersedia kapan saja untuk kebutuhan klien",
    },
    {
      title: "Garansi Layanan",
      description: "Jaminan kepuasan dengan garansi layanan purna jual",
    },
  ],
  
  // Visi dan Misi
  vision: "Menjadi mitra teknologi terpercaya bagi bisnis Indonesia dalam perjalanan transformasi digital.",
  
  mission: [
    "Menyediakan solusi teknologi yang inovatif dan terjangkau",
    "Memberikan layanan berkualitas tinggi dengan standar internasional",
    "Membangun kemitraan jangka panjang dengan klien",
    "Berkontribusi pada pertumbuhan ekonomi digital Indonesia",
  ],
}

// ========================================
// SERVICES SECTION (Layanan)
// ========================================
export const servicesSection = {
  title: "Layanan Kami",
  subtitle: "Solusi Lengkap untuk Kebutuhan Digital Anda",
  
  // Daftar layanan
  services: [
    {
      id: 1,
      title: "Pengembangan Website",
      shortDescription: "Website profesional dengan desain modern dan performa tinggi",
      description: "Kami membangun website yang tidak hanya menarik secara visual, tetapi juga dioptimalkan untuk kecepatan, SEO, dan konversi. Dari landing page hingga e-commerce kompleks.",
      features: [
        "Desain responsif untuk semua perangkat",
        "Optimasi SEO dan kecepatan loading",
        "Panel admin yang mudah digunakan",
        "Integrasi dengan sistem pembayaran",
      ],
      icon: "globe",
      popular: true,
    },
    {
      id: 2,
      title: "Aplikasi Mobile",
      shortDescription: "Aplikasi iOS dan Android native maupun cross-platform",
      description: "Pengembangan aplikasi mobile yang intuitif dan powerful untuk platform iOS dan Android. Kami menggunakan teknologi terkini untuk hasil optimal.",
      features: [
        "Native iOS (Swift) dan Android (Kotlin)",
        "Cross-platform (React Native/Flutter)",
        "UI/UX design yang menarik",
        "Integrasi API dan backend",
      ],
      icon: "smartphone",
      popular: false,
    },
    {
      id: 3,
      title: "Sistem Custom",
      shortDescription: "ERP, CRM, dan sistem bisnis sesuai kebutuhan",
      description: "Pengembangan sistem khusus untuk mengotomatisasi proses bisnis Anda. ERP, CRM, inventory, dan sistem lainnya yang disesuaikan.",
      features: [
        "Analisis kebutuhan mendalam",
        "Arsitektur scalable",
        "Integrasi dengan sistem existing",
        "Training dan dokumentasi lengkap",
      ],
      icon: "settings",
      popular: true,
    },
    {
      id: 4,
      title: "Konsultasi IT",
      shortDescription: "Pendampingan strategi digital untuk bisnis Anda",
      description: "Tim konsultan berpengalaman siap membantu merancang strategi digital yang tepat untuk bisnis Anda. Dari assessment hingga implementasi.",
      features: [
        "Digital transformation roadmap",
        "Technology stack recommendation",
        "Process automation analysis",
        "IT infrastructure planning",
      ],
      icon: "users",
      popular: false,
    },
    {
      id: 5,
      title: "Cloud & DevOps",
      shortDescription: "Infrastruktur cloud yang handal dan aman",
      description: "Layanan migrasi dan pengelolaan infrastruktur cloud dengan praktik DevOps terbaik untuk keamanan dan skalabilitas optimal.",
      features: [
        "AWS, GCP, Azure deployment",
        "CI/CD pipeline setup",
        "Monitoring dan alerting",
        "Security hardening",
      ],
      icon: "cloud",
      popular: false,
    },
    {
      id: 6,
      title: "Digital Marketing",
      shortDescription: "Strategi pemasaran digital yang efektif",
      description: "Meningkatkan visibilitas online dan konversi melalui strategi digital marketing yang terukur dan berorientasi pada ROI.",
      features: [
        "SEO & SEM optimization",
        "Social media management",
        "Content marketing",
        "Analytics dan reporting",
      ],
      icon: "trending-up",
      popular: false,
    },
  ],
}

// ========================================
// WHY CHOOSE US SECTION (Mengapa Memilih Kami)
// ========================================
export const whyChooseUsSection = {
  title: "Mengapa Memilih Kami?",
  subtitle: "Komitmen Kami untuk Kesuksesan Anda",
  
  reasons: [
    {
      title: "Pengalaman Terpercaya",
      description: "Lebih dari 5 tahun pengalaman dengan 1000+ proyek sukses di berbagai industri.",
      icon: "award",
    },
    {
      title: "Tim Expert",
      description: "Didukung oleh developer, designer, dan konsultan bersertifikasi internasional.",
      icon: "users",
    },
    {
      title: "Teknologi Modern",
      description: "Menggunakan stack teknologi terkini dengan best practice industri.",
      icon: "zap",
    },
    {
      title: "Harga Kompetitif",
      description: "Investasi yang transparan dan sesuai dengan nilai yang diberikan.",
      icon: "dollar-sign",
    },
    {
      title: "Support Responsif",
      description: "Tim support yang siap membantu 24/7 dengan response time cepat.",
      icon: "headphones",
    },
    {
      title: "Garansi Proyek",
      description: "Garansi maintenance dan bug fixing untuk ketenangan pikiran Anda.",
      icon: "shield-check",
    },
  ],
}

// ========================================
// TESTIMONIALS SECTION (Testimoni)
// ========================================
export const testimonialsSection = {
  title: "Apa Kata Klien Kami",
  subtitle: "Testimoni dari klien yang telah merasakan layanan kami",
  
  testimonials: [
    {
      id: 1,
      name: "Budi Santoso",
      position: "CEO",
      company: "PT Maju Bersama",
      content: "Nusantara Digital Solutions membantu kami membangun sistem ERP yang sangat membantu operasional perusahaan. Tim yang profesional dan sangat responsif!",
      rating: 5,
      avatar: "", // Kosongkan untuk menggunakan inisial nama
    },
    {
      id: 2,
      name: "Sari Dewi",
      position: "Marketing Director",
      company: "Fashion Online Store",
      content: "Website e-commerce kami mengalami peningkatan konversi 150% setelah redesign oleh tim Nusantara. Desain modern dan loading super cepat!",
      rating: 5,
      avatar: "",
    },
    {
      id: 3,
      name: "Ahmad Rizky",
      position: "IT Manager",
      company: "Bank Digital Indonesia",
      content: "Konsultasi IT dari tim Nusantara sangat membantu kami dalam merencanakan arsitektur cloud yang aman dan scalable. Highly recommended!",
      rating: 5,
      avatar: "",
    },
    {
      id: 4,
      name: "Linda Kusuma",
      position: "Founder",
      company: "Startup Hub Indonesia",
      content: "Aplikasi mobile yang dikembangkan tim Nusantara sangat user-friendly. Pengguna kami memberikan feedback positif sejak hari pertama launch.",
      rating: 5,
      avatar: "",
    },
  ],
}

// ========================================
// CLIENTS/PARTNERS SECTION
// ========================================
export const clientsSection = {
  title: "Dipercaya Oleh",
  subtitle: "Klien dan partner yang telah bekerja sama dengan kami",
  
  // Nama-nama klien (akan ditampilkan sebagai logo placeholder)
  clients: [
    "Bank Digital Indonesia",
    "PT Maju Bersama",
    "Fashion Online Store",
    "Startup Hub Indonesia",
    "Retail Mart Group",
    "Healthcare Plus",
    "EduTech Academy",
    "Travel Nusantara",
  ],
}

// ========================================
// FAQ SECTION
// ========================================
export const faqSection = {
  title: "Pertanyaan Umum",
  subtitle: "Jawaban untuk pertanyaan yang sering diajukan",
  
  faqs: [
    {
      question: "Berapa lama waktu pengerjaan proyek website?",
      answer: "Waktu pengerjaan tergantung kompleksitas proyek. Website sederhana biasanya membutuhkan 2-4 minggu, sedangkan proyek kompleks seperti e-commerce atau sistem custom membutuhkan 2-3 bulan. Kami akan memberikan timeline detail saat konsultasi.",
    },
    {
      question: "Apakah ada garansi untuk layanan yang diberikan?",
      answer: "Ya, kami memberikan garansi maintenance dan bug fixing selama 3-6 bulan tergantung paket layanan. Selama periode garansi, perbaikan bug akan dilakukan tanpa biaya tambahan.",
    },
    {
      question: "Bagaimana proses pembayaran untuk proyek?",
      answer: "Pembayaran biasanya dilakukan dalam 3 tahap: 30% di awal proyek (down payment), 40% setelah milestone utama selesai, dan 30% setelah proyek selesai dan diterima oleh klien. Kami juga menyediakan opsi pembayaran fleksibel untuk proyek tertentu.",
    },
    {
      question: "Apakah bisa request fitur tambahan di tengah proyek?",
      answer: "Tentu bisa. Fitur tambahan akan kita diskusikan terlebih dahulu terkait dampaknya terhadap timeline dan biaya. Kami akan memberikan penawaran terbaru untuk persetujuan sebelum implementasi.",
    },
    {
      question: "Apakah tersedia layanan maintenance setelah proyek selesai?",
      answer: "Ya, kami menyediakan paket maintenance bulanan atau tahunan yang mencakup update keamanan, backup rutin, monitoring, dan dukungan teknis. Hubungi kami untuk informasi paket maintenance.",
    },
  ],
}

// ========================================
// CTA SECTION (Call to Action)
// ========================================
export const ctaSection = {
  title: "Siap Memulai Proyek Anda?",
  subtitle: "Konsultasikan kebutuhan digital bisnis Anda dengan tim expert kami. Gratis!",
  buttonText: "Jadwalkan Konsultasi Gratis",
  buttonLink: "#contact",
}

// ========================================
// CONTACT SECTION
// ========================================
export const contactSection = {
  title: "Hubungi Kami",
  subtitle: "Mari diskusikan bagaimana kami dapat membantu bisnis Anda",
  
  // Informasi kontak yang ditampilkan
  contactInfo: [
    {
      label: "Alamat",
      value: companyInfo.address,
      icon: "map-pin",
    },
    {
      label: "Email",
      value: companyInfo.email,
      icon: "mail",
    },
    {
      label: "Telepon",
      value: companyInfo.phone,
      icon: "phone",
    },
    {
      label: "WhatsApp",
      value: companyInfo.whatsapp,
      icon: "message-circle",
    },
  ],
}

// ========================================
// NAVIGATION MENU
// ========================================
export const navigation = {
  // Menu items yang ditampilkan di header
  menuItems: [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Testimoni", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#contact" },
  ],
  
  // Tombol CTA di header
  ctaButton: {
    text: "Hubungi Kami",
    href: "#contact",
  },
}

// ========================================
// FOOTER
// ========================================
export const footer = {
  // Deskripsi singkat di footer
  description: "Nusantara Digital Solutions adalah mitra teknologi terpercaya untuk transformasi digital bisnis Anda.",
  
  // Link tambahan di footer
  quickLinks: [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Kontak", href: "#contact" },
  ],
  
  services: [
    { label: "Pengembangan Website", href: "#services" },
    { label: "Aplikasi Mobile", href: "#services" },
    { label: "Sistem Custom", href: "#services" },
    { label: "Konsultasi IT", href: "#services" },
  ],
  
  // Copyright text
  copyright: `© ${new Date().getFullYear()} ${companyInfo.name}. All rights reserved.`,
}
