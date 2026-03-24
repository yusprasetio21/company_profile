'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { X, ArrowRight, CheckCircle, Star, Play } from 'lucide-react'
import { useSiteSettings } from '@/contexts/SiteSettingsContext'
import {
  Globe,
  Smartphone,
  Settings,
  Users,
  Cloud,
  TrendingUp,
} from 'lucide-react'

// Icon mapping
const iconMap: Record<string, React.ReactNode> = {
  'globe': <Globe className="h-8 w-8" />,
  'smartphone': <Smartphone className="h-8 w-8" />,
  'settings': <Settings className="h-8 w-8" />,
  'users': <Users className="h-8 w-8" />,
  'cloud': <Cloud className="h-8 w-8" />,
  'trending-up': <TrendingUp className="h-8 w-8" />,
}

interface ServiceDetailProps {
  serviceId: number | null
  onClose: () => void
  primaryColor: string
}

export function ServiceDetail({ serviceId, onClose, primaryColor }: ServiceDetailProps) {
  const { settings } = useSiteSettings()
  const service = settings.services.items.find(s => s.id === serviceId)

  useEffect(() => {
    if (serviceId) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [serviceId])

  if (!service) return null

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Content */}
      <div className="relative min-h-screen">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center bg-gradient-to-b from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900">
          {/* Background Image */}
          {service.image && (
            <div className="absolute inset-0">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/70 to-gray-800"></div>
            </div>
          )}

          <div className="relative z-10 container mx-auto px-6 py-20 text-center">
            {/* Icon */}
            <div 
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl text-white mb-8"
              style={{ backgroundColor: primaryColor }}
            >
              {iconMap[service.icon] || <Globe className="h-8 w-8" />}
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              {service.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              {service.shortDescription}
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg"
                style={{ backgroundColor: primaryColor }}
                onClick={() => {
                  onClose()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Mulai Proyek
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg border-white/30 text-white hover:bg-white hover:text-gray-900"
                onClick={() => {
                  onClose()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Konsultasi Gratis
              </Button>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="bg-white dark:bg-gray-900 py-20">
          <div className="container mx-auto px-6">
            {/* Description */}
            <div className="max-w-4xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Tentang Layanan Ini
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Features Grid */}
            <div className="max-w-6xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">
                Fitur Utama
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {service.features.map((feature, index) => (
                  <div 
                    key={index}
                    className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-shadow"
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <p className="text-gray-900 dark:text-white font-medium">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Section */}
            <div className="max-w-4xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-10 text-center">
                Proses Kerja Kami
              </h2>
              <div className="space-y-6">
                {[
                  { step: '01', title: 'Konsultasi', desc: 'Diskusi kebutuhan dan tujuan proyek Anda' },
                  { step: '02', title: 'Perencanaan', desc: 'Menyusun roadmap dan desain solusi' },
                  { step: '03', title: 'Pengembangan', desc: 'Proses development dengan update berkala' },
                  { step: '04', title: 'Testing', desc: 'Quality assurance dan user acceptance testing' },
                  { step: '05', title: 'Launch', desc: 'Deployment dan training tim Anda' },
                  { step: '06', title: 'Support', desc: 'Maintenance dan dukungan berkelanjutan' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-6 p-6 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <div 
                      className="text-3xl font-bold"
                      style={{ color: primaryColor }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="max-w-4xl mx-auto mb-20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: '100+', label: 'Proyek Selesai' },
                  { value: '98%', label: 'Klien Puas' },
                  { value: '24/7', label: 'Support' },
                  { value: '30+', label: 'Tim Expert' },
                ].map((stat, index) => (
                  <div key={index} className="text-center p-6">
                    <div 
                      className="text-4xl font-bold mb-2"
                      style={{ color: primaryColor }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="max-w-4xl mx-auto text-center">
              <div 
                className="p-10 rounded-3xl"
                style={{ backgroundColor: `${primaryColor}15` }}
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Siap Memulai Proyek {service.title}?
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                  Konsultasikan kebutuhan Anda dengan tim expert kami. Gratis dan tanpa komitmen.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="h-14 px-8"
                    style={{ backgroundColor: primaryColor }}
                    onClick={() => {
                      onClose()
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Hubungi Kami
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8"
                    onClick={onClose}
                  >
                    Kembali ke Layanan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <section className="bg-gray-900 dark:bg-gray-950 py-8">
          <div className="container mx-auto px-6 text-center">
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Kembali ke Beranda
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
