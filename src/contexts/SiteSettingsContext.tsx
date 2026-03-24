'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Default settings
const defaultSettings = {
  // Company Info
  companyName: 'Nusantara Digital Solutions',
  tagline: 'Solusi Digital Terdepan untuk Bisnis Modern',
  description: 'Kami adalah perusahaan teknologi yang menyediakan solusi digital inovatif untuk membantu bisnis Anda berkembang di era digital.',
  establishedYear: 2020,
  location: 'Jakarta, Indonesia',
  email: 'info@nusantaradigital.id',
  phone: '+62 21 1234 5678',
  whatsapp: '+6281234567890',
  address: 'Jl. Sudirman No. 123, Jakarta Pusat 10220, Indonesia',
  businessHours: 'Senin - Jumat: 09:00 - 18:00 WIB',
  
  // Social Media
  socialMedia: {
    instagram: 'https://instagram.com/nusantaradigital',
    facebook: 'https://facebook.com/nusantaradigital',
    twitter: 'https://twitter.com/nusantaradigital',
    linkedin: 'https://linkedin.com/company/nusantaradigital',
    youtube: '',
    tiktok: '',
  },
  
  // Hero Section
  hero: {
    title: 'Transformasi Digital untuk Kesuksesan Bisnis Anda',
    subtitle: 'Kami membantu bisnis berkembang melalui solusi teknologi inovatif, desain modern, dan strategi digital yang terukur.',
    primaryButtonText: 'Hubungi Kami',
    secondaryButtonText: 'Lihat Layanan',
    backgroundImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
    stats: [
      { value: '500+', label: 'Klien Puas' },
      { value: '1000+', label: 'Proyek Selesai' },
      { value: '5+', label: 'Tahun Pengalaman' },
      { value: '24/7', label: 'Dukungan' },
    ],
  },
  
  // About Section
  about: {
    title: 'Tentang Kami',
    subtitle: 'Mengenal Lebih Dekat Nusantara Digital Solutions',
    description: 'Nusantara Digital Solutions adalah perusahaan teknologi yang didirikan pada tahun 2020 dengan misi membantu bisnis Indonesia bertransformasi ke era digital.\n\nDengan tim profesional yang berpengalaman dan passionate terhadap inovasi, kami telah membantu ratusan perusahaan dari berbagai industri untuk mencapai tujuan digital mereka.',
    vision: 'Menjadi mitra teknologi terpercaya bagi bisnis Indonesia dalam perjalanan transformasi digital.',
    mission: [
      'Menyediakan solusi teknologi yang inovatif dan terjangkau',
      'Memberikan layanan berkualitas tinggi dengan standar internasional',
      'Membangun kemitraan jangka panjang dengan klien',
    ],
    highlights: [
      { title: 'Tim Profesional', description: 'Didukung oleh tim ahli bersertifikasi di berbagai bidang teknologi' },
      { title: 'Solusi Terintegrasi', description: 'Menyediakan layanan end-to-end dari konsultasi hingga implementasi' },
      { title: 'Support 24/7', description: 'Dukungan teknis tersedia kapan saja untuk kebutuhan klien' },
      { title: 'Garansi Layanan', description: 'Jaminan kepuasan dengan garansi layanan purna jual' },
    ],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
  
  // Services
  services: {
    title: 'Layanan Kami',
    subtitle: 'Solusi Lengkap untuk Kebutuhan Digital Anda',
    items: [
      {
        id: 1,
        title: 'Pengembangan Website',
        shortDescription: 'Website profesional dengan desain modern dan performa tinggi',
        description: 'Kami membangun website yang tidak hanya menarik secara visual, tetapi juga dioptimalkan untuk kecepatan, SEO, dan konversi.',
        features: ['Desain responsif untuk semua perangkat', 'Optimasi SEO dan kecepatan loading', 'Panel admin yang mudah digunakan', 'Integrasi dengan sistem pembayaran'],
        icon: 'globe',
        popular: true,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
      },
      {
        id: 2,
        title: 'Aplikasi Mobile',
        shortDescription: 'Aplikasi iOS dan Android native maupun cross-platform',
        description: 'Pengembangan aplikasi mobile yang intuitif dan powerful untuk platform iOS dan Android.',
        features: ['Native iOS (Swift) dan Android (Kotlin)', 'Cross-platform (React Native/Flutter)', 'UI/UX design yang menarik', 'Integrasi API dan backend'],
        icon: 'smartphone',
        popular: false,
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
      },
      {
        id: 3,
        title: 'Sistem Custom',
        shortDescription: 'ERP, CRM, dan sistem bisnis sesuai kebutuhan',
        description: 'Pengembangan sistem khusus untuk mengotomatisasi proses bisnis Anda.',
        features: ['Analisis kebutuhan mendalam', 'Arsitektur scalable', 'Integrasi dengan sistem existing', 'Training dan dokumentasi lengkap'],
        icon: 'settings',
        popular: true,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      },
      {
        id: 4,
        title: 'Konsultasi IT',
        shortDescription: 'Pendampingan strategi digital untuk bisnis Anda',
        description: 'Tim konsultan berpengalaman siap membantu merancang strategi digital yang tepat untuk bisnis Anda.',
        features: ['Digital transformation roadmap', 'Technology stack recommendation', 'Process automation analysis', 'IT infrastructure planning'],
        icon: 'users',
        popular: false,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
      },
      {
        id: 5,
        title: 'Cloud & DevOps',
        shortDescription: 'Infrastruktur cloud yang handal dan aman',
        description: 'Layanan migrasi dan pengelolaan infrastruktur cloud dengan praktik DevOps terbaik.',
        features: ['AWS, GCP, Azure deployment', 'CI/CD pipeline setup', 'Monitoring dan alerting', 'Security hardening'],
        icon: 'cloud',
        popular: false,
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
      },
      {
        id: 6,
        title: 'Digital Marketing',
        shortDescription: 'Strategi pemasaran digital yang efektif',
        description: 'Meningkatkan visibilitas online dan konversi melalui strategi digital marketing yang terukur.',
        features: ['SEO & SEM optimization', 'Social media management', 'Content marketing', 'Analytics dan reporting'],
        icon: 'trending-up',
        popular: false,
        image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=600&q=80',
      },
    ],
  },
  
  // Why Choose Us
  whyChooseUs: {
    title: 'Mengapa Memilih Kami?',
    subtitle: 'Komitmen Kami untuk Kesuksesan Anda',
    reasons: [
      { title: 'Pengalaman Terpercaya', description: 'Lebih dari 5 tahun pengalaman dengan 1000+ proyek sukses di berbagai industri.', icon: 'award' },
      { title: 'Tim Expert', description: 'Didukung oleh developer, designer, dan konsultan bersertifikasi internasional.', icon: 'users' },
      { title: 'Teknologi Modern', description: 'Menggunakan stack teknologi terkini dengan best practice industri.', icon: 'zap' },
      { title: 'Harga Kompetitif', description: 'Investasi yang transparan dan sesuai dengan nilai yang diberikan.', icon: 'dollar-sign' },
      { title: 'Support Responsif', description: 'Tim support yang siap membantu 24/7 dengan response time cepat.', icon: 'headphones' },
      { title: 'Garansi Proyek', description: 'Garansi maintenance dan bug fixing untuk ketenangan pikiran Anda.', icon: 'shield-check' },
    ],
  },
  
  // Testimonials
  testimonials: {
    title: 'Apa Kata Klien Kami',
    subtitle: 'Testimoni dari klien yang telah merasakan layanan kami',
    items: [
      {
        id: 1,
        name: 'Budi Santoso',
        position: 'CEO',
        company: 'PT Maju Bersama',
        content: 'Nusantara Digital Solutions membantu kami membangun sistem ERP yang sangat membantu operasional perusahaan. Tim yang profesional dan sangat responsif!',
        rating: 5,
        image: '',
      },
      {
        id: 2,
        name: 'Sari Dewi',
        position: 'Marketing Director',
        company: 'Fashion Online Store',
        content: 'Website e-commerce kami mengalami peningkatan konversi 150% setelah redesign oleh tim Nusantara. Desain modern dan loading super cepat!',
        rating: 5,
        image: '',
      },
      {
        id: 3,
        name: 'Ahmad Rizky',
        position: 'IT Manager',
        company: 'Bank Digital Indonesia',
        content: 'Konsultasi IT dari tim Nusantara sangat membantu kami dalam merencanakan arsitektur cloud yang aman dan scalable. Highly recommended!',
        rating: 5,
        image: '',
      },
      {
        id: 4,
        name: 'Linda Kusuma',
        position: 'Founder',
        company: 'Startup Hub Indonesia',
        content: 'Aplikasi mobile yang dikembangkan tim Nusantara sangat user-friendly. Pengguna kami memberikan feedback positif sejak hari pertama launch.',
        rating: 5,
        image: '',
      },
    ],
  },
  
  // Clients
  clients: {
    title: 'Dipercaya Oleh',
    subtitle: 'Klien dan partner yang telah bekerja sama dengan kami',
    items: [
      'Bank Digital Indonesia',
      'PT Maju Bersama',
      'Fashion Online Store',
      'Startup Hub Indonesia',
      'Retail Mart Group',
      'Healthcare Plus',
      'EduTech Academy',
      'Travel Nusantara',
    ],
  },
  
  // FAQ
  faq: {
    title: 'Pertanyaan Umum',
    subtitle: 'Jawaban untuk pertanyaan yang sering diajukan',
    items: [
      {
        question: 'Berapa lama waktu pengerjaan proyek website?',
        answer: 'Waktu pengerjaan tergantung kompleksitas proyek. Website sederhana biasanya membutuhkan 2-4 minggu, sedangkan proyek kompleks seperti e-commerce atau sistem custom membutuhkan 2-3 bulan. Kami akan memberikan timeline detail saat konsultasi.',
      },
      {
        question: 'Apakah ada garansi untuk layanan yang diberikan?',
        answer: 'Ya, kami memberikan garansi maintenance dan bug fixing selama 3-6 bulan tergantung paket layanan. Selama periode garansi, perbaikan bug akan dilakukan tanpa biaya tambahan.',
      },
      {
        question: 'Bagaimana proses pembayaran untuk proyek?',
        answer: 'Pembayaran biasanya dilakukan dalam 3 tahap: 30% di awal proyek (down payment), 40% setelah milestone utama selesai, dan 30% setelah proyek selesai dan diterima oleh klien.',
      },
      {
        question: 'Apakah bisa request fitur tambahan di tengah proyek?',
        answer: 'Tentu bisa. Fitur tambahan akan kita diskusikan terlebih dahulu terkait dampaknya terhadap timeline dan biaya. Kami akan memberikan penawaran terbaru untuk persetujuan sebelum implementasi.',
      },
      {
        question: 'Apakah tersedia layanan maintenance setelah proyek selesai?',
        answer: 'Ya, kami menyediakan paket maintenance bulanan atau tahunan yang mencakup update keamanan, backup rutin, monitoring, dan dukungan teknis.',
      },
    ],
  },
  
  // CTA
  cta: {
    title: 'Siap Memulai Proyek Anda?',
    subtitle: 'Konsultasikan kebutuhan digital bisnis Anda dengan tim expert kami. Gratis!',
    buttonText: 'Jadwalkan Konsultasi Gratis',
    backgroundImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80',
  },
  
  // Navigation
  navigation: {
    items: [
      { label: 'Beranda', href: '#hero' },
      { label: 'Tentang', href: '#about' },
      { label: 'Layanan', href: '#services' },
      { label: 'Testimoni', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Kontak', href: '#contact' },
    ],
    ctaText: 'Hubungi Kami',
  },
  
  // Footer
  footer: {
    description: 'Nusantara Digital Solutions adalah mitra teknologi terpercaya untuk transformasi digital bisnis Anda.',
    copyright: '© 2024 Nusantara Digital Solutions. All rights reserved.',
  },
  
  // Theme Colors
  theme: {
    primaryColor: '#3377fd',
    secondaryColor: '#061538',
    accentColor: '#3377fd',
    heroStyle: 'dark' as const, // 'dark' or 'light'
    footerStyle: 'dark' as const, // 'dark' or 'light'
    darkMode: false, // false = light mode, true = dark mode
  },
}

// Site Settings Context
interface SiteSettings {
  companyName: string
  tagline: string
  description: string
  establishedYear: number
  location: string
  email: string
  phone: string
  whatsapp: string
  address: string
  businessHours: string
  socialMedia: {
    instagram: string
    facebook: string
    twitter: string
    linkedin: string
    youtube: string
    tiktok: string
  }
  hero: {
    title: string
    subtitle: string
    primaryButtonText: string
    secondaryButtonText: string
    backgroundImage: string
    stats: Array<{ value: string; label: string }>
  }
  about: {
    title: string
    subtitle: string
    description: string
    vision: string
    mission: string[]
    highlights: Array<{ title: string; description: string }>
    image: string
  }
  services: {
    title: string
    subtitle: string
    items: Array<{
      id: number
      title: string
      shortDescription: string
      description: string
      features: string[]
      icon: string
      popular: boolean
      image: string
    }>
  }
  whyChooseUs: {
    title: string
    subtitle: string
    reasons: Array<{ title: string; description: string; icon: string }>
  }
  testimonials: {
    title: string
    subtitle: string
    items: Array<{
      id: number
      name: string
      position: string
      company: string
      content: string
      rating: number
      image: string
    }>
  }
  clients: {
    title: string
    subtitle: string
    items: string[]
  }
  faq: {
    title: string
    subtitle: string
    items: Array<{ question: string; answer: string }>
  }
  cta: {
    title: string
    subtitle: string
    buttonText: string
    backgroundImage: string
  }
  navigation: {
    items: Array<{ label: string; href: string }>
    ctaText: string
  }
  footer: {
    description: string
    copyright: string
  }
  theme: {
    primaryColor: string
    secondaryColor: string
    accentColor: string
    heroStyle: 'dark' | 'light'
    footerStyle: 'dark' | 'light'
    darkMode: boolean
  }
}

interface SiteContextType {
  settings: SiteSettings
  updateSettings: (newSettings: Partial<SiteSettings>) => void
  resetSettings: () => void
  addService: (service: SiteSettings['services']['items'][0]) => void
  removeService: (id: number) => void
  addFaq: (faq: { question: string; answer: string }) => void
  removeFaq: (index: number) => void
}

const SiteContext = createContext<SiteContextType | undefined>(undefined)

const STORAGE_KEY = 'company-profile-settings'

// Helper to get initial settings from localStorage
function getInitialSettings(): SiteSettings {
  if (typeof window === 'undefined') return defaultSettings
  
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      return { ...defaultSettings, ...parsed }
    } catch (e) {
      console.error('Failed to parse saved settings:', e)
    }
  }
  return defaultSettings
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(getInitialSettings)

  // Save settings to localStorage when changed
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    }
  }, [settings])

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
  }

  const resetSettings = () => {
    setSettings(defaultSettings)
  }

  const addService = (service: SiteSettings['services']['items'][0]) => {
    setSettings(prev => ({
      ...prev,
      services: {
        ...prev.services,
        items: [...prev.services.items, service]
      }
    }))
  }

  const removeService = (id: number) => {
    setSettings(prev => ({
      ...prev,
      services: {
        ...prev.services,
        items: prev.services.items.filter(s => s.id !== id)
      }
    }))
  }

  const addFaq = (faq: { question: string; answer: string }) => {
    setSettings(prev => ({
      ...prev,
      faq: {
        ...prev.faq,
        items: [...prev.faq.items, faq]
      }
    }))
  }

  const removeFaq = (index: number) => {
    setSettings(prev => ({
      ...prev,
      faq: {
        ...prev.faq,
        items: prev.faq.items.filter((_, i) => i !== index)
      }
    }))
  }

  return (
    <SiteContext.Provider value={{ settings, updateSettings, resetSettings, addService, removeService, addFaq, removeFaq }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSiteSettings() {
  const context = useContext(SiteContext)
  if (context === undefined) {
    throw new Error('useSiteSettings must be used within a SiteProvider')
  }
  return context
}
