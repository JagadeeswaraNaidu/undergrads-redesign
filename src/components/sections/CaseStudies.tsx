'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, BarChart3 } from 'lucide-react';

const filters = ['All', 'Marketing', 'Technology', 'Branding'] as const;
type Filter = (typeof filters)[number];

const caseStudies = [
  {
    title: 'E-Commerce Growth Strategy',
    category: 'Marketing' as const,
    challenge:
      'Startup needed to scale from 100 to 10,000 monthly customers',
    solution:
      'Full-funnel marketing + custom analytics dashboard',
    results: [
      { value: '280%', label: 'Revenue Growth' },
      { value: '45x', label: 'Customer Acquisition' },
    ],
    gradient: 'from-[#6366F1] via-[#8B5CF6] to-[#A855F7]',
    icon: TrendingUp,
  },
  {
    title: 'SaaS Product Launch',
    category: 'Technology' as const,
    challenge:
      'B2B SaaS needed a complete brand identity and go-to-market strategy',
    solution:
      'Brand design + website development + launch campaign',
    results: [
      { value: '1500+', label: 'Signups in Month 1' },
      { value: '340%', label: 'Above Target' },
    ],
    gradient: 'from-[#10B981] via-[#059669] to-[#047857]',
    icon: Users,
  },
  {
    title: 'Digital Transformation',
    category: 'Branding' as const,
    challenge:
      'Traditional business needed to modernize operations and online presence',
    solution:
      'Custom software + digital marketing + process automation',
    results: [
      { value: '65%', label: 'Cost Reduction' },
      { value: '4x', label: 'Operational Efficiency' },
    ],
    gradient: 'from-[#F59E0B] via-[#D97706] to-[#B45309]',
    icon: BarChart3,
  },
];

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filteredStudies =
    activeFilter === 'All'
      ? caseStudies
      : caseStudies.filter((s) => s.category === activeFilter);

  return (
    <section
      id="case-studies"
      className="relative py-20 md:py-32"
      aria-label="Case Studies"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-4">
            Case Studies
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
            Real results from real partnerships
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredStudies.map((study, index) => {
            const Icon = study.icon;
            return (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
                className="glass rounded-xl overflow-hidden card-glow group"
              >
                {/* Image Placeholder Area */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${study.gradient} p-6 flex items-end`}
                >
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{study.title}</h3>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Challenge */}
                  <div>
                    <h4 className="text-xs font-semibold text-[#71717A] uppercase tracking-wider mb-1">
                      Challenge
                    </h4>
                    <p className="text-sm text-[#A1A1AA]">{study.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="text-xs font-semibold text-[#71717A] uppercase tracking-wider mb-1">
                      Solution
                    </h4>
                    <p className="text-sm text-[#A1A1AA]">{study.solution}</p>
                  </div>

                  {/* Results - Metric Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.results.map((result) => (
                      <span
                        key={result.label}
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#6366F1]/10 border border-[#6366F1]/20 text-sm"
                      >
                        <span className="font-semibold text-[#8B5CF6] mr-1.5">
                          {result.value}
                        </span>
                        <span className="text-[#A1A1AA] text-xs">
                          {result.label}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
