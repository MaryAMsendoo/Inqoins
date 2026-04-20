import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Building2, CheckCircle, ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function SecuritySection() {
    return (
        <section className="py-24 bg-page">
            <div className="max-w-6xl mx-auto px-6">
                
                {/* Section Header - Clean and minimal */}
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
                        Enterprise-grade protection
                    </h2>
                    <p className="text-ink-muted max-w-xl mx-auto">
                        Your assets are secured by institutional infrastructure
                    </p>
                </motion.div>

                {/* BitGo Partnership - Clean card */}
                <motion.div 
                    className="max-w-2xl mx-auto bg-card border border-line rounded-xl p-6 mb-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Shield size={24} className="text-ink" />
                            </div>
                            <div>
                                <p className="text-sm text-ink-muted">Custody partner</p>
                                <p className="text-xl font-bold text-ink">BitGo</p>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-line hidden md:block"></div>
                        <div className="flex items-center gap-6">
                            <div>
                                <p className="text-sm text-ink-muted">Insurance</p>
                                <p className="text-lg font-semibold text-ink">$250M+</p>
                            </div>
                            
                        </div>
                    </div>
                </motion.div>

                {/* Two column layout - More mature */}
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    {/* Left - Key security features */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-lg font-semibold text-ink mb-4">Key security measures</h3>
                        <div className="space-y-3">
                            {[
                                'Multi-signature wallet architecture',
                                '256-bit encryption for all transactions',
                                'Real-time fraud monitoring',
                                'Biometric authentication available'
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle size={16} className="text-green-600" />
                                    <span className="text-sm text-ink-muted">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right - Compliance */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-lg font-semibold text-ink mb-4">Regulatory compliance</h3>
                        <div className="space-y-3">
                            {[
                                'Full KYC verification process',
                                'AML policy enforcement',
                                'Operating licenses across Africa',
                                'Regular third-party audits'
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle size={16} className="text-green-600" />
                                    <span className="text-sm text-ink-muted">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

               

                {/* Simple CTA */}
                <motion.div 
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                >
                    <NavLink
                        to="/signup"
                        className="inline-flex items-center gap-2 text-brand hover:text-brand-hover font-medium text-sm transition-colors"
                    >
                        Create free account
                        <ArrowRight size={14} />
                    </NavLink>
                </motion.div>
            </div>
        </section>
    )
}