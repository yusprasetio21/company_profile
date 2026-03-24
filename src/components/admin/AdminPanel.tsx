'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Settings,
  Building2,
  Home,
  Users,
  Briefcase,
  MessageSquare,
  HelpCircle,
  Palette,
  Save,
  RotateCcw,
  X,
  Plus,
  Trash2,
  Lock,
  Sun,
  Moon,
  Check
} from 'lucide-react'
import { useSiteSettings } from '@/contexts/SiteSettingsContext'

interface AdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const { settings, updateSettings, resetSettings, addService, removeService, addFaq, removeFaq } = useSiteSettings()
  const [activeTab, setActiveTab] = useState('company')
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showSaveSuccess, setShowSaveSuccess] = useState(false)
  const [showAddService, setShowAddService] = useState(false)
  const [showAddFaq, setShowAddFaq] = useState(false)
  const [deleteServiceId, setDeleteServiceId] = useState<number | null>(null)
  const [deleteFaqIndex, setDeleteFaqIndex] = useState<number | null>(null)
  
  // New service form state
  const [newService, setNewService] = useState({
    title: '',
    shortDescription: '',
    description: '',
    features: [''],
    icon: 'globe',
    popular: false,
    image: '',
  })
  
  // New FAQ form state
  const [newFaq, setNewFaq] = useState({
    question: '',
    answer: '',
  })

  const handleSave = () => {
    // Settings are auto-saved via localStorage
    setShowSaveSuccess(true)
    setTimeout(() => setShowSaveSuccess(false), 2000)
  }

  const handleReset = () => {
    resetSettings()
    setShowResetConfirm(false)
  }

  // Update helper functions
  const updateCompanyInfo = (field: string, value: string | number) => {
    updateSettings({ [field]: value })
  }

  const updateSocialMedia = (field: string, value: string) => {
    updateSettings({
      socialMedia: { ...settings.socialMedia, [field]: value }
    })
  }

  const updateHero = (field: string, value: any) => {
    updateSettings({
      hero: { ...settings.hero, [field]: value }
    })
  }

  const updateHeroStat = (index: number, field: string, value: string) => {
    const newStats = [...settings.hero.stats]
    newStats[index] = { ...newStats[index], [field]: value }
    updateSettings({
      hero: { ...settings.hero, stats: newStats }
    })
  }

  const addHeroStat = () => {
    const newStats = [...settings.hero.stats, { value: '', label: '' }]
    updateSettings({
      hero: { ...settings.hero, stats: newStats }
    })
  }

  const removeHeroStat = (index: number) => {
    const newStats = settings.hero.stats.filter((_, i) => i !== index)
    updateSettings({
      hero: { ...settings.hero, stats: newStats }
    })
  }

  const updateAbout = (field: string, value: any) => {
    updateSettings({
      about: { ...settings.about, [field]: value }
    })
  }

  const updateAboutHighlight = (index: number, field: string, value: string) => {
    const newHighlights = [...settings.about.highlights]
    newHighlights[index] = { ...newHighlights[index], [field]: value }
    updateSettings({
      about: { ...settings.about, highlights: newHighlights }
    })
  }

  const updateService = (index: number, field: string, value: any) => {
    const newServices = [...settings.services.items]
    newServices[index] = { ...newServices[index], [field]: value }
    updateSettings({
      services: { ...settings.services, items: newServices }
    })
  }

  const updateServiceFeature = (serviceIndex: number, featureIndex: number, value: string) => {
    const newServices = [...settings.services.items]
    const newFeatures = [...newServices[serviceIndex].features]
    newFeatures[featureIndex] = value
    newServices[serviceIndex] = { ...newServices[serviceIndex], features: newFeatures }
    updateSettings({
      services: { ...settings.services, items: newServices }
    })
  }

  const handleAddService = () => {
    const maxId = Math.max(...settings.services.items.map(s => s.id), 0)
    addService({
      id: maxId + 1,
      ...newService,
      features: newService.features.filter(f => f.trim() !== ''),
    })
    setNewService({
      title: '',
      shortDescription: '',
      description: '',
      features: [''],
      icon: 'globe',
      popular: false,
      image: '',
    })
    setShowAddService(false)
  }

  const handleDeleteService = (id: number) => {
    removeService(id)
    setDeleteServiceId(null)
  }

  const updateTestimonial = (index: number, field: string, value: any) => {
    const newTestimonials = [...settings.testimonials.items]
    newTestimonials[index] = { ...newTestimonials[index], [field]: value }
    updateSettings({
      testimonials: { ...settings.testimonials, items: newTestimonials }
    })
  }

  const updateFaqItem = (index: number, field: string, value: string) => {
    const newFaqs = [...settings.faq.items]
    newFaqs[index] = { ...newFaqs[index], [field]: value }
    updateSettings({
      faq: { ...settings.faq, items: newFaqs }
    })
  }

  const handleAddFaq = () => {
    addFaq(newFaq)
    setNewFaq({ question: '', answer: '' })
    setShowAddFaq(false)
  }

  const handleDeleteFaq = (index: number) => {
    removeFaq(index)
    setDeleteFaqIndex(null)
  }

  const updateTheme = (field: string, value: any) => {
    updateSettings({
      theme: { ...settings.theme, [field]: value }
    })
  }

  const toggleDarkMode = () => {
    updateTheme('darkMode', !settings.theme.darkMode)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0a1628] to-[#1a2940] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="h-6 w-6" />
            <h2 className="text-xl font-bold">Admin Panel - Kelola Website</h2>
          </div>
          <div className="flex items-center gap-2">
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="text-white border-white/30 hover:bg-white/10 mr-2"
            >
              {settings.theme.darkMode ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
              {settings.theme.darkMode ? 'Light' : 'Dark'}
            </Button>
            
            <Button variant="outline" size="sm" onClick={() => setShowResetConfirm(true)} className="text-white border-white/30 hover:bg-white/10">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Save Success Toast */}
        {showSaveSuccess && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 z-50 animate-bounce">
            <Check className="h-5 w-5" />
            Pengaturan berhasil disimpan!
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-8 mb-6 h-auto">
              <TabsTrigger value="company" className="text-xs py-2"><Building2 className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Perusahaan</span></TabsTrigger>
              <TabsTrigger value="hero" className="text-xs py-2"><Home className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Hero</span></TabsTrigger>
              <TabsTrigger value="about" className="text-xs py-2"><Users className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Tentang</span></TabsTrigger>
              <TabsTrigger value="services" className="text-xs py-2"><Briefcase className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Layanan</span></TabsTrigger>
              <TabsTrigger value="testimonials" className="text-xs py-2"><MessageSquare className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Testimoni</span></TabsTrigger>
              <TabsTrigger value="faq" className="text-xs py-2"><HelpCircle className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">FAQ</span></TabsTrigger>
              <TabsTrigger value="clients" className="text-xs py-2"><Users className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Klien</span></TabsTrigger>
              <TabsTrigger value="theme" className="text-xs py-2"><Palette className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">Tema</span></TabsTrigger>
            </TabsList>

            {/* Company Tab */}
            <TabsContent value="company" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Perusahaan</CardTitle>
                  <CardDescription>Kelola informasi dasar perusahaan Anda</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Nama Perusahaan</Label>
                      <Input value={settings.companyName} onChange={(e) => updateCompanyInfo('companyName', e.target.value)} />
                    </div>
                    <div>
                      <Label>Tagline</Label>
                      <Input value={settings.tagline} onChange={(e) => updateCompanyInfo('tagline', e.target.value)} />
                    </div>
                    <div>
                      <Label>Tahun Berdiri</Label>
                      <Input type="number" value={settings.establishedYear} onChange={(e) => updateCompanyInfo('establishedYear', parseInt(e.target.value))} />
                    </div>
                    <div>
                      <Label>Lokasi</Label>
                      <Input value={settings.location} onChange={(e) => updateCompanyInfo('location', e.target.value)} />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input type="email" value={settings.email} onChange={(e) => updateCompanyInfo('email', e.target.value)} />
                    </div>
                    <div>
                      <Label>Telepon</Label>
                      <Input value={settings.phone} onChange={(e) => updateCompanyInfo('phone', e.target.value)} />
                    </div>
                    <div>
                      <Label>WhatsApp</Label>
                      <Input value={settings.whatsapp} onChange={(e) => updateCompanyInfo('whatsapp', e.target.value)} />
                    </div>
                    <div>
                      <Label>Jam Operasional</Label>
                      <Input value={settings.businessHours} onChange={(e) => updateCompanyInfo('businessHours', e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>Alamat</Label>
                    <Textarea value={settings.address} onChange={(e) => updateCompanyInfo('address', e.target.value)} />
                  </div>
                  <div>
                    <Label>Deskripsi (untuk SEO)</Label>
                    <Textarea value={settings.description} onChange={(e) => updateCompanyInfo('description', e.target.value)} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Media Sosial</CardTitle>
                  <CardDescription>Tautan ke profil media sosial perusahaan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Instagram</Label>
                      <Input value={settings.socialMedia.instagram} onChange={(e) => updateSocialMedia('instagram', e.target.value)} placeholder="https://instagram.com/username" />
                    </div>
                    <div>
                      <Label>Facebook</Label>
                      <Input value={settings.socialMedia.facebook} onChange={(e) => updateSocialMedia('facebook', e.target.value)} placeholder="https://facebook.com/username" />
                    </div>
                    <div>
                      <Label>Twitter</Label>
                      <Input value={settings.socialMedia.twitter} onChange={(e) => updateSocialMedia('twitter', e.target.value)} placeholder="https://twitter.com/username" />
                    </div>
                    <div>
                      <Label>LinkedIn</Label>
                      <Input value={settings.socialMedia.linkedin} onChange={(e) => updateSocialMedia('linkedin', e.target.value)} placeholder="https://linkedin.com/company/username" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hero Tab */}
            <TabsContent value="hero" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hero Section</CardTitle>
                  <CardDescription>Bagian atas halaman utama</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Judul Utama</Label>
                    <Input value={settings.hero.title} onChange={(e) => updateHero('title', e.target.value)} />
                  </div>
                  <div>
                    <Label>Subjudul</Label>
                    <Textarea value={settings.hero.subtitle} onChange={(e) => updateHero('subtitle', e.target.value)} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Tombol Utama</Label>
                      <Input value={settings.hero.primaryButtonText} onChange={(e) => updateHero('primaryButtonText', e.target.value)} />
                    </div>
                    <div>
                      <Label>Tombol Kedua</Label>
                      <Input value={settings.hero.secondaryButtonText} onChange={(e) => updateHero('secondaryButtonText', e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>URL Gambar Background</Label>
                    <Input value={settings.hero.backgroundImage} onChange={(e) => updateHero('backgroundImage', e.target.value)} placeholder="https://..." />
                    {settings.hero.backgroundImage && (
                      <img src={settings.hero.backgroundImage} alt="Preview" className="mt-2 h-24 w-full object-cover rounded border" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Statistik
                    <Button size="sm" variant="outline" onClick={addHeroStat}>
                      <Plus className="h-4 w-4 mr-1" /> Tambah
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {settings.hero.stats.map((stat, index) => (
                    <div key={index} className="flex gap-2 items-start p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        <Input value={stat.value} onChange={(e) => updateHeroStat(index, 'value', e.target.value)} placeholder="Nilai (e.g., 500+)" />
                        <Input value={stat.label} onChange={(e) => updateHeroStat(index, 'label', e.target.value)} placeholder="Label (e.g., Klien Puas)" />
                      </div>
                      <Button size="icon" variant="ghost" onClick={() => removeHeroStat(index)} className="text-red-500 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* About Tab */}
            <TabsContent value="about" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section Tentang Kami</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Judul Section</Label>
                      <Input value={settings.about.title} onChange={(e) => updateAbout('title', e.target.value)} />
                    </div>
                    <div>
                      <Label>Subjudul</Label>
                      <Input value={settings.about.subtitle} onChange={(e) => updateAbout('subtitle', e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>Deskripsi</Label>
                    <Textarea rows={4} value={settings.about.description} onChange={(e) => updateAbout('description', e.target.value)} />
                  </div>
                  <div>
                    <Label>Visi</Label>
                    <Textarea value={settings.about.vision} onChange={(e) => updateAbout('vision', e.target.value)} />
                  </div>
                  <div>
                    <Label>Misi (pisahkan dengan baris baru)</Label>
                    <Textarea rows={3} value={settings.about.mission.join('\n')} onChange={(e) => updateAbout('mission', e.target.value.split('\n').filter(m => m.trim()))} />
                  </div>
                  <div>
                    <Label>URL Gambar</Label>
                    <Input value={settings.about.image} onChange={(e) => updateAbout('image', e.target.value)} placeholder="https://..." />
                    {settings.about.image && (
                      <img src={settings.about.image} alt="Preview" className="mt-2 h-24 w-full object-cover rounded border" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Highlights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {settings.about.highlights.map((highlight, index) => (
                    <div key={index} className="p-4 border rounded space-y-2">
                      <Input value={highlight.title} onChange={(e) => updateAboutHighlight(index, 'title', e.target.value)} placeholder="Judul" />
                      <Input value={highlight.description} onChange={(e) => updateAboutHighlight(index, 'description', e.target.value)} placeholder="Deskripsi" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div>
                      <CardTitle>Section Layanan</CardTitle>
                      <CardDescription className="mt-1">Kelola layanan yang ditawarkan</CardDescription>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => setShowAddService(true)}
                      style={{ backgroundColor: settings.theme.primaryColor }}
                      className="text-white"
                    >
                      <Plus className="h-4 w-4 mr-1" /> Tambah Layanan
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Judul Section</Label>
                      <Input value={settings.services.title} onChange={(e) => updateSettings({ services: { ...settings.services, title: e.target.value } })} />
                    </div>
                    <div>
                      <Label>Subjudul</Label>
                      <Input value={settings.services.subtitle} onChange={(e) => updateSettings({ services: { ...settings.services, subtitle: e.target.value } })} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {settings.services.items.map((service, sIndex) => (
                <Card key={service.id} className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteServiceId(service.id)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {service.title}
                      {service.popular && <Badge>Populer</Badge>}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Nama Layanan</Label>
                        <Input value={service.title} onChange={(e) => updateService(sIndex, 'title', e.target.value)} />
                      </div>
                      <div>
                        <Label>Icon (globe, smartphone, settings, users, cloud, trending-up)</Label>
                        <Input value={service.icon} onChange={(e) => updateService(sIndex, 'icon', e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <Label>Deskripsi Singkat</Label>
                      <Input value={service.shortDescription} onChange={(e) => updateService(sIndex, 'shortDescription', e.target.value)} />
                    </div>
                    <div>
                      <Label>Deskripsi Lengkap</Label>
                      <Textarea value={service.description} onChange={(e) => updateService(sIndex, 'description', e.target.value)} />
                    </div>
                    <div>
                      <Label>URL Gambar</Label>
                      <Input value={service.image} onChange={(e) => updateService(sIndex, 'image', e.target.value)} placeholder="https://..." />
                      {service.image && (
                        <img src={service.image} alt="Preview" className="mt-2 h-24 w-full object-cover rounded border" />
                      )}
                    </div>
                    <div>
                      <Label>Fitur</Label>
                      {service.features.map((feature, fIndex) => (
                        <Input
                          key={fIndex}
                          value={feature}
                          onChange={(e) => updateServiceFeature(sIndex, fIndex, e.target.value)}
                          className="mb-2"
                          placeholder={`Fitur ${fIndex + 1}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`popular-${service.id}`}
                        checked={service.popular}
                        onChange={(e) => updateService(sIndex, 'popular', e.target.checked)}
                      />
                      <Label htmlFor={`popular-${service.id}`}>Tandai sebagai Populer</Label>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Testimonials Tab */}
            <TabsContent value="testimonials" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section Testimoni</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Judul Section</Label>
                      <Input value={settings.testimonials.title} onChange={(e) => updateSettings({ testimonials: { ...settings.testimonials, title: e.target.value } })} />
                    </div>
                    <div>
                      <Label>Subjudul</Label>
                      <Input value={settings.testimonials.subtitle} onChange={(e) => updateSettings({ testimonials: { ...settings.testimonials, subtitle: e.target.value } })} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {settings.testimonials.items.map((testimonial, tIndex) => (
                <Card key={testimonial.id}>
                  <CardHeader>
                    <CardTitle>{testimonial.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label>Nama</Label>
                        <Input value={testimonial.name} onChange={(e) => updateTestimonial(tIndex, 'name', e.target.value)} />
                      </div>
                      <div>
                        <Label>Jabatan</Label>
                        <Input value={testimonial.position} onChange={(e) => updateTestimonial(tIndex, 'position', e.target.value)} />
                      </div>
                      <div>
                        <Label>Perusahaan</Label>
                        <Input value={testimonial.company} onChange={(e) => updateTestimonial(tIndex, 'company', e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <Label>Testimoni</Label>
                      <Textarea value={testimonial.content} onChange={(e) => updateTestimonial(tIndex, 'content', e.target.value)} />
                    </div>
                    <div>
                      <Label>Rating (1-5)</Label>
                      <Input type="number" min={1} max={5} value={testimonial.rating} onChange={(e) => updateTestimonial(tIndex, 'rating', parseInt(e.target.value))} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* FAQ Tab */}
            <TabsContent value="faq" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div>
                      <CardTitle>Section FAQ</CardTitle>
                      <CardDescription className="mt-1">Kelola pertanyaan yang sering diajukan</CardDescription>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => setShowAddFaq(true)}
                      style={{ backgroundColor: settings.theme.primaryColor }}
                      className="text-white"
                    >
                      <Plus className="h-4 w-4 mr-1" /> Tambah FAQ
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Judul Section</Label>
                      <Input value={settings.faq.title} onChange={(e) => updateSettings({ faq: { ...settings.faq, title: e.target.value } })} />
                    </div>
                    <div>
                      <Label>Subjudul</Label>
                      <Input value={settings.faq.subtitle} onChange={(e) => updateSettings({ faq: { ...settings.faq, subtitle: e.target.value } })} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {settings.faq.items.map((faq, fIndex) => (
                <Card key={fIndex} className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteFaqIndex(fIndex)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <Label>Pertanyaan</Label>
                      <Input value={faq.question} onChange={(e) => updateFaqItem(fIndex, 'question', e.target.value)} />
                    </div>
                    <div>
                      <Label>Jawaban</Label>
                      <Textarea value={faq.answer} onChange={(e) => updateFaqItem(fIndex, 'answer', e.target.value)} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Clients Tab */}
            <TabsContent value="clients" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section Klien</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Judul Section</Label>
                      <Input value={settings.clients.title} onChange={(e) => updateSettings({ clients: { ...settings.clients, title: e.target.value } })} />
                    </div>
                    <div>
                      <Label>Subjudul</Label>
                      <Input value={settings.clients.subtitle} onChange={(e) => updateSettings({ clients: { ...settings.clients, subtitle: e.target.value } })} />
                    </div>
                  </div>
                  <div>
                    <Label>Daftar Klien (pisahkan dengan baris baru)</Label>
                    <Textarea
                      rows={6}
                      value={settings.clients.items.join('\n')}
                      onChange={(e) => updateSettings({ clients: { ...settings.clients, items: e.target.value.split('\n').filter(c => c.trim()) } })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Theme Tab */}
            <TabsContent value="theme" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pengaturan Tema</CardTitle>
                  <CardDescription>Sesuaikan warna dan gaya visual website</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Dark Mode Toggle */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Mode Tampilan</h3>
                      <p className="text-sm text-gray-500">Pilih mode terang atau gelap</p>
                    </div>
                    <Button
                      onClick={toggleDarkMode}
                      className="gap-2"
                      style={{ backgroundColor: settings.theme.darkMode ? '#3377fd' : '#0a1628' }}
                    >
                      {settings.theme.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      {settings.theme.darkMode ? 'Light Mode' : 'Dark Mode'}
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label>Warna Utama (Primary)</Label>
                      <div className="flex gap-2">
                        <Input value={settings.theme.primaryColor} onChange={(e) => updateTheme('primaryColor', e.target.value)} />
                        <input
                          type="color"
                          value={settings.theme.primaryColor}
                          onChange={(e) => updateTheme('primaryColor', e.target.value)}
                          className="w-12 h-10 rounded cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Warna Sekunder (Secondary)</Label>
                      <div className="flex gap-2">
                        <Input value={settings.theme.secondaryColor} onChange={(e) => updateTheme('secondaryColor', e.target.value)} />
                        <input
                          type="color"
                          value={settings.theme.secondaryColor}
                          onChange={(e) => updateTheme('secondaryColor', e.target.value)}
                          className="w-12 h-10 rounded cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Warna Aksen</Label>
                      <div className="flex gap-2">
                        <Input value={settings.theme.accentColor} onChange={(e) => updateTheme('accentColor', e.target.value)} />
                        <input
                          type="color"
                          value={settings.theme.accentColor}
                          onChange={(e) => updateTheme('accentColor', e.target.value)}
                          className="w-12 h-10 rounded cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Style Hero</Label>
                      <select
                        value={settings.theme.heroStyle}
                        onChange={(e) => updateTheme('heroStyle', e.target.value)}
                        className="w-full p-2 border rounded"
                      >
                        <option value="dark">Dark (Gelap)</option>
                        <option value="light">Light (Terang)</option>
                      </select>
                    </div>
                    <div>
                      <Label>Style Footer</Label>
                      <select
                        value={settings.theme.footerStyle}
                        onChange={(e) => updateTheme('footerStyle', e.target.value)}
                        className="w-full p-2 border rounded"
                      >
                        <option value="dark">Dark (Gelap)</option>
                        <option value="light">Light (Terang)</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>CTA Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Judul</Label>
                    <Input value={settings.cta.title} onChange={(e) => updateSettings({ cta: { ...settings.cta, title: e.target.value } })} />
                  </div>
                  <div>
                    <Label>Subjudul</Label>
                    <Input value={settings.cta.subtitle} onChange={(e) => updateSettings({ cta: { ...settings.cta, subtitle: e.target.value } })} />
                  </div>
                  <div>
                    <Label>Teks Tombol</Label>
                    <Input value={settings.cta.buttonText} onChange={(e) => updateSettings({ cta: { ...settings.cta, buttonText: e.target.value } })} />
                  </div>
                  <div>
                    <Label>URL Gambar Background</Label>
                    <Input value={settings.cta.backgroundImage} onChange={(e) => updateSettings({ cta: { ...settings.cta, backgroundImage: e.target.value } })} />
                    {settings.cta.backgroundImage && (
                      <img src={settings.cta.backgroundImage} alt="Preview" className="mt-2 h-24 w-full object-cover rounded border" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Footer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Deskripsi</Label>
                    <Textarea value={settings.footer.description} onChange={(e) => updateSettings({ footer: { ...settings.footer, description: e.target.value } })} />
                  </div>
                  <div>
                    <Label>Copyright</Label>
                    <Input value={settings.footer.copyright} onChange={(e) => updateSettings({ footer: { ...settings.footer, copyright: e.target.value } })} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="border-t p-4 bg-gray-50 dark:bg-gray-800 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Perubahan otomatis tersimpan di browser
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Tutup
            </Button>
            <Button 
              onClick={handleSave}
              className="gap-2"
              style={{ backgroundColor: settings.theme.primaryColor }}
            >
              <Save className="h-4 w-4" />
              Simpan Pengaturan
            </Button>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Dialog */}
      <Dialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Pengaturan?</DialogTitle>
            <DialogDescription>
              Semua perubahan akan dikembalikan ke pengaturan default. Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResetConfirm(false)}>Batal</Button>
            <Button variant="destructive" onClick={handleReset}>Reset</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Service Dialog */}
      <Dialog open={showAddService} onOpenChange={setShowAddService}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Layanan Baru</DialogTitle>
            <DialogDescription>
              Isi informasi layanan baru yang akan ditambahkan
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nama Layanan</Label>
                <Input 
                  value={newService.title} 
                  onChange={(e) => setNewService({...newService, title: e.target.value})} 
                  placeholder="Nama layanan"
                />
              </div>
              <div>
                <Label>Icon</Label>
                <select
                  value={newService.icon}
                  onChange={(e) => setNewService({...newService, icon: e.target.value})}
                  className="w-full p-2 border rounded"
                >
                  <option value="globe">Globe</option>
                  <option value="smartphone">Smartphone</option>
                  <option value="settings">Settings</option>
                  <option value="users">Users</option>
                  <option value="cloud">Cloud</option>
                  <option value="trending-up">Trending Up</option>
                </select>
              </div>
            </div>
            <div>
              <Label>Deskripsi Singkat</Label>
              <Input 
                value={newService.shortDescription} 
                onChange={(e) => setNewService({...newService, shortDescription: e.target.value})} 
                placeholder="Deskripsi singkat untuk card"
              />
            </div>
            <div>
              <Label>Deskripsi Lengkap</Label>
              <Textarea 
                value={newService.description} 
                onChange={(e) => setNewService({...newService, description: e.target.value})} 
                placeholder="Deskripsi lengkap untuk halaman detail"
              />
            </div>
            <div>
              <Label>URL Gambar</Label>
              <Input 
                value={newService.image} 
                onChange={(e) => setNewService({...newService, image: e.target.value})} 
                placeholder="https://..."
              />
            </div>
            <div>
              <Label>Fitur</Label>
              {newService.features.map((feature, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input 
                    value={feature} 
                    onChange={(e) => {
                      const newFeatures = [...newService.features]
                      newFeatures[index] = e.target.value
                      setNewService({...newService, features: newFeatures})
                    }} 
                    placeholder={`Fitur ${index + 1}`}
                  />
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      const newFeatures = newService.features.filter((_, i) => i !== index)
                      setNewService({...newService, features: newFeatures.length ? newFeatures : ['']})
                    }}
                    className="text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setNewService({...newService, features: [...newService.features, '']})}
              >
                <Plus className="h-4 w-4 mr-1" /> Tambah Fitur
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="new-service-popular"
                checked={newService.popular}
                onChange={(e) => setNewService({...newService, popular: e.target.checked})}
              />
              <Label htmlFor="new-service-popular">Tandai sebagai Populer</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddService(false)}>Batal</Button>
            <Button 
              onClick={handleAddService}
              disabled={!newService.title || !newService.shortDescription}
              style={{ backgroundColor: settings.theme.primaryColor }}
              className="text-white"
            >
              Tambah Layanan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add FAQ Dialog */}
      <Dialog open={showAddFaq} onOpenChange={setShowAddFaq}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah FAQ Baru</DialogTitle>
            <DialogDescription>
              Isi pertanyaan dan jawaban yang akan ditambahkan
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Pertanyaan</Label>
              <Input 
                value={newFaq.question} 
                onChange={(e) => setNewFaq({...newFaq, question: e.target.value})} 
                placeholder="Tuliskan pertanyaan"
              />
            </div>
            <div>
              <Label>Jawaban</Label>
              <Textarea 
                value={newFaq.answer} 
                onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})} 
                placeholder="Tuliskan jawaban"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddFaq(false)}>Batal</Button>
            <Button 
              onClick={handleAddFaq}
              disabled={!newFaq.question || !newFaq.answer}
              style={{ backgroundColor: settings.theme.primaryColor }}
              className="text-white"
            >
              Tambah FAQ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Service Confirmation */}
      <Dialog open={deleteServiceId !== null} onOpenChange={() => setDeleteServiceId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Layanan?</DialogTitle>
            <DialogDescription>
              Layanan ini akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteServiceId(null)}>Batal</Button>
            <Button variant="destructive" onClick={() => deleteServiceId && handleDeleteService(deleteServiceId)}>
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete FAQ Confirmation */}
      <Dialog open={deleteFaqIndex !== null} onOpenChange={() => setDeleteFaqIndex(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus FAQ?</DialogTitle>
            <DialogDescription>
              FAQ ini akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteFaqIndex(null)}>Batal</Button>
            <Button variant="destructive" onClick={() => deleteFaqIndex !== null && handleDeleteFaq(deleteFaqIndex)}>
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
