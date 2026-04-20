import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const faqs = [
    {
        question: 'How do I create an account on Inqoins?',
        answer: 'Simply click "Create Free Account" on our homepage, enter your email and phone number, complete basic KYC verification, and you\'re ready to start trading. The entire process takes less than 5 minutes.'
    },
    {
        question: 'What payment methods do you accept?',
        answer: 'We accept Bank Transfer, Mobile Money (MoMo), and Card Payments across all our supported countries. Each country has specific options tailored to local preferences.'
    },
    {
        question: 'Are there any hidden fees?',
        answer: 'No. Inqoins charges zero transaction fees. What you see is what you pay. We believe in complete transparency with our users.'
    },
    {
        question: 'How long do withdrawals take?',
        answer: 'Withdrawals are processed instantly for most payment methods. Bank transfers typically complete within 5-10 minutes, while Mobile Money is instant.'
    },
    {
        question: 'Is Inqoins regulated?',
        answer: 'Yes. We operate in full compliance with local regulations across all 6 African countries. We enforce strict KYC and AML policies.'
    },
    {
        question: 'How do I contact customer support?',
        answer: 'Our support team is available 24/7 via live chat in the app, email at support@inqoins.com, or through our help center. Response time is typically under 2 minutes.'
    }
]

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <section className="py-24 bg-page">
            <div className="max-w-3xl mx-auto px-6">
                
                {/* Section Header */}
                <motion.div 
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3">
                        Common questions
                    </h2>
                    <p className="text-ink-muted">
                        Everything you need to know about trading on Inqoins
                    </p>
                </motion.div>

                {/* FAQ List */}
                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="bg-card border border-line rounded-xl overflow-hidden"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.3 }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-5 text-left hover:bg-card-alt transition-colors duration-200"
                            >
                                <span className="font-semibold text-ink">{faq.question}</span>
                                <ChevronDown 
                                    size={18} 
                                    className={`text-ink-muted transition-transform duration-300 ${
                                        openIndex === index ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="border-t border-line"
                                    >
                                        <p className="p-5 text-sm text-ink-muted leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Still have questions */}
                <motion.div 
                    className="mt-12 text-center p-8 bg-card-alt rounded-xl"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    <HelpCircle size={24} className="text-brand mx-auto mb-3" />
                    <p className="text-ink font-medium mb-1">Still have questions?</p>
                    <p className="text-sm text-ink-muted mb-4">
                        Our support team is available 24/7 to help you
                    </p>
                    <NavLink
                        to="/contact"
                        className="inline-flex items-center gap-2 text-brand hover:text-brand-hover text-sm font-medium transition-colors"
                    >
                        Contact support
                        <ChevronDown size={14} className="rotate-270" />
                    </NavLink>
                </motion.div>
            </div>
        </section>
    )
}