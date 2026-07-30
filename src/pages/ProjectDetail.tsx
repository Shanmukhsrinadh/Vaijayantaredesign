import { useEffect, useState, useRef } from 'react'
import { useRoute, Link } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, CheckCircle2, MapPin, Phone, MessageCircle,
  Download, Ruler, TrendingUp, Shield, Zap, ChevronRight, X,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import projectsData from '../data/projects.json'
import { resolveAssetPath } from '../lib/appPath'

/* ── Build a flat project index from the nested JSON ─────────────────────── */
const buildIndex = () => {
  const map: Record<string, any> = {}
  for (const [cityKey, cityData] of Object.entries(projectsData as Record<string, any>)) {
    for (const [locKey, locData] of Object.entries((cityData.locations || {}) as Record<string, any>)) {
      for (const proj of Object.values((locData.projects || {}) as Record<string, any>)) {
        const p = proj as any
        map[p.id] = { ...p, _city: cityData.cityName, _cityId: cityKey.toLowerCase(), _location: locKey }
        // also index by slug for flexibility
        if (p.slug) map[p.slug] = map[p.id]
      }
    }
  }
  return map
}
const PROJECT_INDEX = buildIndex()

/* ── Component ───────────────────────────────────────────────────────────── */
export default function ProjectDetail() {
  const [, params] = useRoute('/project/:projectId')
  const project = params?.projectId ? PROJECT_INDEX[params.projectId] : null

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [heroIndex, setHeroIndex] = useState(0)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }, [params?.projectId])

  useEffect(() => {
    if (project?.pricing?.availablePlotSizes?.[0]) {
      setSelectedSize(project.pricing.availablePlotSizes[0])
    }
    setHeroIndex(0)
  }, [project])

  /* ── Not found ── */
  if (!project) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-[#800020]/10 flex items-center justify-center">
            <MapPin size={32} className="text-[#800020]" />
          </div>
          <h1 className="text-3xl font-black text-gray-900">Project Not Found</h1>
          <p className="text-gray-400 max-w-sm">The project you're looking for doesn't exist or may have been moved.</p>
          <Link href="/">
            <button className="flex items-center gap-2 px-6 py-3 bg-[#800020] text-white rounded-full font-bold hover:bg-[#6b001a] transition-colors">
              <ArrowLeft size={16} /> Back to Home
            </button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const allImages = [
    resolveAssetPath(project.heroImage),
    ...(project.gallery || []).map(resolveAssetPath),
  ].filter(Boolean) as string[]

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${project.title}${selectedSize ? ` (${selectedSize})` : ''} in ${project._location}, ${project._city}. Please share more details.`
  )
  const whatsappUrl = `https://wa.me/${project.leadGen?.whatsappNumber || '9550563283'}?text=${whatsappMsg}`

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <div className="relative mt-[64px]" style={{ height: '72vh', minHeight: 520 }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={heroIndex}
            src={allImages[heroIndex]}
            alt={project.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/92 via-[#0d1b2a]/35 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/40 to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-0 right-0">
          <div className="container mx-auto px-6">
            <Link href="/">
              <button className="inline-flex items-center gap-2 text-white/75 hover:text-white text-sm font-semibold transition-colors bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <ArrowLeft size={14} /> Back to Home
              </button>
            </Link>
          </div>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-6 pb-10">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div>
                  {project.pricing?.priceBadge && (
                    <div className="inline-flex items-center gap-2 bg-[#e8c547]/20 border border-[#e8c547]/40 rounded-full px-3 py-1 text-[#e8c547] text-xs font-bold mb-4">
                      {project.pricing.priceBadge}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-white/55 text-sm mb-2">
                    <MapPin size={12} />
                    {project._location} · {project._city}
                  </div>
                  <h1 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight mb-3">
                    {project.title}
                  </h1>
                  <p className="text-white/65 text-base max-w-lg leading-relaxed">
                    {project.shortTagline}
                  </p>
                </div>

                {/* Price callout */}
                <div className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-5 text-right min-w-[160px]">
                  <div className="text-white/55 text-[10px] uppercase tracking-widest mb-1">Starting from</div>
                  <div className="text-3xl font-black text-white leading-none">{project.pricing?.basePrice}</div>
                  <div className="text-white/50 text-xs mt-1">per sq. yard</div>
                  {project.pricing?.emiAvailable && (
                    <div className="mt-2 text-[10px] font-bold text-[#e8c547] bg-[#e8c547]/15 rounded-full px-2 py-0.5 inline-block">
                      EMI Available
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── GALLERY STRIP ─────────────────────────────────────────────────── */}
      {allImages.length > 1 && (
        <div className="bg-[#0d1b2a] px-4 py-3">
          <div ref={galleryRef} className="flex gap-2.5 overflow-x-auto max-w-7xl mx-auto" style={{ scrollbarWidth: 'none' }}>
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className={`flex-shrink-0 h-[72px] w-[108px] rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                  heroIndex === i
                    ? 'border-[#e8c547] opacity-100 scale-105'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── TRUST BAR ─────────────────────────────────────────────────────── */}
      <div className="border-b border-gray-100 bg-gray-50/60">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.trustSignals?.reraApproved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                <Shield size={11} /> RERA Approved
              </span>
            )}
            {project.trustSignals?.bankLoanAvailable && (
              <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full">
                Bank Loan Available
              </span>
            )}
            {(project.trustSignals?.approvals || []).map((a: string) => (
              <span key={a} className="text-xs font-semibold text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-full">
                {a}
              </span>
            ))}
            {project.leadGen?.urgencyTag && (
              <span className="ml-auto text-xs font-bold text-[#800020]">{project.leadGen.urgencyTag}</span>
            )}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 items-start">

          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div className="space-y-14 min-w-0">

            {/* Quick stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: TrendingUp, label: '5-Year Return', value: project.pricing?.estimatedReturn5Years || '—' },
                { icon: Zap, label: 'Appreciation', value: project.pricing?.appreciationPotential || 'High' },
                { icon: Ruler, label: 'Plot Options', value: `${(project.pricing?.availablePlotSizes || []).length} sizes` },
                { icon: Shield, label: 'RERA Status', value: project.trustSignals?.reraApproved ? 'Approved ✓' : 'Verified' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-gray-50 rounded-2xl p-5 border border-gray-100"
                >
                  <div className="w-8 h-8 bg-[#800020]/10 rounded-lg flex items-center justify-center mb-3">
                    <stat.icon size={15} className="text-[#800020]" />
                  </div>
                  <div className="font-black text-gray-900 text-lg leading-none">{stat.value}</div>
                  <div className="text-[11px] text-gray-400 mt-1 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4">About This Project</h2>
              <p className="text-gray-500 leading-relaxed text-[15px]">{project.description}</p>
            </div>

            {/* Why Invest */}
            {(project.investmentHooks?.whyInvest?.length ?? 0) > 0 && (
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6">Why Invest Here?</h2>
                <div className="space-y-2.5">
                  {(project.investmentHooks.whyInvest as string[]).map((point, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#800020]/20 transition-colors"
                    >
                      <CheckCircle2 size={16} className="text-[#e8c547] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-sm leading-relaxed">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Amenities */}
            {(project.amenities?.length ?? 0) > 0 && (
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-5">Amenities & Features</h2>
                <div className="flex flex-wrap gap-2.5">
                  {(project.amenities as string[]).map((a) => (
                    <span
                      key={a}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-[13px] font-semibold text-gray-700 hover:border-[#800020]/30 hover:text-[#800020] transition-colors cursor-default"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Connectivity */}
            {(project.locationConnectivity?.distanceHighlights?.length ?? 0) > 0 && (
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6">Location & Connectivity</h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {(project.locationConnectivity.distanceHighlights as { label: string; value: string }[]).map((d) => (
                    <div
                      key={d.label}
                      className="bg-[#800020] text-white rounded-2xl p-4 text-center"
                    >
                      <div className="text-2xl font-black leading-none">{d.value}</div>
                      <div className="text-white/65 text-xs mt-1.5 font-medium">{d.label}</div>
                    </div>
                  ))}
                </div>

                {project.locationConnectivity.mapEmbedUrl && (
                  <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-72">
                    <iframe
                      title={`${project.title} location map`}
                      src={project.locationConnectivity.mapEmbedUrl}
                      className="w-full h-full border-none"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Growth drivers */}
            {(project.investmentHooks?.growthDrivers?.length ?? 0) > 0 && (
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-5">Growth Drivers</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(project.investmentHooks.growthDrivers as string[]).map((d, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 p-5 rounded-2xl bg-[#800020]/4 border border-[#800020]/10"
                    >
                      <ChevronRight size={16} className="text-[#800020] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm font-medium leading-relaxed">{d}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN: Pricing card ──────────────────────────────── */}
          <div className="lg:sticky lg:top-28 space-y-4">

            {/* Main pricing card */}
            <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-xl overflow-hidden">

              {/* Card header — maroon */}
              <div className="bg-[#800020] px-6 py-6">
                {project.leadGen?.urgencyTag && (
                  <div className="text-[#e8c547] text-xs font-black mb-3 tracking-wide">
                    {project.leadGen.urgencyTag}
                  </div>
                )}
                <div className="text-white/55 text-[10px] uppercase tracking-widest mb-1">Starting from</div>
                <div className="text-4xl font-black text-white leading-none">{project.pricing?.basePrice}</div>
                <div className="text-white/50 text-sm mt-1">
                  per sq. yard
                  {project.pricing?.emiAvailable ? ' · EMI available' : ''}
                </div>
              </div>

              {/* Card body */}
              <div className="px-6 py-6">

                {/* Plot size selector */}
                {(project.pricing?.availablePlotSizes?.length ?? 0) > 0 && (
                  <div className="mb-6">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                      Choose Plot Size
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(project.pricing.availablePlotSizes as string[]).map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all duration-150 ${
                            selectedSize === size
                              ? 'bg-[#800020] border-[#800020] text-white shadow-md'
                              : 'border-gray-200 text-gray-600 hover:border-[#800020]/40 hover:text-[#800020]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Limited offer */}
                {project.pricing?.limitedOfferText && (
                  <div className="bg-[#e8c547]/15 border border-[#e8c547]/40 rounded-xl px-4 py-3 mb-5">
                    <p className="text-[#800020] text-sm font-bold leading-snug">
                      {project.pricing.limitedOfferText}
                    </p>
                  </div>
                )}

                {/* CTA buttons */}
                <div className="space-y-3">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                    <button className="w-full py-3.5 bg-[#800020] text-white rounded-xl font-bold hover:bg-[#6b001a] transition-colors flex items-center justify-center gap-2 text-[15px]">
                      <Phone size={16} />
                      {project.leadGen?.ctaPrimaryText || 'Book Free Site Visit'}
                    </button>
                  </a>

                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                    <button className="w-full py-3.5 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#1da851] transition-colors flex items-center justify-center gap-2 text-[15px]">
                      <MessageCircle size={16} />
                      WhatsApp Now
                    </button>
                  </a>

                  {project.brochureUrl && (
                    <a href={project.brochureUrl} target="_blank" rel="noopener noreferrer" className="block">
                      <button className="w-full py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-[#800020] hover:text-[#800020] transition-colors flex items-center justify-center gap-2 text-[14px]">
                        <Download size={14} />
                        Download Brochure
                      </button>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Approvals mini-card */}
            {(project.trustSignals?.approvals?.length ?? 0) > 0 && (
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                  Approvals & Certifications
                </div>
                <div className="space-y-2">
                  {(project.trustSignals.approvals as string[]).map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      </div>
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* View all from city */}
            <Link href={`/city/${project._cityId}`}>
              <button className="w-full py-3 text-[#800020] border border-[#800020]/20 rounded-xl text-sm font-semibold hover:bg-[#800020]/5 transition-colors flex items-center justify-center gap-2">
                View all {project._city} projects
                <ChevronRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── LIGHTBOX ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/92 z-[200] flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
            <img
              src={lightbox}
              alt=""
              className="max-h-full max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
