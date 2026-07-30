import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Map, Building2, Trees, Landmark } from 'lucide-react'

const SERVICES = [
  {
    icon: Map,
    title: 'Premium Plots',
    description: 'Strategically located RERA-approved residential plots with clear titles and excellent connectivity.',
  },
  {
    icon: Building2,
    title: 'Luxury Flats',
    description: 'Modern apartments in thoughtfully designed communities with world-class amenities and finishes.',
  },
  {
    icon: Trees,
    title: 'Farm Lands',
    description: 'Fertile agricultural land ideal for farm retreats, agri-investment, or long-term appreciation.',
  },
  {
    icon: Landmark,
    title: 'Commercial Spaces',
    description: 'Prime commercial plots for offices, retail, and businesses in high-growth economic corridors.',
  },
]

const STATS = [
  { value: '15+', label: 'Years' },
  { value: '500+', label: 'Plots Sold' },
  { value: '4', label: 'Cities' },
  { value: '100%', label: 'RERA' },
]

export default function MapAndServices() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '180px 0px' })

  return (
    <section
      ref={ref}
      id="services"
      className="py-24 bg-white overflow-hidden border-t border-gray-100"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* ── LEFT: Map ─────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 bg-[#800020]/10 rounded-full px-4 py-2 text-[#800020] text-xs font-bold uppercase tracking-widest mb-5">
              <MapPin size={12} /> Our Footprint
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
              Spreading Across<br />
              <span className="text-[#800020]">Andhra Pradesh</span>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed max-w-sm mb-8">
              From Srikakulam's coastal plains to Amaravati's capital corridors — our projects span the state's fastest-growing investment zones.
            </p>

            <div
              className="rounded-2xl overflow-hidden border border-gray-100 shadow-md"
              style={{ height: 420 }}
            >
              {inView && (
                <iframe
                  title="Vaijayanta locations across Andhra Pradesh"
                  src="https://datawrapper.dwcdn.net/NpwLf/3/"
                  scrolling="no"
                  frameBorder="0"
                  loading="lazy"
                  className="w-full h-full border-none"
                />
              )}
            </div>
          </motion.div>

          {/* ── RIGHT: Services ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#e8c547]/25 rounded-full px-4 py-2 text-[#800020] text-xs font-bold uppercase tracking-widest mb-5">
              What We Offer
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
              Built for Every<br />
              <span className="text-[#800020]">Investment Goal</span>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed max-w-sm mb-10">
              Four property types, each handpicked for appreciation potential, lifestyle value, and transparent ownership.
            </p>

            {/* Service rows */}
            <div className="divide-y divide-gray-100">
              {SERVICES.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.38, delay: 0.18 + i * 0.08 }}
                  className="flex items-start gap-5 py-5 group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#800020]/8 group-hover:bg-[#800020] transition-colors duration-200">
                    <s.icon
                      size={21}
                      className="text-[#800020] group-hover:text-white transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-[17px] mb-1">{s.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-100">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-black text-[#800020]">{s.value}</div>
                  <div className="text-xs text-gray-400 font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
