'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Globe,
  Smartphone,
  Settings,
  Users,
  Cloud,
  TrendingUp,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Menu,
  ChevronRight,
  Star,
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Send,
  Lock,
  Sun,
  Moon,
  ExternalLink
} from 'lucide-react'
import { SiteProvider, useSiteSettings } from '@/contexts/SiteSettingsContext'
import { AdminPanel } from '@/components/admin/AdminPanel'
import { ServiceDetail } from '@/components/ServiceDetail'

// Icon mapping
const iconMap: Record<string, React.ReactNode> = {
  'globe': <Globe className="h-6 w-6" />,
  'smartphone': <Smartphone className="h-6 w-6" />,
  'settings': <Settings className="h-6 w-6" />,
  'users': <Users className="h-6 w-6" />,
  'cloud': <Cloud className="h-6 w-6" />,
  'trending-up': <TrendingUp className="h-6 w-6" />,
}

function CompanyProfileContent() {
  const { settings, updateSettings } = useSiteSettings()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [adminClickCount, setAdminClickCount] = useState(0)
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const primaryColor = settings.theme.primaryColor
  const darkMode = settings.theme.darkMode
  const isDarkHero = settings.theme.heroStyle === 'dark'
  const isDarkFooter = settings.theme.footerStyle === 'dark'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleLogoClick = () => {
    setAdminClickCount(prev => {
      if (prev >= 4) {
        setShowAdmin(true)
        return 0
      }
      return prev + 1
    })
  }

  const toggleDarkMode = () => {
    updateSettings({
      theme: { ...settings.theme, darkMode: !darkMode }
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitStatus('success')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const bgColor = darkMode ? 'bg-gray-900' : 'bg-white'
  const textColor = darkMode ? 'text-white' : 'text-gray-900'
  const mutedColor = darkMode ? 'text-gray-300' : 'text-gray-600'
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white'
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200'

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Top Bar */}
      <div className="bg-[#0a1628] text-white/70 text-sm hidden md:block">
        <div className="container mx-auto px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              {settings.email}
            </a>
            <a href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              {settings.phone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            {settings.socialMedia.linkedin && (
              <a href={settings.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {settings.socialMedia.instagram && (
              <a href={settings.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {settings.socialMedia.facebook && (
              <a href={settings.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 ${cardBg} border-b ${borderColor} transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={handleLogoClick} className="flex items-center gap-3 cursor-pointer">
              <div 
                className="h-10 w-10 flex items-center justify-center"
                style={{ backgroundColor: primaryColor }}
              >
                <span className="text-white font-bold text-lg">ND</span>
              </div>
              <div className="text-left">
                <span className={`font-bold text-lg block leading-tight ${textColor}`}>{settings.companyName}</span>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{settings.tagline}</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {settings.navigation.items.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-sm font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} relative group`}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full" style={{ backgroundColor: primaryColor }}></span>
                </button>
              ))}
            </nav>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center gap-3">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                className={`hidden md:flex ${darkMode ? 'text-yellow-400 hover:text-yellow-300' : 'text-gray-600 hover:text-gray-900'}`}
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Button
                onClick={() => scrollToSection('#contact')}
                className="hidden md:flex text-white font-medium"
                style={{ backgroundColor: primaryColor }}
              >
                <span>{settings.navigation.ctaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              {/* Admin Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAdmin(true)}
                className={`hidden lg:flex ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                title="Admin Panel"
              >
                <Lock className="h-5 w-5" />
              </Button>

              {/* Mobile Menu Trigger */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0">
                  <div className="flex flex-col h-full bg-[#0a1628] text-white">
                    <div className="p-6 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 flex items-center justify-center" style={{ backgroundColor: primaryColor }}>
                          <span className="text-white font-bold text-lg">ND</span>
                        </div>
                        <span className="font-bold text-lg">{settings.companyName}</span>
                      </div>
                    </div>
                    <nav className="flex-1 p-6">
                      <ul className="space-y-1">
                        {settings.navigation.items.map((item) => (
                          <li key={item.href}>
                            <button
                              onClick={() => scrollToSection(item.href)}
                              className="w-full flex items-center justify-between py-3 px-4 text-white/70 hover:text-white hover:bg-white/5 transition-colors font-medium"
                            >
                              {item.label}
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </nav>
                    <div className="p-6 border-t border-white/10 space-y-3">
                      <div className="flex gap-2">
                        <Button
                          onClick={toggleDarkMode}
                          variant="outline"
                          className="flex-1 border-white/30 text-white hover:bg-white/10"
                        >
                          {darkMode ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
                          {darkMode ? 'Light' : 'Dark'}
                        </Button>
                        <Button
                          onClick={() => { setMobileMenuOpen(false); setShowAdmin(true); }}
                          variant="outline"
                          className="flex-1 border-white/30 text-white hover:bg-white/10"
                        >
                          <Lock className="h-4 w-4 mr-2" />
                          Admin
                        </Button>
                      </div>
                      <Button
                        onClick={() => scrollToSection('#contact')}
                        className="w-full text-white"
                        style={{ backgroundColor: primaryColor }}
                      >
                        {settings.navigation.ctaText}
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section 
          id="hero" 
          className={`relative min-h-[90vh] flex items-center ${isDarkHero ? 'bg-[#0a1628]' : 'bg-white'}`}
        >
          {settings.hero.backgroundImage && (
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${settings.hero.backgroundImage})` }}
            >
              <div className={`absolute inset-0 ${isDarkHero ? 'bg-[#0a1628]/90' : 'bg-white/95'}`}></div>
            </div>
          )}
          
          <div className="container mx-auto px-6 py-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className={isDarkHero ? 'text-white' : 'text-gray-900'}>
                <div 
                  className={`inline-flex items-center gap-2 px-4 py-2 mb-8 ${isDarkHero ? 'bg-white/10 border border-white/20' : 'bg-gray-100 border border-gray-200'}`}
                >
                  <span className="text-sm font-medium">Established {settings.establishedYear}</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  {settings.hero.title}
                </h1>
                
                <p className={`text-lg sm:text-xl mb-10 max-w-xl leading-relaxed ${isDarkHero ? 'text-white/70' : 'text-gray-600'}`}>
                  {settings.hero.subtitle}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    onClick={() => scrollToSection('#contact')}
                    className="text-white h-14 px-8 text-base font-medium"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <span>{settings.hero.primaryButtonText}</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => scrollToSection('#services')}
                    className={`h-14 px-8 text-base font-medium ${isDarkHero ? 'border-white/30 text-white hover:bg-white hover:text-[#0a1628]' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                  >
                    {settings.hero.secondaryButtonText}
                  </Button>
                </div>
              </div>

              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-6">
                  {settings.hero.stats.map((stat, index) => (
                    <div
                      key={index}
                      className={`p-8 border transition-colors group ${isDarkHero ? 'bg-white/5 border-white/10 hover:border-white/30' : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm'}`}
                    >
                      <div 
                        className="text-4xl font-bold mb-2"
                        style={{ color: primaryColor }}
                      >
                        {stat.value}
                      </div>
                      <div className={isDarkHero ? 'text-white/60 text-sm uppercase tracking-wider' : 'text-gray-500 text-sm uppercase tracking-wider'}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={`py-20 lg:py-28 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                  <span className={`text-sm font-medium uppercase tracking-wider`} style={{ color: primaryColor }}>
                    {settings.about.title}
                  </span>
                </div>
                
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight ${textColor}`}>
                  {settings.about.subtitle}
                </h2>
                
                <div className={`space-y-4 text-lg leading-relaxed mb-8 ${mutedColor}`}>
                  {settings.about.description.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className={`p-6 border-l-4 ${darkMode ? 'bg-gray-800 border-l-primary' : 'bg-gray-50'}`} style={{ borderColor: primaryColor }}>
                    <h3 className={`font-bold text-lg mb-3 ${textColor}`}>Our Vision</h3>
                    <p className={mutedColor}>{settings.about.vision}</p>
                  </div>
                  <div className={`p-6 border-l-4 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`} style={{ borderColor: primaryColor }}>
                    <h3 className={`font-bold text-lg mb-3 ${textColor}`}>Our Mission</h3>
                    <ul className="space-y-2">
                      {settings.about.mission.slice(0, 3).map((item, index) => (
                        <li key={index} className={`flex items-start gap-2 text-sm ${mutedColor}`}>
                          <CheckCircle className="h-4 w-4 mt-0.5 shrink-0" style={{ color: primaryColor }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {settings.about.image && (
                  <div className="relative overflow-hidden rounded-2xl">
                    <img 
                      src={settings.about.image} 
                      alt="About Us" 
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {settings.about.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className={`p-6 ${cardBg} border ${borderColor} hover:shadow-lg transition-all group`}
                    >
                      <div 
                        className="w-12 h-12 flex items-center justify-center mb-4 text-white"
                        style={{ backgroundColor: primaryColor }}
                      >
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <h3 className={`font-bold text-lg mb-2 ${textColor}`}>{highlight.title}</h3>
                      <p className={`text-sm ${mutedColor}`}>{highlight.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className={`py-20 lg:py-28 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                <span className="text-sm font-medium uppercase tracking-wider" style={{ color: primaryColor }}>
                  {settings.services.title}
                </span>
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
              </div>
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${textColor}`}>
                {settings.services.subtitle}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {settings.services.items.map((service) => (
                <div
                  key={service.id}
                  className={`${cardBg} border ${borderColor} hover:shadow-xl transition-all group overflow-hidden cursor-pointer`}
                  onClick={() => setSelectedServiceId(service.id)}
                >
                  {service.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      {service.popular && (
                        <div 
                          className="absolute top-4 right-4 px-3 py-1 text-white text-xs font-medium"
                          style={{ backgroundColor: primaryColor }}
                        >
                          Popular
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div 
                        className="w-14 h-14 flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: primaryColor }}
                      >
                        {iconMap[service.icon] || <Globe className="h-6 w-6" />}
                      </div>
                      <div>
                        <h3 className={`font-bold text-xl ${textColor}`}>{service.title}</h3>
                      </div>
                    </div>
                    
                    <p className={mutedColor}>{service.shortDescription}</p>
                    
                    <button
                      className="mt-4 inline-flex items-center gap-2 font-medium hover:gap-3 transition-all"
                      style={{ color: primaryColor }}
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className={`py-20 lg:py-28 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                  <span className="text-sm font-medium uppercase tracking-wider" style={{ color: primaryColor }}>
                    Why Us
                  </span>
                </div>
                
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight ${textColor}`}>
                  {settings.whyChooseUs.title}
                </h2>
                
                <p className={`${mutedColor} text-lg mb-8`}>
                  {settings.whyChooseUs.subtitle}
                </p>

                <Button
                  onClick={() => scrollToSection('#contact')}
                  className="text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  <span>Get Started</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {settings.whyChooseUs.reasons.map((reason, index) => (
                  <div key={index} className={`flex items-start gap-4 p-6 border ${borderColor} transition-colors group`}>
                    <div 
                      className="w-12 h-12 flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {iconMap[reason.icon] || <CheckCircle className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className={`font-bold mb-2 ${textColor}`}>{reason.title}</h3>
                      <p className={`text-sm ${mutedColor}`}>{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 lg:py-28 bg-[#0a1628]">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                <span className="text-sm font-medium uppercase tracking-wider" style={{ color: primaryColor }}>
                  Testimonials
                </span>
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                {settings.testimonials.title}
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">{settings.testimonials.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {settings.testimonials.items.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="p-8 bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < testimonial.rating ? 'fill-yellow-500 text-yellow-500' : 'text-white/30'}`}
                      />
                    ))}
                  </div>
                  
                  <p className="text-white/80 mb-6 leading-relaxed text-lg italic">
                    &quot;{testimonial.content}&quot;
                  </p>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <div 
                      className="w-12 h-12 flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-bold text-white">{testimonial.name}</div>
                      <div className="text-sm text-white/50">
                        {testimonial.position}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className={`py-16 border-y ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className={`text-lg font-semibold ${textColor}`}>{settings.clients.title}</h2>
              <p className={`text-sm ${mutedColor} mt-1`}>{settings.clients.subtitle}</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {settings.clients.items.map((client, index) => (
                <div
                  key={index}
                  className={`px-8 py-4 border ${borderColor} hover:shadow-sm transition-all`}
                >
                  <span className={`text-sm font-medium ${mutedColor}`}>{client}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className={`py-20 lg:py-28 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                <span className="text-sm font-medium uppercase tracking-wider" style={{ color: primaryColor }}>
                  FAQ
                </span>
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
              </div>
              <h2 className={`text-3xl sm:text-4xl font-bold ${textColor}`}>
                {settings.faq.title}
              </h2>
              <p className={mutedColor}>{settings.faq.subtitle}</p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {settings.faq.items.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className={`border ${cardBg} ${borderColor} px-6`}
                >
                  <AccordionTrigger className={`text-left font-semibold ${textColor} py-5`}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className={mutedColor}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section 
          className="py-24 relative overflow-hidden"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {settings.cta.title}
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
              {settings.cta.subtitle}
            </p>
            <Button
              size="lg"
              onClick={() => scrollToSection('#contact')}
              className="bg-white hover:bg-gray-100 h-14 px-8 font-medium"
              style={{ color: primaryColor }}
            >
              <span>{settings.cta.buttonText}</span>
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={`py-20 lg:py-28 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
                <span className="text-sm font-medium uppercase tracking-wider" style={{ color: primaryColor }}>
                  Contact
                </span>
                <div className="w-10 h-[2px]" style={{ backgroundColor: primaryColor }}></div>
              </div>
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${textColor}`}>
                Hubungi Kami
              </h2>
              <p className={`${mutedColor} max-w-2xl mx-auto`}>Mari diskusikan bagaimana kami dapat membantu bisnis Anda</p>
            </div>

            <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
              <div className="lg:col-span-2 space-y-4">
                {[ 
                  { label: 'Alamat', value: settings.address, icon: <MapPin className="h-5 w-5" /> },
                  { label: 'Email', value: settings.email, icon: <Mail className="h-5 w-5" /> },
                  { label: 'Telepon', value: settings.phone, icon: <Phone className="h-5 w-5" /> },
                  { label: 'WhatsApp', value: settings.whatsapp, icon: <MessageCircle className="h-5 w-5" /> },
                ].map((info, index) => (
                  <div key={index} className={`flex items-start gap-4 p-5 ${cardBg} border ${borderColor} transition-colors`}>
                    <div 
                      className="w-12 h-12 flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <div className={`text-sm ${mutedColor} mb-1`}>{info.label}</div>
                      <div className={`font-medium ${textColor}`}>{info.value}</div>
                    </div>
                  </div>
                ))}

                <div className="pt-6">
                  <h4 className={`font-bold ${textColor} mb-4`}>Follow Us</h4>
                  <div className="flex gap-3">
                    {settings.socialMedia.instagram && (
                      <a href={settings.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center text-white hover:opacity-80 transition-opacity" style={{ backgroundColor: primaryColor }}>
                        <Instagram className="h-5 w-5" />
                      </a>
                    )}
                    {settings.socialMedia.facebook && (
                      <a href={settings.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center text-white hover:opacity-80 transition-opacity" style={{ backgroundColor: primaryColor }}>
                        <Facebook className="h-5 w-5" />
                      </a>
                    )}
                    {settings.socialMedia.twitter && (
                      <a href={settings.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center text-white hover:opacity-80 transition-opacity" style={{ backgroundColor: primaryColor }}>
                        <Twitter className="h-5 w-5" />
                      </a>
                    )}
                    {settings.socialMedia.linkedin && (
                      <a href={settings.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center text-white hover:opacity-80 transition-opacity" style={{ backgroundColor: primaryColor }}>
                        <Linkedin className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className={`${cardBg} p-8 border ${borderColor} shadow-lg`}>
                  <h3 className={`text-2xl font-bold ${textColor} mb-2`}>Kirim Pesan</h3>
                  <p className={`${mutedColor} mb-6`}>Isi form di bawah ini dan tim kami akan menghubungi Anda segera.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={`text-sm font-medium ${textColor} mb-2 block`}>Nama Lengkap *</label>
                        <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Nama Anda" required className="h-12" />
                      </div>
                      <div>
                        <label className={`text-sm font-medium ${textColor} mb-2 block`}>Email *</label>
                        <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="email@contoh.com" required className="h-12" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={`text-sm font-medium ${textColor} mb-2 block`}>No. Telepon</label>
                        <Input name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+62 xxx xxxx xxxx" className="h-12" />
                      </div>
                      <div>
                        <label className={`text-sm font-medium ${textColor} mb-2 block`}>Subjek *</label>
                        <Input name="subject" value={formData.subject} onChange={handleInputChange} placeholder="Subjek pesan" required className="h-12" />
                      </div>
                    </div>
                    <div>
                      <label className={`text-sm font-medium ${textColor} mb-2 block`}>Pesan *</label>
                      <Textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Tuliskan pesan Anda..." rows={5} required className="resize-none" />
                    </div>
                    
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 border border-green-200 text-green-700 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5" />
                        Pesan berhasil dikirim! Tim kami akan segera menghubungi Anda.
                      </div>
                    )}
                    
                    <Button type="submit" className="w-full text-white h-12" style={{ backgroundColor: primaryColor }} disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Mengirim...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Kirim Pesan
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-12 ${isDarkFooter ? 'bg-[#0a1628]' : darkMode ? 'bg-gray-950' : 'bg-gray-900'} text-white`}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="h-10 w-10 flex items-center justify-center"
                  style={{ backgroundColor: primaryColor }}
                >
                  <span className="text-white font-bold text-lg">ND</span>
                </div>
                <span className="font-bold text-xl">{settings.companyName}</span>
              </div>
              <p className="text-white/60 mb-6 max-w-md leading-relaxed">{settings.footer.description}</p>
              <div className="flex gap-3">
                {settings.socialMedia.instagram && (
                  <a href={settings.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                )}
                {settings.socialMedia.facebook && (
                  <a href={settings.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                )}
                {settings.socialMedia.twitter && (
                  <a href={settings.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
                {settings.socialMedia.linkedin && (
                  <a href={settings.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-3">
                {settings.navigation.items.map((item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="h-3 w-3" />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Layanan</h4>
              <ul className="space-y-3">
                {settings.services.items.slice(0, 4).map((service, index) => (
                  <li key={index}>
                    <button
                      onClick={() => setSelectedServiceId(service.id)}
                      className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="h-3 w-3" />
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
              <p>{settings.footer.copyright}</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
                <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Admin Panel */}
      <AdminPanel isOpen={showAdmin} onClose={() => setShowAdmin(false)} />
      
      {/* Service Detail Modal */}
      <ServiceDetail 
        serviceId={selectedServiceId} 
        onClose={() => setSelectedServiceId(null)} 
        primaryColor={primaryColor}
      />
    </div>
  )
}

export default function CompanyProfile() {
  return (
    <SiteProvider>
      <CompanyProfileContent />
    </SiteProvider>
  )
}
