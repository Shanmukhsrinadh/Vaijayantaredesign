import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { resolveAssetPath } from '../lib/appPath'
import { useLocation, Link } from 'wouter'
import { X, ArrowRight, MapPin, Ruler, Compass, Milestone, Search } from 'lucide-react'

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
   ALL PROJECT PINS (MapLibre format: [lng, lat])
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
        center: [82.76, 17.6], // Shifted 10% east (right)
        zoom: 9.36,             // Zoomed in by another 20%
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

    // Prevent MapLibre from trapping page scroll on wheel events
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
        map.setPaintProperty('water', 'fill-color', '#dbe2ea')
        map.setPaintProperty('water', 'fill-opacity', 0.6)
      }
      if (map.getLayer('background')) {
        map.setPaintProperty('background', 'background-color', '#f2f3f1')
      }
      map.getStyle().layers.forEach((layer) => {
        if (
          layer.type === 'line' &&
          (layer.id.includes('road') || layer.id.includes('highway') || layer.id.includes('link'))
        ) {
          try {
            map.setPaintProperty(layer.id, 'line-opacity', 0.45)
            map.setPaintProperty(layer.id, 'line-color', '#c7cdd3')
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
        .maplibregl-marker {
          position: absolute;
          will-change: transform;
          pointer-events: auto;
        }

        .maplibregl-canvas { outline: none; }
        .maplibregl-ctrl-top-right { top: 100px; right: 24px; z-index: 15; }

        /* ── Full Hero Shell ── */
        .hz-hero {
          position: relative;
          width: 100%;
          min-height: 480px;
          height: 100vh;
          margin-top: 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          overflow: hidden;
          background: #ffffff;
        }

        /* ── Location Cards Strip (bottom 35vh) ── */
        .hz-location-strip {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 35vh;
          display: flex;
          flex-direction: row;
          z-index: 20;
        }

        .hz-location-card {
          flex: 1;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          text-decoration: none;
        }

        .hz-location-card img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .hz-location-card:hover img {
          transform: scale(1.06);
        }

        .hz-location-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: center;
          padding: 18px 12px;
          transition: background 0.3s ease;
        }

        .hz-location-card:hover .hz-location-card-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.32) 60%, rgba(0,0,0,0.08) 100%);
        }

        .hz-location-card-title {
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: clamp(13px, 1.2vw, 17px);
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.01em;
          margin-bottom: 8px;
          text-align: center;
        }

        .hz-location-card-btn {
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 14px;
          background: #e8c547;
          color: #800020;
          border-radius: 999px;
          font-family: 'Manrope', sans-serif;
          font-size: 12px;
          font-weight: 700;
          border: none;
          cursor: pointer;
        }

        .hz-location-card:hover .hz-location-card-btn {
          opacity: 1;
          transform: translateY(0);
        }

        /* Divider lines between cards */
        .hz-location-card + .hz-location-card::before {
          content: '';
          position: absolute;
          top: 0; bottom: 0; left: 0;
          width: 1px;
          background: rgba(255,255,255,0.18);
          z-index: 1;
        }

        /* ── Full-Bleed Map Background ── */
        .hz-map-frame {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .hz-map { width: 100%; height: 100%; }

        /* ── Upward-Only Gradient Overlay ── */
        .hz-map-overlay-top {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 60%;
          background: linear-gradient(
            to top,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.45) 40%,
            rgba(255, 255, 255, 0.82) 70%,
            #ffffff 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        /* ── Floating Content Container ── */
        .hz-hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          padding: 36px 24px 0;
          text-align: center;
          pointer-events: none;
        }
        .hz-hero-content > * { pointer-events: auto; }

        .hz-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid #e7e7e4;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 20px;
        }

        .hz-eyebrow-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #c0392b; flex-shrink: 0;
        }

        .hz-headline {
          font-family: 'Fraunces', Georgia, serif;
          font-optical-sizing: auto;
          font-weight: 540;
          font-size: clamp(32px, 4.5vw, 50px);
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #0f172a;
          margin: 0 0 14px;
        }

        .hz-subcopy {
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: #64748b;
          max-width: 520px;
          margin: 0 auto 28px;
        }

        /* ── Vertically Tall & Completely Rounded Search Bar ── */
        .hz-search-container {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
        }

        .hz-search-input-wrap {
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(12px);
          border: 1.5px solid #e2e8f0;
          border-radius: 999px;
          padding: 20px 28px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hz-search-input-wrap:focus-within {
          border-color: #0f172a;
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.14);
          background: #ffffff;
        }

        .hz-search-icon {
          color: #64748b;
          margin-right: 14px;
          flex-shrink: 0;
        }

        .hz-search-input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-family: 'Manrope', -apple-system, sans-serif;
          font-size: 17px;
          font-weight: 500;
          color: #0f172a;
        }

        .hz-search-input::placeholder {
          color: #94a3b8;
        }

        .hz-search-clear {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
        }

        .hz-search-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          left: 0; right: 0;
          background: #ffffff;
          border-radius: 24px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
          border: 1px solid #e2e8f0;
          max-height: 300px;
          overflow-y: auto;
          z-index: 50;
          text-align: left;
        }

        .hz-search-item {
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #f1f5f9;
          cursor: pointer;
          transition: background 0.15s;
        }

        .hz-search-item:last-child { border-bottom: none; }
        .hz-search-item:hover { background: #f8fafc; }

        .hz-search-item-title {
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .hz-search-item-sub {
          font-family: 'Manrope', sans-serif;
          font-size: 12px;
          color: #64748b;
        }

        /* ── Pins on Map ── */
        .prop-pin { cursor: pointer; z-index: 5; }
        .prop-pin-inner {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 3px solid #ffffff;
          overflow: hidden;
          background: #e2e8f0;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, border-color 0.2s ease;
          will-change: transform;
        }
        .prop-pin:hover { z-index: 20; }
        .prop-pin:hover .prop-pin-inner {
          transform: scale(1.15);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.28);
        }
        .prop-pin.active { z-index: 30; }
        .prop-pin.active .prop-pin-inner {
          transform: scale(1.25);
          border-color: #0f172a;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
        }
        .prop-pin-inner.no-img { background: #1e293b; color: #fff; }
        .prop-pin-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .prop-pin-fallback { width: 17px; height: 17px; color: #94a3b8; display: none; }
        .prop-pin-inner.no-img .prop-pin-fallback { display: block; color: #fff; }

        .hz-cluster-badge {
          position: absolute;
          bottom: 18%; left: 46%;
          width: 34px; height: 34px;
          border-radius: 50%;
          background: #0f172a; color: #fff;
          font-family: 'Manrope', sans-serif;
          font-size: 12.5px; font-weight: 700;
          display: grid; place-items: center;
          border: 3px solid #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.18);
          z-index: 10;
        }

        /* ── Floating Property Card ── */
        .prop-card-wrap {
          position: absolute;
          z-index: 40;
          bottom: 44px; right: 28px; left: auto;
          transform: none;
          width: 252px;
          pointer-events: auto;
        }

        .prop-card {
          background: #ffffff;
          border-radius: 18px;
          box-shadow: 0 16px 44px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.04);
          overflow: hidden;
          animation: cardIn 0.22s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes cardIn { from { opacity: 0; transform: translateY(10px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .prop-card-img-wrap { position: relative; }
        .prop-card-img { width: 100%; height: 148px; object-fit: cover; display: block; background: #e2e8f0; }

        .prop-card-new {
          position: absolute; top: 10px; right: 10px;
          background: #0f172a; color: #fff;
          font-family: 'Manrope', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.04em; text-transform: uppercase;
          padding: 4px 9px; border-radius: 999px;
        }

        .prop-card-close {
          position: absolute; top: 10px; left: 10px;
          width: 26px; height: 26px; border-radius: 50%;
          background: rgba(255,255,255,0.9); border: none;
          display: grid; place-items: center; cursor: pointer; color: #0f172a;
        }

        .prop-card-body { padding: 14px 16px 16px; text-align: left; }
        .prop-card-location {
          display: flex; align-items: center; gap: 4px;
          font-size: 11px; font-weight: 600; color: #64748b; margin-bottom: 5px;
        }
        .prop-card-title {
          font-family: 'Manrope', sans-serif;
          font-size: 15.5px; font-weight: 700; color: #0f172a;
          line-height: 1.25; margin: 0 0 10px; letter-spacing: -0.01em;
        }

        .prop-card-specs { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .prop-card-spec {
          display: flex; align-items: center; gap: 4px;
          font-family: 'Manrope', sans-serif;
          font-size: 11px; font-weight: 600; color: #64748b;
        }
        .prop-card-spec svg { color: #94a3b8; }

        .prop-card-cta { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .prop-card-price { display: flex; flex-direction: column; }
        .prop-card-price-original {
          font-family: 'Manrope', sans-serif; font-size: 11px; color: #94a3b8;
          text-decoration: line-through;
        }
        .prop-card-price-current {
          font-family: 'Manrope', sans-serif; font-size: 15px; font-weight: 800; color: #0f172a;
        }

        .prop-card-invest {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 9px 15px;
          background: #5c8a63; color: #ffffff;
          font-family: 'Manrope', sans-serif; font-size: 12px; font-weight: 700;
          border: 0; border-radius: 10px; cursor: pointer;
          transition: background 0.15s;
        }
        .prop-card-invest:hover { background: #47704d; }

        @media (max-width: 768px) {
          .hz-hero { min-height: 600px; height: auto; padding-bottom: 0; }
          .hz-hero-content { padding: 36px 18px 0; }
          .prop-card-wrap { top: auto; bottom: calc(35vw + 16px); right: 16px; width: calc(100% - 32px); }
          .hz-cluster-badge { display: none; }
          .hz-location-strip { position: relative; height: 35vw; }
          .hz-location-card-title { font-size: 11px; }
        }
      `}</style>

      <section className="hz-hero">
        <div className="hz-map-frame">
          <div ref={mapContainer} className="hz-map" />
          <div className="hz-map-overlay-top" />
        </div>

        <div className="hz-hero-content">
          <span className="hz-eyebrow">
            <span className="hz-eyebrow-dot" />
            VMRDA &amp; RERA Approved
          </span>

          <h1 className="hz-headline">
            Easily Own Land in Andhra<br />to Grow 🌱 Your Future
          </h1>

          <p className="hz-subcopy">
            Take control of your future by investing in VMRDA &amp; RERA
            approved plots across Andhra Pradesh's fastest-growing corridors.
          </p>

          <div className="hz-search-container">
            <div className="hz-search-input-wrap">
              <Search className="hz-search-icon" size={24} />
              <input
                type="text"
                className="hz-search-input"
                placeholder="Search by project name, location, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="hz-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {filteredProjects.length > 0 && (
              <div className="hz-search-dropdown">
                {filteredProjects.map((pin) => (
                  <div
                    key={pin.id}
                    className="hz-search-item"
                    onClick={() => handleSelectProject(pin)}
                  >
                    <div>
                      <div className="hz-search-item-title">{pin.title}</div>
                      <div className="hz-search-item-sub">{pin.location}, {pin.city}</div>
                    </div>
                    <ArrowRight size={14} color="#94a3b8" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hz-cluster-badge">6</div>

        {/* Location Cards Strip */}
        <div className="hz-location-strip">
          {LOCATION_CARDS.map((card) => (
            <Link key={card.id} href={card.href} className="hz-location-card">
              <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
              <div className="hz-location-card-overlay">
                <span className="hz-location-card-title">{card.title}</span>
                <span className="hz-location-card-btn">
                  Explore <ArrowRight size={11} strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Active Property Card */}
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
                  <X size={13} strokeWidth={2.5} />
                </button>
              </div>
              <div className="prop-card-body">
                <div className="prop-card-location">
                  <MapPin size={11} strokeWidth={2.5} />
                  {active.location}, {active.city}
                </div>
                <h3 className="prop-card-title">{active.title}</h3>

                <div className="prop-card-specs">
                  <span className="prop-card-spec">
                    <Ruler size={12} strokeWidth={2.5} />
                    {active.size}
                  </span>
                  <span className="prop-card-spec">
                    <Compass size={12} strokeWidth={2.5} />
                    {active.facing}
                  </span>
                  <span className="prop-card-spec">
                    <Milestone size={12} strokeWidth={2.5} />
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
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  )
}