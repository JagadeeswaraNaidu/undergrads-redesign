'use client';

import { motion } from 'framer-motion';
import { Check, X, Zap, Headphones, Layers, MessageSquare } from 'lucide-react';

const comparisons = [
  {
    icon: Zap,
    title: 'Faster Execution',
    undergrads: 'Agile teams, quick turnarounds, 2x faster delivery',
    traditional: 'Slow processes, lengthy approval chains',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    undergrads: 'Direct access to senior strategists and developers',
    traditional: 'Account managers as middlemen',
  },
  {
    icon: Layers,
    title: 'End-to-End Services',
    undergrads: 'One team for marketing, tech, design & consulting',
    traditional: 'Multiple vendors, fragmented services',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    undergrads: 'Real-time dashboards, weekly reports, open Slack channels',
    traditional: 'Monthly reports, limited visibility',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative py-20 md:py-32"
      aria-label="Why Choose Us"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-[#0f0f14] to-[#09090B]" />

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
            Why Choose <span className="text-gradient">UnderGrads</span>?
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
            We&apos;re not your traditional agency
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comparisons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-xl p-6 card-glow"
              >
                {/* Title row */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6366F1]/20 to-[#A855F7]/20 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-[#8B5CF6]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                </div>

                {/* Comparison */}
                <div className="space-y-4">
                  {/* UnderGrads */}
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#10B981]/5 border border-[#10B981]/20">
                    <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-[#10B981] uppercase tracking-wider">
                        UnderGrads
                      </span>
                      <p className="text-sm text-[#A1A1AA] mt-1">
                        {item.undergrads}
                      </p>
                    </div>
                  </div>

                  {/* Traditional */}
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#EF4444]/5 border border-[#EF4444]/10">
                    <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#EF4444]/20 flex items-center justify-center">
                      <X className="h-3.5 w-3.5 text-[#EF4444]" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-[#EF4444] uppercase tracking-wider">
                        Traditional Agencies
                      </span>
                      <p className="text-sm text-[#71717A] mt-1">
                        {item.traditional}
                      </p>
                    </div>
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
