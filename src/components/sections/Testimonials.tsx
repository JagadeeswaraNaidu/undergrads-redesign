'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'UnderGrads transformed our digital presence completely. Their strategic approach and execution speed was unlike anything we\u2019d experienced before.',
    name: 'Priya Sharma',
    position: 'CEO',
    company: 'TechVentures',
  },
  {
    quote:
      'The team doesn\u2019t just deliver services \u2014 they become an extension of your business. Our revenue doubled within 6 months.',
    name: 'Rahul Mehta',
    position: 'Founder',
    company: 'ScaleUp Solutions',
  },
  {
    quote:
      'From branding to software development, everything was handled with exceptional quality and transparent communication throughout.',
    name: 'Anita Desai',
    position: 'CTO',
    company: 'InnovateLabs',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      className="relative py-20 md:py-32"
      aria-label="Testimonials"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-[#0d0d14] to-[#09090B]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-4">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-8 md:p-12 text-center"
              >
                {/* Quote icon */}
                <div className="flex justify-center mb-6">
                  <Quote className="h-10 w-10 text-[#6366F1]/40" />
                </div>

                {/* Quote text */}
                <blockquote className="text-lg md:text-xl text-[#FAFAFA] leading-relaxed mb-8 font-medium">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>

                {/* Star rating */}
                <div className="flex items-center justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>

                {/* Author */}
                <div>
                  <p className="font-semibold text-[#FAFAFA]">
                    {testimonials[current].name}
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    {testimonials[current].position} at{' '}
                    {testimonials[current].company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#3F3F46] flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-[#71717A] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'w-8 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]'
                      : 'w-2 bg-[#3F3F46] hover:bg-[#71717A]'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#3F3F46] flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-[#71717A] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
