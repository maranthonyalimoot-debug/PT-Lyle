'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, TrendingUp, Zap, Move, Layers, Target, ShieldCheck, BarChart2, Heart, AlignCenter, Monitor } from 'lucide-react'
import Image from 'next/image'

const CATEGORIES = [
  'Sports Rehab',
  'Manual Therapy',
  'Post-Surgical',
  'Pain Management',
]

const SERVICES = {
  'Sports Rehab': [
    {
      icon: Activity,
      name: 'Sports Injury Rehabilitation',
      desc: 'Targeted, evidence-based treatment for sprains, strains, tendinopathies, and acute athletic injuries to restore you to peak performance faster.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?fit=crop&w=600&q=80',
    },
    {
      icon: TrendingUp,
      name: 'Return-to-Sport Protocol',
      desc: 'Structured progression from injury to full athletic output using sport-specific drills, functional testing, and objective clearance criteria.',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?fit=crop&w=600&q=80',
    },
    {
      icon: Zap,
      name: 'Athletic Performance',
      desc: 'Biomechanical screening and corrective programming to enhance power, speed, and agility while reducing the risk of recurring injury.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?fit=crop&w=600&q=80',
    },
  ],
  'Manual Therapy': [
    {
      icon: Move,
      name: 'Joint Mobilization',
      desc: 'Hands-on graded joint techniques to restore range of motion, reduce stiffness, and improve mechanical function of the spine and extremities.',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?fit=crop&w=600&q=80',
    },
    {
      icon: Layers,
      name: 'Soft Tissue Release',
      desc: 'Deep tissue and myofascial techniques targeting muscle tightness, fascial adhesions, and trigger points contributing to pain and restricted movement.',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?fit=crop&w=600&q=80',
    },
    {
      icon: Target,
      name: 'Dry Needling',
      desc: 'Precise intramuscular needling of trigger points to release tension, reduce pain, and restore optimal neuromuscular function.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?fit=crop&w=600&q=80',
    },
  ],
  'Post-Surgical': [
    {
      icon: ShieldCheck,
      name: 'Post-Op Rehabilitation',
      desc: 'Phase-specific recovery protocols following ACL reconstruction, rotator cuff repair, total joint replacement, and other orthopedic procedures.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?fit=crop&w=600&q=80',
    },
    {
      icon: Layers,
      name: 'Scar Tissue Management',
      desc: 'Specialized techniques to improve scar mobility, prevent restrictive adhesions, and restore full function after surgical incision or trauma.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?fit=crop&w=600&q=80',
    },
    {
      icon: BarChart2,
      name: 'Progressive Strengthening',
      desc: 'Carefully loaded resistance programs that safely rebuild pre-surgical strength, stability, and neuromuscular control at every stage of recovery.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?fit=crop&w=600&q=80',
    },
  ],
  'Pain Management': [
    {
      icon: Heart,
      name: 'Chronic Pain Treatment',
      desc: 'Multi-modal approach combining manual therapy, therapeutic exercise, and pain education to address persistent pain conditions at their root cause.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?fit=crop&w=600&q=80',
    },
    {
      icon: AlignCenter,
      name: 'Postural Correction',
      desc: 'Comprehensive postural assessment and corrective exercise programming to resolve imbalances driving neck pain, back pain, and headaches.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?fit=crop&w=600&q=80',
    },
    {
      icon: Monitor,
      name: 'Ergonomic Rehabilitation',
      desc: 'Workplace and lifestyle analysis paired with targeted rehabilitation to eliminate repetitive strain and activity-related pain patterns.',
      image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?fit=crop&w=600&q=80',
    },
  ],
}

export default function ServicesSection() {
  const [active, setActive] = useState('Sports Rehab')

  return (
    <section id="services" className="py-28 px-4 bg-cream">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sage-500 mb-3 inline-block">
            What We Treat
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-stone-900 leading-tight">
            Our PT Services
          </h2>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full font-sans text-sm font-medium border transition-all duration-200 ${
                active === cat
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-transparent text-stone-600 border-stone-300 hover:border-stone-500 hover:text-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {SERVICES[active].map(({ icon: Icon, name, desc, image }) => (
              <div
                key={name}
                className="group rounded-3xl overflow-hidden border border-stone-200 hover:border-sage-300 hover:shadow-lg transition-all duration-300"
              >
                {/* Image area */}
                <div className="relative h-52 overflow-hidden bg-stone-100">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Icon badge overlay */}
                  <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm">
                    <Icon size={20} strokeWidth={1.5} className="text-sage-700" />
                  </div>
                </div>

                {/* Text area */}
                <div className="p-6 bg-white">
                  <h3 className="font-serif text-lg font-semibold text-stone-900 mb-2">{name}</h3>
                  <div className="w-10 h-0.5 bg-sage-300 mb-3" />
                  <p className="font-sans text-sm text-stone-500 leading-relaxed mb-4">{desc}</p>
                  <button
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                    className="font-sans text-sm font-medium text-sage-600 hover:text-sage-800 transition-colors flex items-center gap-1"
                  >
                    Book This Service <span className="text-base leading-none">→</span>
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Full list CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-stone-200 pt-12">
          <p className="font-serif text-xl md:text-2xl font-medium text-stone-800">
            See our full range of services
          </p>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 border-2 border-stone-800 text-stone-800 font-sans text-sm font-medium rounded-full hover:bg-stone-800 hover:text-white transition-all duration-200 whitespace-nowrap"
          >
            Book a Consultation &rsaquo;
          </button>
        </div>

      </div>
    </section>
  )
}
