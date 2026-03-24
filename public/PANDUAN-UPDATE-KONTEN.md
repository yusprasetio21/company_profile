# 📖 Panduan Update Konten Website Company Profile

Selamat! Website company profile Anda sudah selesai dibuat. Dokumen ini akan membantu Anda memperbarui konten website secara mandiri tanpa perlu bantuan developer.

---

## 🎯 Lokasi File Konten

Semua konten website tersimpan dalam satu file yang mudah diedit:

```
src/data/site-data.ts
```

Buka file ini menggunakan editor teks seperti VS Code, Notepad++, atau text editor lainnya.

---

## ✏️ Cara Mengupdate Konten

### 1. Mengubah Informasi Perusahaan

Cari bagian `companyInfo` dan ubah nilai-nilainya:

```typescript
export const companyInfo = {
  name: "Nama Perusahaan Anda",           // Ganti nama perusahaan
  tagline: "Slogan Perusahaan Anda",       // Ganti tagline
  email: "email@perusahaan.com",           // Ganti email
  phone: "+62 21 1234 5678",               // Ganti nomor telepon
  whatsapp: "+6281234567890",              // Ganti nomor WhatsApp
  address: "Alamat lengkap perusahaan",    // Ganti alamat
  
  // Media sosial - kosongkan dengan "" jika tidak ada
  socialMedia: {
    instagram: "https://instagram.com/username",
    facebook: "https://facebook.com/username",
    twitter: "https://twitter.com/username",
    linkedin: "https://linkedin.com/company/username",
    youtube: "",
    tiktok: "",
  },
}
```

### 2. Mengubah Hero Section

Cari bagian `heroSection`:

```typescript
export const heroSection = {
  title: "Judul Utama Website",
  subtitle: "Deskripsi singkat yang menarik",
  
  primaryButton: {
    text: "Teks Tombol Utama",
    link: "#contact",
  },
  secondaryButton: {
    text: "Teks Tombol Kedua",
    link: "#services",
  },
  
  stats: [
    { value: "500+", label: "Klien Puas" },
    { value: "1000+", label: "Proyek Selesai" },
    // Tambah atau ubah statistik
  ],
}
```

### 3. Mengubah Tentang Kami (About)

Cari bagian `aboutSection`:

```typescript
export const aboutSection = {
  title: "Tentang Kami",
  subtitle: "Subjudul Tentang Kami",
  
  description: `Tulis deskripsi perusahaan Anda di sini.
  Bisa menggunakan multiple paragraph.`,
  
  highlights: [
    {
      title: "Judul Keunggulan",
      description: "Deskripsi keunggulan",
    },
    // Tambahkan lebih banyak highlight
  ],
  
  vision: "Visi perusahaan Anda",
  mission: [
    "Misi pertama",
    "Misi kedua",
    // Tambahkan lebih banyak misi
  ],
}
```

### 4. Mengubah Layanan/Produk

Cari bagian `servicesSection`:

```typescript
export const servicesSection = {
  title: "Layanan Kami",
  subtitle: "Subjudul Layanan",
  
  services: [
    {
      id: 1,
      title: "Nama Layanan",
      shortDescription: "Deskripsi singkat",
      description: "Deskripsi lengkap layanan",
      features: [
        "Fitur pertama",
        "Fitur kedua",
      ],
      icon: "globe",  // Icon options: globe, smartphone, settings, users, cloud, trending-up
      popular: true,  // Set true untuk menampilkan badge "Populer"
    },
    // Tambahkan layanan baru dengan struktur yang sama
  ],
}
```

### 5. Mengubah Testimoni

Cari bagian `testimonialsSection`:

```typescript
export const testimonialsSection = {
  title: "Apa Kata Klien Kami",
  subtitle: "Subjudul testimoni",
  
  testimonials: [
    {
      id: 1,
      name: "Nama Klien",
      position: "Jabatan",
      company: "Nama Perusahaan",
      content: "Testimoni dari klien...",
      rating: 5,  // Rating 1-5
      avatar: "", // Kosongkan untuk menggunakan inisial nama
    },
    // Tambahkan testimoni baru
  ],
}
```

