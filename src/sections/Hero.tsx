import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { resolveAssetPath } from '../lib/appPath'
import { useLocation } from 'wouter'
import { X, ArrowRight, MapPin, Ruler, Compass, Milestone } from 'lucide-react'
import { useCityContext, CityId } from '../lib/cityContext'

const LOCATION_CARDS = [
  {
    id: 'visakhapatnam',
    title: 'Visakhapatnam',
    image: 'https://i.pinimg.com/736x/62/fe/ca/62feca9b615b4eb301797196304200c7.jpg',
    href: '/city/visakhapatnam',
  },
  {
    id: 'vizianagaram',
    title: 'Vizianagaram',
    image: 'https://i.pinimg.com/736x/02/9c/64/029c640f16b3dea8e9cf41769d1afdd7.jpg',
    href: '/city/vizianagaram',
  },
  {
    id: 'srikakulam',
    title: 'Srikakulam',
    image: 'https://i.pinimg.com/736x/f8/d5/e3/f8d5e3141c75d35904afa33d95702d0c.jpg',
    href: '/city/Srikakulam',
  },
  {
    id: 'amaravati',
    title: 'Amaravati',
    image: 'https://i.pinimg.com/1200x/45/a6/64/45a664bb07d2ec47774115bea471a5d2.jpg',
    href: '/city/Amaravati',
  },
]

