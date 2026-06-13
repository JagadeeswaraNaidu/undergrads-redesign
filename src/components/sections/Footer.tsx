'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Instagram, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  services: [
    { label: 'Marketing', href: '#services' },
    { label: 'Branding', href: '#services' },
    { label: 'Design', href: '#services' },
    { label: 'Technology', href: '#services' },
    { label: 'Software Development', href: '#services' },
    { label: 'Business Consulting', href: '#services' },
    { label: 'HR Services', href: '#services' },
  ],
  resources: [
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'FAQs', href: '#' },
    { label: 'Documentation', href: '#' },
  ],
  company: [
    { label: 'About', href: '#why-us' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#consultation' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#050507] border-t border-white/5" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366F1] via-[#8B5CF6] to-[#A855F7] flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <span className="text-[#FAFAFA] font-semibold text-lg tracking-tight">
                Under<span className="text-gradient">Grads</span>
              </span>
            </a>
            <p className="text-sm text-[#71717A] leading-relaxed mb-6 max-w-xs">
              Helping businesses scale through marketing, technology & growth
              consulting. Your partner for strategic execution and measurable
              results.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-[#71717A] hover:text-[#FAFAFA] hover:bg-white/10 hover:border-white/10 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#71717A] hover:text-[#A1A1AA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#71717A] hover:text-[#A1A1AA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-semibold text-[#FAFAFA] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#71717A] hover:text-[#A1A1AA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 pt-8 border-t border-white/5"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="text-sm font-semibold text-[#FAFAFA] mb-1">
                Stay Updated
              </h4>
              <p className="text-sm text-[#71717A]">
                Get insights on growth, marketing, and technology.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-2 w-full sm:w-auto"
            >
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 h-10 w-full sm:w-64"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:opacity-90 text-white h-10 px-4 shrink-0"
              >
                {subscribed ? 'Subscribed!' : <Send className="h-4 w-4" />}
              </Button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#71717A]">
            &copy; {new Date().getFullYear()} UnderGrads Media. All rights
            reserved.
          </p>
          <p className="text-xs text-[#71717A]">
            Designed with excellence by{' '}
            <span className="text-[#8B5CF6]">UnderGrads Media</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
