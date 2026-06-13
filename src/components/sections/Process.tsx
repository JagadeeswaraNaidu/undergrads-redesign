'use client';

import { motion } from 'framer-motion';
import { Search, Target, Rocket, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover',
    icon: Search,
    description:
      'We deep-dive into your business, market, and goals to understand the full picture before making any recommendations.',
  },
  {
    number: '02',
    title: 'Strategize',
    icon: Target,
    description:
      'We create a customized roadmap with clear milestones, KPIs, and timelines tailored to your specific objectives.',
  },
  {
    number: '03',
    title: 'Execute',
    icon: Rocket,
    description:
      'Our cross-functional teams implement the strategy with precision, keeping you informed at every stage of the process.',
  },
  {
    number: '04',
    title: 'Optimize',
    icon: TrendingUp,
    description:
      'We continuously measure, analyze, and refine our approach to maximize results and adapt to changing conditions.',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-20 md:py-32" aria-label="Process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-4">
            Our Process
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
            A proven framework for delivering results
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Gradient connecting line - desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Mobile connecting line */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden absolute left-6 top-16 w-[2px] h-8 bg-gradient-to-b from-[#6366F1] to-[#8B5CF6] opacity-30" />
                  )}

                  <div className="glass rounded-xl p-6 card-glow text-center relative z-10">
                    {/* Step number */}
                    <span className="text-xs font-mono font-bold text-[#6366F1] tracking-wider">
                      STEP {step.number}
                    </span>

                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#6366F1]/20 to-[#A855F7]/20 flex items-center justify-center mx-auto my-4">
                      <Icon className="h-7 w-7 text-[#8B5CF6]" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-[#FAFAFA] mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
