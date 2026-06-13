'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const businessTypes = ['Startup', 'SME', 'Enterprise', 'Agency', 'Other'];
const budgetRanges = [
  'Under ₹50,000',
  '₹50,000 - ₹2,00,000',
  '₹2,00,000 - ₹5,00,000',
  '₹5,00,000 - ₹10,00,000',
  '₹10,00,000+',
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  requirements: string;
  budgetRange: string;
}

export default function Consultation() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    requirements: '',
    budgetRange: '',
  });

  const totalSteps = 3;

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim() !== '' && formData.email.trim() !== '';
      case 2:
        return formData.phone.trim() !== '' && formData.businessType !== '';
      case 3:
        return formData.requirements.trim() !== '';
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  if (submitted) {
    return (
      <section
        id="consultation"
        className="relative py-20 md:py-32"
        aria-label="Consultation"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-12"
          >
            <div className="w-16 h-16 rounded-full bg-[#10B981]/20 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#FAFAFA] mb-3">
              Thank You!
            </h3>
            <p className="text-[#A1A1AA]">
              We&apos;ve received your consultation request. Our team will reach
              out to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="consultation"
      className="relative py-20 md:py-32"
      aria-label="Consultation"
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
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#FAFAFA] mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-2xl mx-auto">
            Take the first step toward transforming your business
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="gradient-border rounded-2xl">
            <div className="glass rounded-2xl p-6 md:p-10">
              {/* Progress Indicator */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <div key={i} className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                          i + 1 <= step
                            ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white'
                            : 'bg-white/5 text-[#71717A] border border-[#3F3F46]'
                        }`}
                      >
                        {i + 1}
                      </div>
                      {i < totalSteps - 1 && (
                        <div
                          className={`w-12 sm:w-20 md:w-32 h-[2px] mx-1 transition-all duration-300 ${
                            i + 1 < step
                              ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]'
                              : 'bg-[#3F3F46]'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-[#71717A]">
                  Step {step} of {totalSteps}
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-5">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-sm font-medium text-[#A1A1AA] mb-2 block"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        className="bg-white/5 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 h-11"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-[#A1A1AA] mb-2 block"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="bg-white/5 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 h-11"
                      />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-sm font-medium text-[#A1A1AA] mb-2 block"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className="bg-white/5 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 h-11"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-[#A1A1AA] mb-2 block">
                        Business Type
                      </Label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {businessTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => updateField('businessType', type)}
                            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                              formData.businessType === type
                                ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white'
                                : 'bg-white/5 text-[#A1A1AA] border border-[#3F3F46] hover:border-[#71717A] hover:text-[#FAFAFA]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <Label
                        htmlFor="requirements"
                        className="text-sm font-medium text-[#A1A1AA] mb-2 block"
                      >
                        Tell us about your requirements
                      </Label>
                      <Textarea
                        id="requirements"
                        placeholder="Describe your project, goals, and any specific requirements..."
                        value={formData.requirements}
                        onChange={(e) =>
                          updateField('requirements', e.target.value)
                        }
                        rows={4}
                        className="bg-white/5 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 resize-none"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-[#A1A1AA] mb-2 block">
                        Budget Range
                      </Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {budgetRanges.map((range) => (
                          <button
                            key={range}
                            type="button"
                            onClick={() => updateField('budgetRange', range)}
                            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-left ${
                              formData.budgetRange === range
                                ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white'
                                : 'bg-white/5 text-[#A1A1AA] border border-[#3F3F46] hover:border-[#71717A] hover:text-[#FAFAFA]'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    step === 1
                      ? 'text-[#3F3F46] cursor-not-allowed'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>

                <Button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className={`font-semibold px-6 py-2.5 rounded-lg transition-all ${
                    isStepValid()
                      ? 'bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] hover:opacity-90 text-white'
                      : 'bg-white/5 text-[#71717A] cursor-not-allowed'
                  }`}
                >
                  {step === totalSteps ? 'Submit' : 'Continue'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-8"
          >
            <p className="text-sm text-[#71717A] mb-3">
              Prefer a quick chat instead?
            </p>
            <Button
              asChild
              variant="outline"
              className="border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/10 hover:border-[#10B981]/50 px-6 py-2.5 rounded-lg"
            >
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
