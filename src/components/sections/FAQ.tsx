'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What services does UnderGrads Media offer?',
    answer:
      'We provide comprehensive business solutions including marketing, branding, design, technology consulting, software development, business consulting, and HR services. Each service is tailored to meet the specific needs of startups, SMEs, and growing enterprises.',
  },
  {
    question: 'How is UnderGrads different from traditional agencies?',
    answer:
      "Unlike traditional agencies that specialize in one area, we offer end-to-end solutions with dedicated cross-functional teams. This means faster execution, transparent communication, and a single partner for all your growth needs — from strategy to implementation.",
  },
  {
    question: 'What industries do you work with?',
    answer:
      "We work across diverse industries including technology, e-commerce, SaaS, healthcare, education, fintech, and professional services. Our team adapts strategies and solutions to each industry's unique challenges and opportunities.",
  },
  {
    question: 'How do you measure and report results?',
    answer:
      'We believe in full transparency. Clients get access to real-time dashboards, weekly progress reports, and direct communication channels. We track KPIs aligned with your business goals and provide detailed analytics on campaign and project performance.',
  },
  {
    question: 'What is the typical project timeline?',
    answer:
      'Timelines vary based on project scope. A branding project typically takes 4-6 weeks, a marketing campaign 2-4 weeks to launch, and software development 8-16 weeks. During our discovery phase, we provide a detailed timeline with clear milestones.',
  },
  {
    question: 'Do you offer free consultations?',
    answer:
      "Yes! We offer a complimentary 30-minute consultation where we discuss your business challenges, goals, and how our solutions can help. There's no obligation — it's our way of showing you the value we bring before you commit.",
  },
];

export default function FAQ() {
  return (
    <section className="relative py-20 md:py-32" aria-label="FAQ">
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
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-xl px-6 border-0 data-[state=open]:bg-white/[0.07] transition-colors"
              >
                <AccordionTrigger className="text-left text-[#FAFAFA] font-medium hover:no-underline hover:text-[#8B5CF6] py-5 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#A1A1AA] leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
