'use client';

import { motion } from 'framer-motion';
import {
  Megaphone,
  Palette,
  PencilRuler,
  Cpu,
  Code,
  Briefcase,
  Users,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Megaphone,
    title: 'Marketing',
    description:
      'Strategic marketing campaigns that drive awareness, engagement, and conversions. From digital advertising to content strategy, we create data-driven campaigns that deliver measurable ROI.',
  },
  {
    icon: Palette,
    title: 'Branding',
    description:
      'Build a brand identity that resonates with your audience and stands out in the market. We craft visual identities, brand strategies, and messaging frameworks that create lasting impressions.',
  },
  {
    icon: PencilRuler,
    title: 'Design',
    description:
      'Beautiful, functional design that converts visitors into customers. Our design team creates stunning visuals, UI/UX designs, and creative assets aligned with your business goals.',
  },
  {
    icon: Cpu,
    title: 'Technology',
    description:
      'Leverage cutting-edge technology solutions to streamline operations and scale efficiently. From cloud infrastructure to system integrations, we build the tech backbone your business needs.',
  },
  {
    icon: Code,
    title: 'Software Development',
    description:
      'Custom software solutions built with modern tech stacks and best practices. Full-stack development from MVP to enterprise-grade applications, with clean code and scalable architecture.',
  },
  {
    icon: Briefcase,
    title: 'Business Consulting',
    description:
      'Expert guidance to navigate challenges and seize opportunities for growth. Strategic planning, market analysis, and operational optimization tailored to your business context.',
  },
  {
    icon: Users,
    title: 'HR Services',
    description:
      'Build and manage high-performing teams with strategic HR solutions. From talent acquisition to employee engagement, we help you create an organizational culture that drives results.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-32" aria-label="Services">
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
            Our Services
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
            End-to-end solutions to accelerate your business growth
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group glass rounded-xl p-6 card-glow hover:bg-white/[0.07] transition-all duration-300 flex flex-col"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#6366F1]/20 to-[#A855F7]/20 flex items-center justify-center mb-5 group-hover:from-[#6366F1]/30 group-hover:to-[#A855F7]/30 transition-all">
                  <Icon className="h-6 w-6 text-[#8B5CF6]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#FAFAFA] mb-3 group-hover:text-gradient transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4 flex-1">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#consultation"
                  className="inline-flex items-center text-sm font-medium text-[#6366F1] hover:text-[#8B5CF6] transition-colors group/link"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
