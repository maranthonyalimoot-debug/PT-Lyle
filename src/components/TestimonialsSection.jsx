'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const PAGES = [
  {
    featured: {
      name: 'Miguel Santos',
      subtitle: 'Marathon Runner',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&q=80',
      rating: 5,
      quote:
        '"Running is everything to me. After my knee injury I thought my racing days were over. Lyle\'s return-to-sport protocol got me back on the road — and I finished my next marathon faster than ever. Only Lyle works on my legs, who works on yours?"',
    },
    side: [
      {
        name: 'Ana Reyes',
        subtitle: 'Bonifacio Branch',
        rating: 5,
        quote:
          'Very attentive to each patient\'s specific needs. The sessions are personalised and I felt improvement after just the third visit. The evidence-based approach is exactly what I was looking for.',
      },
      {
        name: 'Carlo Mendoza',
        subtitle: 'Post-ACL Reconstruction',
        rating: 5,
        quote:
          'I was nervous about rehab after my ACL surgery, but Lyle made every phase feel achievable. I was cleared to play again in seven months — ahead of schedule.',
      },
    ],
  },
  {
    featured: {
      name: 'Patricia Lim',
      subtitle: 'Office Professional · Chronic Back Pain',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?fit=crop&w=400&q=80',
      rating: 5,
      quote:
        '"Three years of lower back pain — multiple doctors, multiple opinions. One month with Lyle and I finally understand what was causing it. His postural correction program changed my daily life. I can sit, stand, and sleep without pain for the first time in years."',
    },
    side: [
      {
        name: 'Ramon Villanueva',
        subtitle: 'BGC Branch',
        rating: 5,
        quote:
          'Professional, thorough, and genuinely invested in your recovery. Lyle explains everything clearly and adjusts the plan as you progress. Highly recommend to anyone dealing with sports injuries.',
      },
      {
        name: 'Sofia Cruz',
        subtitle: 'Post-Rotator Cuff Repair',
        rating: 5,
        quote:
          'I visited Lyle while recovering from shoulder surgery. The structured protocol and hands-on manual therapy were outstanding. My range of motion is now better than before the injury.',
      },
    ],
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const [page, setPage] = useState(0)
  const { featured, side } = PAGES[page]

  return (
    <section id="testimonials" className="py-28 px-4 bg-cream border-t border-stone-100">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sage-500 mb-3 inline-block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-stone-900">
            What others have to say about us
          </h2>
        </div>

        {/* Content grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8"
          >
            {/* Featured testimonial — left, 3/5 width */}
            <div className="md:col-span-3 flex flex-col md:flex-row gap-6 rounded-3xl bg-stone-50 border border-stone-200 p-6 md:p-8">
              {/* Photo */}
              <div className="flex-shrink-0 w-full md:w-40 h-48 md:h-auto rounded-2xl overflow-hidden relative bg-stone-100">
                <Image
                  src={featured.photo}
                  alt={featured.name}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between">
                {/* Big quotation mark */}
                <div className="mb-3">
                  <span className="font-serif text-6xl text-sage-200 leading-none select-none">"</span>
                </div>
                <div>
                  <p className="font-serif text-lg md:text-xl font-semibold italic text-stone-800 mb-1">
                    {featured.name}
                  </p>
                  <p className="font-sans text-xs uppercase tracking-widest text-sage-500 mb-3">
                    {featured.subtitle}
                  </p>
                  <Stars count={featured.rating} />
                  <p className="font-sans text-sm text-stone-500 leading-relaxed mt-4">
                    {featured.quote}
                  </p>
                </div>
              </div>
            </div>

            {/* Side testimonials — right, 2/5 width */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {side.map((t) => (
                <div key={t.name} className="rounded-2xl bg-stone-50 border border-stone-200 p-5 flex-1">
                  <p className="font-serif text-base font-semibold italic text-stone-800 mb-0.5">
                    {t.name}
                  </p>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-sage-500 mb-2">
                    {t.subtitle}
                  </p>
                  <Stars count={t.rating} />
                  <p className="font-sans text-sm text-stone-500 leading-relaxed mt-3">
                    {t.quote}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-10">
          {PAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                i === page ? 'bg-stone-700 scale-110' : 'bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