/* ─────────────────────────────────────────────────────────────────────────
   ALL PROJECT PINS
───────────────────────────────────────────────────────────────────────── */
const PINS = [
  // ── Vizianagaram – Raghumanda ─────────────────────────────────────────
  {
    id: 'true-empire-deluxe-raghumanda',
    title: 'True Empire Deluxe',
    tagline: 'Premium Residential Gated Community with Luxury Amenities',
    location: 'Raghumanda', city: 'Vizianagaram', cityId: 'vizianagaram',
    heroImage: '/projects/img/vzm/true empire deluxe/img1.webp',
    coords: [83.421657, 18.059830] as [number, number],
    size: '200 sq.yds', facing: 'East Facing', roadWidth: '30ft Road',
    price: '₹16,50,000', originalPrice: '₹19,00,000',
  },
  {
    id: 'true-empire-commercial-raghumanda',
    title: 'True Empire Commercial',
    tagline: 'Prime Commercial Plots in High-Traffic Zone',
    location: 'Raghumanda', city: 'Vizianagaram', cityId: 'vizianagaram',
    heroImage: '/projects/img/vzm/true empire commercial block/img1.webp',
    coords: [83.423000, 18.061000] as [number, number],
    size: '150 sq.yds', facing: 'Main Road', roadWidth: '40ft Road',
    price: '₹28,00,000', originalPrice: '₹31,50,000',
  },
  // ── Visakhapatnam – Bhogapuram ────────────────────────────────────────
  {
    id: 'aero-square-bhogapuram',
    title: 'Aero Square',
    tagline: 'Premium Gated Community near International Airport',
    location: 'Bhogapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Aero city/img1.webp',
    coords: [83.495200, 18.055600] as [number, number],
    size: '220 sq.yds', facing: 'East Facing', roadWidth: '33ft Road',
    price: '₹18,00,000', originalPrice: '₹21,50,000',
  },
  {
    id: 'aero-destiny-bhogapuram',
    title: 'Aero Destiny',
    tagline: 'VMRDA & RERA Approved Plots Near Airport',
    location: 'Bhogapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Aero destiny/img1.webp',
    coords: [83.484600, 18.035600] as [number, number],
    size: '180 sq.yds', facing: 'North Facing', roadWidth: '30ft Road',
    price: '₹15,25,000', originalPrice: '₹17,00,000',
  },
  {
    id: 'aero-city-bhogapuram',
    title: 'Aero City',
    tagline: 'Luxurious Villa Plots near Greenfield International Airport',
    location: 'Bhogapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Aero city/img1.webp',
    coords: [83.497000, 18.054500] as [number, number],
    size: '240 sq.yds', facing: 'East Facing', roadWidth: '40ft Road',
    price: '₹22,75,000', originalPrice: '₹25,00,000',
  },
  {
    id: 'kohinoor-gateway-bhogapuram',
    title: 'Kohinoor Gateway',
    tagline: 'Premium Residential & Commercial Plots near Bhogapuram Airport',
    location: 'Bhogapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Kohinoor gateway/img1.webp',
    coords: [83.493500, 18.056800] as [number, number],
    size: '200 sq.yds', facing: 'West Facing', roadWidth: '30ft Road',
    price: '₹17,20,000', originalPrice: '₹19,50,000',
  },
  {
    id: 'aero-hub-bhogapuram',
    title: 'Aero Hub',
    tagline: 'VMRDA & RERA Approved Plots in Aerotropolis Zone',
    location: 'Bhogapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Aero hub/img1.webp',
    coords: [83.496500, 18.057500] as [number, number],
    size: '165 sq.yds', facing: 'South Facing', roadWidth: '24ft Road',
    price: '₹13,90,000', originalPrice: '₹15,50,000',
  },
  // ── Visakhapatnam – Anandapuram ───────────────────────────────────────
  {
    id: 'true-capital-anandapuram',
    title: 'True Capital',
    tagline: 'Premium VMRDA & RERA Approved Plots in Anandapuram',
    location: 'Anandapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/True capital/img1.webp',
    coords: [83.368365, 17.951445] as [number, number],
    size: '210 sq.yds', facing: 'East Facing', roadWidth: '30ft Road',
    price: '₹19,40,000', originalPrice: '₹22,00,000',
  },
  // ── Visakhapatnam – Kothavalasa ───────────────────────────────────────
  {
    id: 'kohinoor-hills-kothavalasa',
    title: 'Kohinoor Hills',
    tagline: 'Premium VMRDA-Approved Gated Plots in Kothavalasa',
    location: 'Kothavalasa', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/kohinoor hills/img1.webp',
    coords: [83.208504, 17.918828] as [number, number],
    size: '190 sq.yds', facing: 'North Facing', roadWidth: '24ft Road',
    price: '₹11,75,000', originalPrice: '₹13,25,000',
  },
  // ── Visakhapatnam – Atchutapuram ──────────────────────────────────────
  {
    id: 'true-prime-commercial-atchutapuram',
    title: 'True Prime Commercial',
    tagline: 'Premium Commercial Plots in Atchutapuram – South Vizag',
    location: 'Atchutapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/Truecommercialprime/img1.webp',
    coords: [83.054000, 17.671300] as [number, number],
    size: '150 sq.yds', facing: 'Main Road', roadWidth: '40ft Road',
    price: '₹24,50,000', originalPrice: '₹27,00,000',
  },
  {
    id: 'kohinoor-prime-atchutapuram',
    title: 'Kohinoor Prime',
    tagline: 'Premium Residential Plots in Atchutapuram – South Vizag',
    location: 'Atchutapuram', city: 'Visakhapatnam', cityId: 'visakhapatnam',
    heroImage: '/projects/img/vsp/kohinoor hills/img1.webp',
    coords: [83.055800, 17.669800] as [number, number],
    size: '200 sq.yds', facing: 'East Facing', roadWidth: '30ft Road',
    price: '₹14,60,000', originalPrice: '₹16,25,000',
  },
  // ── Srikakulam – Cheepurupalli ────────────────────────────────────────
  {
    id: 'true-gold-cheepurupalli',
    title: 'True Gold',
    tagline: 'Affordable Plotted Development in Cheepurupalli',
    location: 'Cheepurupalli', city: 'Srikakulam', cityId: 'srikakulam',
    heroImage: '/projects/img/sklm/true gold@chipurupalli/img1.webp',
    coords: [83.640163, 18.281729] as [number, number],
    size: '175 sq.yds', facing: 'North Facing', roadWidth: '24ft Road',
    price: '₹8,90,000', originalPrice: '₹10,00,000',
  },
  // ── Amaravati ─────────────────────────────────────────────────────────
  {
    id: 'beverly-hills-kaza-junction',
    title: 'Beverly Hills',
    tagline: 'Prime Residential Plots at Kaza Junction, Amaravati',
    location: 'Kaza Junction', city: 'Amaravati', cityId: 'amaravati',
    heroImage: '/projects/img/amaravathi/beverly hills/img3.webp',
    coords: [80.501000, 16.541000] as [number, number],
    size: '230 sq.yds', facing: 'East Facing', roadWidth: '33ft Road',
    price: '₹20,80,000', originalPrice: '₹23,50,000',
  },
  {
    id: 'capital-west-kondapavuluru',
    title: 'Capital West',
    tagline: 'Premium Residential Plots in Amaravati Capital Region',
    location: 'Kondapavuluru', city: 'Amaravati', cityId: 'amaravati',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
    coords: [80.582400, 16.491300] as [number, number],
    size: '205 sq.yds', facing: 'West Facing', roadWidth: '30ft Road',
    price: '₹17,90,000', originalPrice: '₹20,00,000',
  },
] as const

