'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChevronDown } from 'lucide-react'
import { METRO_MANILA_CITIES, getZoneForCity } from '@/lib/pricing'

const ZONE_STYLES = {
  A: { badge: 'bg-emerald-50 text-emerald-600',  icon: 'bg-emerald-50 text-emerald-600'  },
  B: { badge: 'bg-amber-50  text-amber-600',     icon: 'bg-amber-50  text-amber-600'     },
  C: { badge: 'bg-orange-50 text-orange-500',    icon: 'bg-orange-50 text-orange-500'    },
}

export default function StepLogistics({ data, onChange }) {
  const [open, setOpen] = useState(false)
  const selected = data.city || null
  const zone     = selected ? getZoneForCity(selected) : null

  function selectCity(city) {
    onChange({ city })
    setOpen(false)
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-serif text-xl text-stone-700 mb-1">Where are you located?</h3>
        <p className="font-sans text-sm text-stone-400 mb-6">
          Lyle covers all of Metro Manila. Location determines transport fees for home visits.
        </p>

        {/* ── Dropdown ── */}
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="w-full flex items-center justify-between px-5 py-4 bg-white border border-stone-200 rounded-2xl text-left transition-all hover:border-sage-300 focus:outline-none focus:ring-2 focus:ring-sage-400"
          >
            <div className="flex items-center gap-3">
              <MapPin size={18} strokeWidth={1.5} className="text-sage-500 flex-shrink-0" />
              <span
                className={`font-sans text-sm ${
                  selected ? 'text-stone-700 font-medium' : 'text-stone-400'
                }`}
              >
                {selected || 'Select your city or municipality…'}
              </span>
            </div>
            <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={18} className="text-stone-400" />
            </motion.div>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0,  scale: 1    }}
                exit={{   opacity: 0, y: -8, scale: 0.98  }}
                transition={{ duration: 0.15 }}
                className="absolute z-20 w-full mt-2 bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="max-h-60 overflow-y-auto dropdown-scroll py-2">
                  {METRO_MANILA_CITIES.map((city) => {
                    const cz = getZoneForCity(city)
                    const s  = ZONE_STYLES[cz.zoneKey]
                    return (
                      <button
                        key={city}
                        onClick={() => selectCity(city)}
                        className="w-full flex items-center justify-between px-5 py-3 hover:bg-sage-50 transition-colors group"
                      >
                        <span className="font-sans text-sm text-stone-700 group-hover:text-sage-700">
                          {city}
                        </span>
                        <span className={`font-sans text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                          {cz.name}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Zone Banner ── */}
        <AnimatePresence>
          {selected && zone && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0  }}
              exit={{   opacity: 0, y: 10  }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-5 bg-white border border-stone-200 rounded-2xl"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-serif font-bold text-lg ${
                    ZONE_STYLES[zone.zoneKey].icon
                  }`}
                >
                  {zone.zoneKey}
                </div>
                <div>
                  <p className="font-sans font-medium text-stone-700 text-sm">{zone.name}</p>
                  <p className="font-sans text-stone-400 text-sm mt-0.5">
                    {zone.transport === 0
                      ? '✓ No transport surcharge — Metro CBD area'
                      : `+₱${zone.transport.toLocaleString()} transport fee applies`}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Zone legend ── */}
        <div className="mt-6 grid grid-cols-3 gap-2 text-center">
          {[
            { key: 'A', label: 'Zone A', sub: 'Makati · BGC · Taguig',     fee: 'Free',   style: 'bg-emerald-50 border-emerald-100 text-emerald-700' },
            { key: 'B', label: 'Zone B', sub: 'Pasig · Mandaluyong…',      fee: '+₱200',  style: 'bg-amber-50  border-amber-100  text-amber-700'   },
            { key: 'C', label: 'Zone C', sub: 'QC · Manila · Alabang…',    fee: '+₱500',  style: 'bg-orange-50 border-orange-100 text-orange-600'  },
          ].map(({ key, label, sub, fee, style }) => (
            <div key={key} className={`p-3 rounded-xl border ${style}`}>
              <p className="font-sans text-xs font-semibold">{label}</p>
              <p className="font-sans text-xs mt-0.5 opacity-70 leading-tight">{sub}</p>
              <p className="font-serif text-sm font-semibold mt-1">{fee}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