### 6. Mengubah FAQ

Cari bagian `faqSection`:

```typescript
export const faqSection = {
  title: "Pertanyaan Umum",
  subtitle: "Subjudul FAQ",
  
  faqs: [
    {
      question: "Pertanyaan?",
      answer: "Jawaban untuk pertanyaan tersebut.",
    },
    // Tambahkan FAQ baru
  ],
}
```

### 7. Mengubah Menu Navigasi

Cari bagian `navigation`:

```typescript
export const navigation = {
  menuItems: [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang", href: "#about" },
    { label: "Layanan", href: "#services" },
    // Tambah atau ubah menu
  ],
  
  ctaButton: {
    text: "Hubungi Kami",
    href: "#contact",
  },
}
```

---

## ⚠️ Tips Penting

### Jangan Lakukan:
- ❌ Jangan hapus tanda kutip (`"` atau `'`) yang mengapit teks
- ❌ Jangan hapus koma (`,`) di akhir setiap baris
- ❌ Jangan hapus kurung kurawal `{ }` atau kurung siku `[ ]`
- ❌ Jangan ubah nama variabel (seperti `companyInfo`, `heroSection`, dll)

### Lakukan:
- ✅ Ubah hanya nilai/isi dari setiap field
- ✅ Pastikan tanda kutip dan koma tetap ada
- ✅ Simpan file setelah selesai mengedit
- ✅ Refresh browser untuk melihat perubahan

---

## 🎨 Icon yang Tersedia

Untuk layanan dan keunggulan, gunakan salah satu icon berikut:

| Icon Name | Tampilan |
|-----------|----------|
| `globe` | 🌐 Website |
| `smartphone` | 📱 Mobile App |
| `settings` | ⚙️ Sistem |
| `users` | 👥 Tim/Konsultasi |
| `cloud` | ☁️ Cloud |
| `trending-up` | 📈 Marketing |
| `award` | 🏆 Penghargaan |
| `zap` | ⚡ Teknologi |
| `dollar-sign` | 💰 Harga |
| `headphones` | 🎧 Support |
| `shield-check` | ✅ Garansi |
| `map-pin` | 📍 Lokasi |
| `mail` | ✉️ Email |
| `phone` | 📞 Telepon |
| `message-circle` | 💬 WhatsApp |

---

## 📱 Preview Perubahan

Setelah mengubah konten:

1. **Simpan file** `site-data.ts`
2. **Buka Preview Panel** di sebelah kanan interface
3. **Refresh halaman** jika perlu
4. Perubahan akan langsung terlihat!

---

## 🚀 Deploy ke Vercel

Website ini 100% kompatibel dengan Vercel. Untuk deploy:

1. Push kode ke repository GitHub
2. Hubungkan repository ke Vercel
3. Vercel akan otomatis deploy setiap ada perubahan

Karena tidak ada database, deploy sangat cepat dan tidak memerlukan konfigurasi tambahan!

---

## 📞 Butuh Bantuan?

Jika mengalami kesulitan atau error setelah mengubah konten:

1. Periksa kembali tanda kutip dan koma
2. Pastikan tidak ada karakter yang terhapus
3. Cek console browser untuk error message (F12 > Console)
4. Hubungi developer untuk bantuan lebih lanjut

---

## ✨ Fitur Website

Website ini memiliki fitur lengkap:

- ✅ **Responsive Design** - Tampilan optimal di desktop, tablet, dan mobile
- ✅ **Modern UI** - Desain profesional dengan animasi halus
- ✅ **Fast Loading** - Optimasi performa tanpa database
- ✅ **SEO Friendly** - Meta tags dan struktur yang baik
- ✅ **Smooth Navigation** - Scroll halus antar section
- ✅ **Contact Form** - Form kontak siap pakai
- ✅ **Social Media Integration** - Link ke media sosial
- ✅ **Mobile Menu** - Menu responsif untuk mobile
- ✅ **Vercel Ready** - Siap deploy ke Vercel tanpa konfigurasi

---

**Selamat mengelola website company profile Anda!** 🎉
