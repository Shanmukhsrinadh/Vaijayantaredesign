import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'wouter'
import { ArrowRight, MapPin, X, Shield, ChevronRight, TrendingUp } from 'lucide-react'
import { useCityContext } from '../lib/cityContext'
import projectsData from '../data/projects.json'
import landsData from '../data/lands.json'
import { resolveAssetPath } from '../lib/appPath'

/* ── City marketing metadata ─────────────────────────────────────────────── */
const CITY_META: Record<string, { tagline: string; badge: string; highlights: string[] }> = {
  visakhapatnam: {
    tagline: 'Upcoming Bhogapuram International Airport & IT corridors',
    badge: '🏆 Top Destination',
    highlights: ['Bhogapuram Zone', 'IT Corridor', 'Coastal Projects'],
  },
  vizianagaram: {
    tagline: 'Rich heritage city with high appreciation potential near NH16',
    badge: '📈 High Growth',
    highlights: ['NH-5 & NH-43', 'Near Airport', 'Emerging Hub'],
  },
  srikakulam: {
    tagline: 'Coastal land opportunities and beach-side investment',
    badge: '🏖️ Coastal Gem',
    highlights: ['Beach Land', 'NH-16 Frontage', 'Growth Corridor'],
  },
  amaravati: {
    tagline: 'Capital city of Andhra Pradesh — strong future appreciation',
    badge: '🏛️ Capital City',
    highlights: ['Capital Region', 'IT Hub', 'Airport Proximity'],
  },
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function getCityEntry(cityId: string) {
  const key = Object.keys(projectsData).find(
    (k) => k.toLowerCase() === cityId.toLowerCase()
  )
  if (!key) return null
  return { key, data: (projectsData as Record<string, any>)[key] }
}

function getProjectsForLocation(cityData: any, locationKey: string | null) {
  const locs = cityData.locations as Record<string, any>
  const keys = locationKey ? [locationKey] : Object.keys(locs)
  const results: any[] = []
  for (const loc of keys) {
    if (!locs[loc]) continue
    Object.values(locs[loc].projects || {}).forEach((p: any) =>
      results.push({ ...p, _location: loc })
    )
  }
  return results
}

function getCityLands(cityId: string) {
  return (landsData as any[]).filter(
    (l) => l.city.toLowerCase() === cityId.toLowerCase()
  )
}

function countTotalProjects(cityData: any) {
  return Object.values(cityData.locations as Record<string, any>).reduce(
    (n: number, loc: any) => n + Object.keys(loc.projects || {}).length,
    0
  )
}

/* ── Component ───────────────────────────────────────────────────────────── */
export default function CityContent() {
  const { selectedCity, setSelectedCity } = useCityContext()
  const [activeLocation, setActiveLocation] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const entry = selectedCity ? getCityEntry(selectedCity) : null
  const cityData = entry?.data ?? null
  const cityKey = entry?.key ?? null

  const locations: string[] = cityData ? Object.keys(cityData.locations) : []
  const effectiveLocation =
    activeLocation && locations.includes(activeLocation)
      ? activeLocation
      : locations[0] ?? null

  const projects = cityData ? getProjectsForLocation(cityData, effectiveLocation) : []
  const lands = selectedCity ? getCityLands(selectedCity) : []

  /* Reset location tab when city changes */
  useEffect(() => {
    setActiveLocation(null)
  }, [selectedCity])

  /* ── Default state ─────────────────────────────────────────────────────── */
  if (!selectedCity || !cityData) {
    return (
      <section
        id="properties"
        className="py-24 bg-gradient-to-b from-gray-50 to-white"
      >
        {/* hidden anchor for "Locations" nav link */}
        <div id="locations" className="sr-only" />
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#800020]/10 rounded-full px-4 py-2 text-[#800020] text-xs font-bold uppercase tracking-widest mb-5">
              <MapPin size={12} /> Our Presence
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#800020] mb-4">
              Explore by City
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Select a location from the hero above to explore tailored projects,
              pricing, and investment highlights for that area.
            </p>
          </div>

          {/* Overview map */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-[480px] max-w-4xl mx-auto">
            <iframe
              title="Our locations across Andhra Pradesh"
              src="https://datawrapper.dwcdn.net/NpwLf/3/"
              scrolling="no"
              frameBorder="0"
              loading="lazy"
              className="w-full h-full border-none"
            />
          </div>

          {/* City pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {Object.entries(CITY_META).map(([id, meta]) => (
              <span
                key={id}
                className="px-5 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-600 shadow-sm"
              >
                {meta.badge}&nbsp;&nbsp;
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const totalProjects = countTotalProjects(cityData)
  const meta = CITY_META[selectedCity]

  /* ── City-selected state ───────────────────────────────────────────────── */
  return (
    <section id="properties" ref={sectionRef}>
      {/* hidden anchor for "Locations" nav link */}
      <div id="locations" className="sr-only" />

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCity}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* ── City Banner ─────────────────────────────────────────────── */}
          <div className="relative overflow-hidden" style={{ minHeight: 300 }}>
            <img
              src={resolveAssetPath(cityData.heroImage)}
              alt={cityData.cityName}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* dark overlay, stronger on left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/92 via-[#0d1b2a]/72 to-[#0d1b2a]/30" />
            {/* subtle warm tint at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/20 via-transparent to-transparent" />

            <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              {/* Left: city info */}
              <div>
                {meta && (
                  <div className="inline-flex items-center gap-2 bg-[#e8c547]/15 border border-[#e8c547]/35 rounded-full px-3 py-1 text-[#e8c547] text-[11px] font-bold uppercase tracking-widest mb-4">
                    {meta.badge}
                  </div>
                )}
                <h2 className="text-5xl md:text-6xl font-black text-white leading-none mb-3">
                  {cityData.cityName}
                </h2>
                {meta && (
                  <p className="text-white/65 text-sm md:text-base max-w-md leading-relaxed">
                    {meta.tagline}
                  </p>
                )}

                {/* Stats row */}
                <div className="flex flex-wrap items-center gap-6 mt-6">
                  <div className="text-white">
                    <div className="text-3xl font-black">{totalProjects}+</div>
                    <div className="text-white/55 text-xs uppercase tracking-widest mt-0.5">
                      Projects
                    </div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div className="text-white">
                    <div className="text-3xl font-black">{locations.length}</div>
                    <div className="text-white/55 text-xs uppercase tracking-widest mt-0.5">
                      Locations
                    </div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div className="text-white flex items-start gap-1.5">
                    <Shield size={18} className="text-[#e8c547] mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-3xl font-black">100%</div>
                      <div className="text-white/55 text-xs uppercase tracking-widest mt-0.5">
                        RERA Approved
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highlight pills */}
                {meta && (
                  <div className="flex flex-wrap gap-2 mt-5">
                    {meta.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-semibold bg-white/10 border border-white/20 text-white/80 px-3 py-1 rounded-full"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: change city button */}
              <button
                onClick={() => setSelectedCity(null)}
                className="self-start flex items-center gap-2 text-white/60 hover:text-white text-sm font-semibold transition-colors border border-white/20 hover:border-white/45 rounded-full px-4 py-2 whitespace-nowrap"
              >
                <X size={14} /> Change City
              </button>
            </div>
          </div>

          {/* ── Location Tabs ────────────────────────────────────────────── */}
          {locations.length > 1 && (
            <div className="bg-white border-b border-gray-100 sticky top-[64px] z-20 shadow-sm">
              <div className="container mx-auto px-6">
                <div className="flex gap-2 overflow-x-auto py-3 no-scrollbar">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setActiveLocation(loc)}
                      className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                        effectiveLocation === loc
                          ? 'bg-[#800020] text-white shadow-md scale-105'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Projects Grid ────────────────────────────────────────────── */}
          <div className="py-16 bg-[#f8f9fa]">
            <div className="container mx-auto px-6">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-[#800020]">
                    {effectiveLocation
                      ? `${effectiveLocation}`
                      : cityData.cityName}{' '}
                    Projects
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    {projects.length} project
                    {projects.length !== 1 ? 's' : ''} available
                  </p>
                </div>
                <Link
                  href={`/city/${selectedCity}`}
                  className="hidden sm:flex items-center gap-1.5 text-[#800020] text-sm font-bold hover:gap-2.5 transition-all"
                >
                  Full city page <ChevronRight size={15} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {projects.map((proj, i) => (
                    <motion.div
                      key={proj.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ delay: i * 0.06, duration: 0.28 }}
                    >
                      <Link href={`/city/${selectedCity}`}>
                        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100/80 hover:-translate-y-1">
                          {/* Image */}
                          <div className="relative h-52 overflow-hidden bg-gray-100">
                            <img
                              src={resolveAssetPath(proj.heroImage)}
                              alt={proj.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                            {/* Price badge bottom-right */}
                            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-between">
                              <span className="text-white text-xs font-semibold opacity-90">
                                {proj._location}
                              </span>
                              <span className="bg-[#800020] text-white text-xs font-black px-2.5 py-1 rounded-full">
                                {proj.pricing?.basePrice}/sq.yd
                              </span>
                            </div>
                            {/* priceBadge top-left */}
                            {proj.pricing?.priceBadge && (
                              <div className="absolute top-3 left-3">
                                <span className="bg-white/95 text-[#800020] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                                  {proj.pricing.priceBadge}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Body */}
                          <div className="p-5">
                            <h4 className="font-black text-gray-900 text-[17px] leading-snug mb-1">
                              {proj.title}
                            </h4>
                            <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed mb-4">
                              {proj.shortTagline}
                            </p>

                            {/* Trust signals + CTA */}
                            <div className="flex items-center justify-between">
                              <div className="flex gap-1.5 flex-wrap">
                                {proj.trustSignals?.reraApproved && (
                                  <span className="text-[10px] font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-md">
                                    RERA ✓
                                  </span>
                                )}
                                {proj.trustSignals?.bankLoanAvailable && (
                                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                                    Bank Loan ✓
                                  </span>
                                )}
                              </div>
                              <span className="text-[#800020] font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                Explore <ArrowRight size={13} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Mobile full-page link */}
              <div className="mt-8 sm:hidden">
                <Link href={`/city/${selectedCity}`}>
                  <button className="w-full py-4 border-2 border-[#800020] text-[#800020] rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#800020] hover:text-white transition-all">
                    View All {cityData.cityName} Projects <ChevronRight size={16} />
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* ── Open Lands (Srikakulam) ──────────────────────────────────── */}
          {lands.length > 0 && (
            <div className="py-12 bg-white border-t border-gray-100">
              <div className="container mx-auto px-6">
                <h3 className="text-2xl font-black text-[#800020] mb-8 flex items-center gap-2">
                  <TrendingUp size={22} /> Open Land Investments
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {lands.map((land, i) => (
                    <motion.div
                      key={land.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <Link href={`/city/${selectedCity}`}>
                        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer hover:-translate-y-1">
                          <div className="relative h-48 overflow-hidden bg-gray-100">
                            <img
                              src={resolveAssetPath(land.heroImage)}
                              alt={land.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                            />
                            <div className="absolute top-3 left-3">
                              <span className="bg-[#e8c547] text-[#800020] text-[10px] font-black px-2.5 py-1 rounded-full">
                                Open Land
                              </span>
                            </div>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
                              <MapPin size={10} /> {land.location}, {land.city}
                            </div>
                            <h4 className="font-black text-gray-900 text-lg mb-1">{land.name}</h4>
                            <p className="text-gray-400 text-sm line-clamp-2 mb-4">{land.shortTagline}</p>
                            <div className="flex items-center justify-between">
                              <span className="font-black text-[#800020]">{land.price}</span>
                              <span className="text-[#800020] font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                Explore <ArrowRight size={13} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Map + Key Highlights ─────────────────────────────────────── */}
          <div className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6">
              <div className="mb-8">
                <h3 className="text-3xl font-black text-[#800020]">
                  Why {cityData.cityName}?
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Key investment drivers for this region
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Map */}
                <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-[380px]">
                  <iframe
                    title={`${cityData.cityName} investment map`}
                    src={cityData.mapUrl}
                    scrolling="no"
                    frameBorder="0"
                    loading="lazy"
                    className="w-full h-full border-none"
                  />
                </div>

                {/* Highlights + CTA */}
                <div className="flex flex-col gap-3">
                  {(cityData.keyHighlights as string[]).map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 + 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#800020]/20 transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#800020] text-white rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{h}</p>
                    </motion.div>
                  ))}

                  <Link href={`/city/${selectedCity}`}>
                    <button className="w-full mt-3 py-4 bg-[#800020] text-white rounded-xl font-bold hover:bg-[#e8c547] hover:text-[#800020] transition-all shadow-sm flex items-center justify-center gap-2 group">
                      Explore All {cityData.cityName} Projects
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