type PinData = (typeof PINS)[number]
const FEATURED_ID = 'aero-square-bhogapuram'

export default function Hero() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef       = useRef<maplibregl.Map | null>(null)
  const [active, setActive] = useState<PinData | null>(
    PINS.find((p) => p.id === FEATURED_ID) ?? null
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [, navigate] = useLocation()
  const { setSelectedCity } = useCityContext()

  const handleLocationSelect = (cityId: string) => {
    setSelectedCity(cityId as CityId)
    setTimeout(() => {
      const el = document.getElementById('properties')
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 72
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }, 60)
  }

  const filteredProjects = searchQuery.trim()
    ? PINS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return
    if (!document.createElement('canvas').getContext('webgl2')) return

    let map: maplibregl.Map
    try {
      map = new maplibregl.Map({
        container: mapContainer.current,
        style: 'https://tiles.openfreemap.org/styles/positron',
        center: [82.76, 17.6],
        zoom: 9.36,
        attributionControl: false,
        scrollZoom: false,
        boxZoom: false,
        dragRotate: false,
        touchZoomRotate: true,
        dragPan: true,
        fadeDuration: 0,
        antialias: true,
        preserveDrawingBuffer: true,
        pixelRatio: window.devicePixelRatio || 2,
      })
    } catch { return }

    mapRef.current = map

    const container = mapContainer.current
    const preventScrollTrap = (e: WheelEvent) => {
      e.stopPropagation()
    }
    container.addEventListener('wheel', preventScrollTrap, { capture: true })

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      'top-right'
    )

    const ro = new ResizeObserver(() => mapRef.current?.resize())
    ro.observe(mapContainer.current!)

    map.on('load', () => {
      if (map.getLayer('water')) {
        map.setPaintProperty('water', 'fill-color', '#e9edf1')
        map.setPaintProperty('water', 'fill-opacity', 0.55)
      }
      if (map.getLayer('background')) {
        map.setPaintProperty('background', 'background-color', '#fbfafa')
      }
      map.getStyle().layers.forEach((layer) => {
        if (
          layer.type === 'line' &&
          (layer.id.includes('road') || layer.id.includes('highway') || layer.id.includes('link'))
        ) {
          try {
            map.setPaintProperty(layer.id, 'line-opacity', 0.4)
            map.setPaintProperty(layer.id, 'line-color', '#d8cfcf')
          } catch { /* ignore */ }
        }
      })

      PINS.forEach((pin) => {
        const img = resolveAssetPath(pin.heroImage)
        const el = document.createElement('div')
        el.className = 'prop-pin' + (pin.id === FEATURED_ID ? ' active' : '')
        el.setAttribute('aria-label', pin.title)
        el.innerHTML = `
          <div class="prop-pin-inner">
            <img src="${img}" alt="${pin.title}" class="prop-pin-img" onerror="this.style.display='none';this.parentElement.classList.add('no-img')" />
            <svg class="prop-pin-fallback" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
        `
        el.addEventListener('click', (e) => {
          e.stopPropagation()
          document.querySelectorAll('.prop-pin').forEach(p => p.classList.remove('active'))
          el.classList.add('active')
          setActive(pin as PinData)
        })

        new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat(pin.coords)
          .addTo(map)
      })
    })

    map.on('click', () => {
      document.querySelectorAll('.prop-pin').forEach(p => p.classList.remove('active'))
      setActive(null)
    })

    return () => {
      container.removeEventListener('wheel', preventScrollTrap, { capture: true })
      ro.disconnect()
      map.remove()
      mapRef.current = null
    }
  }, [])

  const handleSelectProject = (pin: PinData) => {
    setActive(pin)
    setSearchQuery('')
    if (mapRef.current) {
      mapRef.current.flyTo({ center: pin.coords, zoom: 12, speed: 1.2 })
    }
  }

  return (
    <>
      <style>{`
        /* ── Reset & Container Balance ── */
        * { box-sizing: border-box; }

        .app-viewport {
          --maroon: #7C1F2B;
          --maroon-deep: #5C1620;
          --maroon-tint: #FBEEEF;
          --ink: #23262B;
          --ink-soft: #6B7078;
          --hairline: #ECE7E7;

          width: 100%;
          height: 100vh;
          background: #ffffff;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          overflow: hidden;
        }

        .app-shell {
          border-radius: 20px;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          box-shadow: 0 1px 0 var(--hairline), 0 4px 20px rgba(0, 0, 0, 0.025);
        }

        /* ── 1. Top Header Bar (52px) ── */
        .app-header {
          height: 52px;
          width: 100%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          border: 1px solid var(--hairline);
        }

        /* ── 2. Hero Map Section ── */
        .app-map-section {
          height: 62vh;
          width: 100%;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          position: relative;
          border: 1px solid var(--hairline);
        }

        .app-map-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        /* Map Blend Mask Gradient Overlay */
        .app-map-blend-mask {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: radial-gradient(
            ellipse 85% 75% at 50% 0%,
            rgba(255, 255, 255, 0.97) 0%,
            rgba(255, 255, 255, 0.84) 40%,
            rgba(255, 255, 255, 0.2) 75%,
            transparent 100%
          );
        }

        .maplibregl-marker {
          position: absolute;
          will-change: transform;
          pointer-events: auto;
        }
        .maplibregl-canvas { outline: none; }
        .maplibregl-ctrl-top-right { top: 16px; right: 16px; z-index: 15; }

        /* Floating Hero Content Overlay */
        .app-hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 780px;
          padding-top: 24px;
          text-align: center;
          pointer-events: none;
        }
        .app-hero-content > * { pointer-events: auto; }

        .app-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border: 1px solid var(--hairline);
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 10px;
        }

        .app-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--maroon); flex-shrink: 0;
        }

        /* Original Hero Headline Layout & Style */
        .app-headline {
          font-family: 'Fraunces', Georgia, serif;
          font-weight: 540;
          font-size: clamp(30px, 3.8vw, 46px);
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin: 0 0 10px;
        }

        .app-headline em {
          font-style: normal;
          color: var(--maroon);
        }

        /* Original Subcopy Style & Text */
        .app-subcopy {
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 14.5px;
          line-height: 1.5;
          color: var(--ink-soft);
          max-width: 600px;
          margin: 0 auto 20px;
        }

        /* Search Bar — white, minimal */
        .app-search-container {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          margin: 0 auto;
        }

        .searchBox {
          display: flex;
          width: 100%;
          max-width: 480px;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          background: #ffffff;
          border: 1px solid var(--hairline);
          border-radius: 50px;
          position: relative;
          box-shadow: 0 10px 28px rgba(124, 31, 43, 0.06);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .searchBox:focus-within {
          border-color: rgba(124, 31, 43, 0.35);
          box-shadow: 0 10px 28px rgba(124, 31, 43, 0.1);
        }

        .searchButton {
          color: white;
          position: absolute;
          right: 5px;
          top: 50%;
          transform: translateY(-50%);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--maroon);
          border: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 300ms cubic-bezier(.23, 1, 0.32, 1), transform 300ms cubic-bezier(.23, 1, 0.32, 1);
        }

        .searchButton:hover {
          background-color: var(--maroon-deep);
          transform: translateY(calc(-50% - 2px));
        }

        .searchButton:active {
          transform: translateY(-50%);
        }

        .searchInput {
          width: 100%;
          border: none;
          background: none;
          outline: none;
          color: var(--ink);
          font-size: 15px;
          padding: 14px 56px 14px 22px;
          font-family: 'Manrope', -apple-system, sans-serif;
        }

        .searchInput::placeholder {
          color: #9AA0A6;
        }

        .app-search-dropdown {
          position: absolute;
          top: calc(100% + 10px); left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 480px;
          background: #ffffff;
          border-radius: 18px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid var(--hairline);
          max-height: 240px;
          overflow-y: auto;
          z-index: 50;
          text-align: left;
        }

        .app-search-item {
          padding: 12px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--hairline);
          cursor: pointer;
          transition: background 0.15s;
        }
        .app-search-item:last-child { border-bottom: none; }
        .app-search-item:hover { background: var(--maroon-tint); }

        .app-search-item-title { font-family: 'Manrope', sans-serif; font-size: 14px; font-weight: 700; color: var(--ink); }
        .app-search-item-sub { font-family: 'Manrope', sans-serif; font-size: 12px; color: var(--ink-soft); }

        /* Interactive Map Pins */
        .prop-pin { cursor: pointer; z-index: 5; }
        .prop-pin-inner {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 3px solid #ffffff;
          overflow: hidden;
          background: #f1eeee;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, border-color 0.2s ease;
          will-change: transform;
        }
        .prop-pin:hover { z-index: 20; }
        .prop-pin:hover .prop-pin-inner {
          transform: scale(1.12);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);
        }
        .prop-pin.active { z-index: 30; }
        .prop-pin.active .prop-pin-inner {
          transform: scale(1.22);
          border-color: var(--maroon);
          box-shadow: 0 8px 18px rgba(124, 31, 43, 0.28);
        }
        .prop-pin-inner.no-img { background: var(--maroon-tint); color: var(--maroon); }
        .prop-pin-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .prop-pin-fallback { width: 16px; height: 16px; color: #94a3b8; display: none; }
        .prop-pin-inner.no-img .prop-pin-fallback { display: block; color: var(--maroon); }

        /* Floating Active Property Card Overlay */
        .prop-card-wrap {
          position: absolute;
          z-index: 40;
          bottom: 18px; right: 18px; left: auto;
          width: 250px;
          pointer-events: auto;
        }

        .prop-card {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid var(--hairline);
          box-shadow: 0 12px 36px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.03);
          overflow: hidden;
          animation: cardIn 0.22s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes cardIn { from { opacity: 0; transform: translateY(8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .prop-card-img-wrap { position: relative; }
        .prop-card-img { width: 100%; height: 128px; object-fit: cover; display: block; background: #f1eeee; }

        .prop-card-new {
          position: absolute; top: 8px; right: 8px;
          background: var(--maroon); color: #fff;
          font-family: 'Manrope', sans-serif; font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.04em; text-transform: uppercase;
          padding: 3px 8px; border-radius: 999px;
        }

        .prop-card-close {
          position: absolute; top: 8px; left: 8px;
          width: 24px; height: 24px; border-radius: 50%;
          background: rgba(255,255,255,0.92); border: none;
          display: grid; place-items: center; cursor: pointer; color: var(--ink);
        }

        .prop-card-body { padding: 12px 14px 14px; text-align: left; }
        .prop-card-location {
          display: flex; align-items: center; gap: 4px;
          font-size: 10.5px; font-weight: 600; color: var(--ink-soft); margin-bottom: 4px;
        }
        .prop-card-title {
          font-family: 'Manrope', sans-serif;
          font-size: 14.5px; font-weight: 700; color: var(--ink);
          line-height: 1.25; margin: 0 0 8px; letter-spacing: -0.01em;
        }

        .prop-card-specs { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
        .prop-card-spec {
          display: flex; align-items: center; gap: 3px;
          font-family: 'Manrope', sans-serif;
          font-size: 10.5px; font-weight: 600; color: var(--ink-soft);
        }
        .prop-card-spec svg { color: #B9AFAF; }

        .prop-card-cta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .prop-card-price { display: flex; flex-direction: column; }
        .prop-card-price-original {
          font-family: 'Manrope', sans-serif; font-size: 10px; color: #B9AFAF;
          text-decoration: line-through;
        }
        .prop-card-price-current {
          font-family: 'Manrope', sans-serif; font-size: 14px; font-weight: 800; color: var(--ink);
        }

        .prop-card-invest {
          display: inline-flex; align-items: center; gap: 4px;
          padding: 6px 12px;
          background: var(--maroon); color: #ffffff;
          font-family: 'Manrope', sans-serif; font-size: 11.5px; font-weight: 700;
          border: 0; border-radius: 8px; cursor: pointer;
          transition: background 0.15s;
        }
        .prop-card-invest:hover { background: var(--maroon-deep); }

        /* ── 3. Bottom Grid Navigation Cards ── */
        .app-cards-grid {
          flex: 1;
          min-height: 140px;
          max-height: 22vh;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .app-card {
          position: relative;
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          background: #ffffff;
          border: 1px solid var(--hairline);
        }

        .app-card-img-wrap {
          position: relative;
          flex: 1;
          overflow: hidden;
        }

        .app-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: grayscale(55%) saturate(85%) contrast(0.96);
          transition: filter 0.4s ease, transform 0.5s ease;
        }

        .app-card:hover .app-card-img-wrap img {
          filter: grayscale(0%) saturate(100%);
          transform: scale(1.04);
        }

        .app-card-caption {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 10px 14px;
          background: #ffffff;
          border-top: 1px solid var(--hairline);
        }

        .app-card-title {
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: 0.01em;
        }

        .app-card-caption svg {
          color: var(--maroon);
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }

        .app-card:hover .app-card-caption svg {
          transform: translateX(2px);
        }

        @media (max-width: 768px) {
          .app-viewport { padding: 10px; gap: 10px; height: auto; min-height: 100vh; overflow: auto; }
          .app-map-section { height: 420px; }
          .prop-card-wrap { bottom: 12px; right: 12px; width: calc(100% - 24px); }
          .app-cards-grid { grid-template-columns: 1fr 1fr; max-height: none; }
          .app-card { height: 140px; }
        }
      `}</style>

      <div className="app-viewport">
        {/* 1. Top Bar */}
        <header className="app-shell app-header">
          <div style={{ fontWeight: 800, fontFamily: 'Manrope', fontSize: 15, color: '#23262B' }}>
            TRUE ASSETS
          </div>
          <div style={{ fontSize: 12, color: '#6B7078', fontWeight: 600 }}>
            Andhra Pradesh Real Estate
          </div>
        </header>

        {/* 2. Hero Section (Map Canvas) */}
        <main className="app-shell app-map-section">
          {/* Map Layer */}
          <div ref={mapContainer} className="app-map-canvas" />

          {/* Radial Gradient Blend Mask */}
          <div className="app-map-blend-mask" />

          {/* Floating Text & Search */}
          <div className="app-hero-content">
            <span className="app-eyebrow">
              <span className="app-eyebrow-dot" />
              VMRDA &amp; RERA Approved
            </span>

            <h1 className="app-headline">
              Easily Own Land in <em>Andhra</em><br />
              to Grow Your Future
            </h1>

            <p className="app-subcopy">
              Take control of your future by investing in VMRDA &amp; RERA approved plots across Andhra Pradesh's fastest-growing corridors.
            </p>

            <div className="app-search-container">
              <div className="searchBox">
                <input
                  className="searchInput"
                  type="text"
                  placeholder="Search by project name, location, or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="searchButton" type="button" aria-label="Search">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 29 29" fill="none">
                    <path d="M23.7953 23.9182L19.0585 19.1814M19.0585 19.1814C19.8188 18.4211 20.4219 17.5185 20.8333 16.5251C21.2448 15.5318 21.4566 14.4671 21.4566 13.3919C21.4566 12.3167 21.2448 11.252 20.8333 10.2587C20.4219 9.2653 19.8188 8.36271 19.0585 7.60242C18.2982 6.84214 17.3956 6.23905 16.4022 5.82759C15.4089 5.41612 14.3442 5.20435 13.269 5.20435C12.1938 5.20435 11.1291 5.41612 10.1358 5.82759C9.1424 6.23905 8.23981 6.84214 7.47953 7.60242C5.94407 9.13789 5.08145 11.2204 5.08145 13.3919C5.08145 15.5634 5.94407 17.6459 7.47953 19.1814C9.01499 20.7168 11.0975 21.5794 13.269 21.5794C15.4405 21.5794 17.523 20.7168 19.0585 19.1814Z" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {filteredProjects.length > 0 && (
                <div className="app-search-dropdown">
                  {filteredProjects.map((pin) => (
                    <div
                      key={pin.id}
                      className="app-search-item"
                      onClick={() => handleSelectProject(pin)}
                    >
                      <div>
                        <div className="app-search-item-title">{pin.title}</div>
                        <div className="app-search-item-sub">{pin.location}, {pin.city}</div>
                      </div>
                      <ArrowRight size={14} color="#7C1F2B" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Active Floating Property Card */}
          {active && (
            <div className="prop-card-wrap">
              <div className="prop-card">
                <div className="prop-card-img-wrap">
                  <img
                    src={resolveAssetPath(active.heroImage)}
                    alt={active.title}
                    className="prop-card-img"
                  />
                  <span className="prop-card-new">New</span>
                  <button
                    className="prop-card-close"
                    onClick={() => {
                      setActive(null)
                      document.querySelectorAll('.prop-pin').forEach(p => p.classList.remove('active'))
                    }}
                    aria-label="Close"
                  >
                    <X size={12} strokeWidth={2.5} />
                  </button>
                </div>
                <div className="prop-card-body">
                  <div className="prop-card-location">
                    <MapPin size={10} strokeWidth={2.5} />
                    {active.location}, {active.city}
                  </div>
                  <h3 className="prop-card-title">{active.title}</h3>

                  <div className="prop-card-specs">
                    <span className="prop-card-spec">
                      <Ruler size={11} strokeWidth={2.5} />
                      {active.size}
                    </span>
                    <span className="prop-card-spec">
                      <Compass size={11} strokeWidth={2.5} />
                      {active.facing}
                    </span>
                    <span className="prop-card-spec">
                      <Milestone size={11} strokeWidth={2.5} />
                      {active.roadWidth}
                    </span>
                  </div>

                  <div className="prop-card-cta">
                    <div className="prop-card-price">
                      <span className="prop-card-price-original">{active.originalPrice}</span>
                      <span className="prop-card-price-current">{active.price}</span>
                    </div>
                    <button
                      className="prop-card-invest"
                      onClick={() => navigate(`/city/${active.cityId}`)}
                    >
                      Invest Now
                      <ArrowRight size={11} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* 3. Bottom Cards Grid */}
        <footer className="app-cards-grid">
          {LOCATION_CARDS.map((card) => (
            <div
              key={card.id}
              className="app-card"
              role="button"
              tabIndex={0}
              onClick={() => handleLocationSelect(card.id)}
              onKeyDown={(e) => e.key === 'Enter' && handleLocationSelect(card.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="app-card-img-wrap">
                <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
              </div>
              <div className="app-card-caption">
                <span className="app-card-title">{card.title}</span>
                <ArrowRight size={13} strokeWidth={2.5} />
              </div>
            </div>
          ))}
        </footer>
      </div>
    </>
  )
}