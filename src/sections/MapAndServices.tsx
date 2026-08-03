import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Map, Building2, Trees, Landmark, ArrowUpRight } from 'lucide-react'

const SERVICES = [
  {
    icon: Map,
    title: 'Premium Plots',
    description: 'Strategically located RERA-approved residential plots with clear titles.',
  },
  {
    icon: Building2,
    title: 'Luxury Flats',
    description: 'Modern apartments in thoughtfully designed communities with world-class amenities.',
  },
  {
    icon: Trees,
    title: 'Farm Lands',
    description: 'Fertile agricultural land ideal for farm retreats and long-term appreciation.',
  },
  {
    icon: Landmark,
    title: 'Commercial Spaces',
    description: 'Prime commercial plots for offices, retail, and businesses in high-growth corridors.',
  },
]

const STATS = [
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Plots Sold' },
  { value: '4', label: 'Prime Cities' },
  { value: '100%', label: 'RERA Approved' },
]

export default function MapAndServices() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <section 
      ref={ref} 
      className="h-screen w-full bg-white text-zinc-800 font-sans border-t border-zinc-100 px-6 lg:px-12 py-4 lg:py-6 flex flex-col justify-between overflow-hidden box-border"
    >
      <div className="max-w-[1280px] w-full mx-auto h-full flex flex-col justify-between min-h-0">

        {/* ── MAIN CONTENT (Top Grid) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center flex-1 min-h-0 my-auto">

          {/* ── LEFT COLUMN: Title, Lowered Map Frame & Description ── */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full max-h-[82vh] min-h-0 py-14">

            {/* Title & Badge */}
            <div className="space-y-1.5 flex-shrink-0 z-10">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-[10px] font-semibold text-zinc-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#800020]" />
                VMRDA & RERA Approved
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-zinc-900 leading-tight">
                Built for Every <span className="text-[#800020]">Investment Goal</span>
              </h2>
            </div>

            {/* Map Wrapper */}
            <div className="w-full flex-1 relative my-1 overflow-hidden rounded-xl flex flex-col items-center justify-center min-h-0 translate-y-8 lg:translate-y-12">
              {inView && (
                <div className="relative w-full h-[440px] overflow-hidden">
                  <iframe
                    title="Vaijayanta locations across Andhra Pradesh"
                    src="https://datawrapper.dwcdn.net/NpwLf/3/"
                    scrolling="no"
                    frameBorder="0"
                    loading="lazy"
                    className="w-full h-[118%] object-contain border-none mix-blend-multiply transform -translate-y-2 pointer-events-auto"
                  />

                  {/* Solid white mask to forcefully cover any lingering attribution line at the bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-white z-30 pointer-events-none" />
                </div>
              )}
            </div>

            {/* Description Text */}
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-lg flex-shrink-0 pt-2 z-10">
              From Srikakulam's coastal plains to Amaravati's capital corridors — our strategic developments target the state's highest-appreciation zones.
            </p>
          </div>

          {/* ── RIGHT COLUMN: Service Cards ── */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-2.5 sm:gap-3 h-full max-h-[82vh]">
            {SERVICES.map((s, index) => {
              const isCommercial = index === 3
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`group flex items-start gap-4 p-3.5 sm:p-4 rounded-xl border transition-all duration-300 ease-out cursor-pointer relative ${
                    isCommercial
                      ? 'bg-zinc-50 hover:bg-white border-zinc-200/60 hover:shadow-lg hover:shadow-zinc-200/50'
                      : 'bg-white hover:bg-zinc-50/80 border-transparent hover:border-zinc-200/50'
                  }`}
                >
                  {/* Icon */}
                  <div className={`p-2.5 rounded-lg flex-shrink-0 flex items-center justify-center ${
                    isCommercial
                      ? 'bg-[#800020]/10 text-[#800020]'
                      : 'bg-zinc-100 text-zinc-700 group-hover:bg-[#800020]/10 group-hover:text-[#800020]'
                  } transition-colors duration-300`}>
                    <s.icon size={18} strokeWidth={1.5} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 pr-6">
                    <h3 className="text-sm font-semibold text-zinc-900 mb-0.5">
                      {s.title}
                    </h3>
                    <p className="text-xs text-zinc-500 leading-normal font-normal">
                      {s.description}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  {isCommercial && (
                    <ArrowUpRight
                      size={16}
                      className="absolute top-4 right-4 text-zinc-400 group-hover:text-[#800020] transition-colors"
                    />
                  )}
                </motion.div>
              )
            })}
          </div>

        </div>

        {/* ── BOTTOM: Full-Width Centered Achievements Bar ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-0 pb-20 border-t border-zinc-100 flex-shrink-0">
          {STATS.map((s) => (
            <div key={s.label} className="text-center space-y-0.5">
              {/* Changed font from font-serif to Poppins via inline font-family / Tailwind font utility */}
              <div 
                className="text-2xl sm:text-3xl font-bold text-[#800020]" 
                style={{ fontFamily: `'Poppins', sans-serif` }}
              >
                {s.value}
              </div>
              <div className="text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}