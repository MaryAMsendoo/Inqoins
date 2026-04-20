import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Users, Shield } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const testimonials = [
    {
        name: 'Sarah Johnson',
        location: 'Lagos, Nigeria',
        role: 'Business Owner',
        text: 'Inqoins has transformed how I receive international payments. The rates are fair, and money hits my bank account in minutes. Best platform in Africa!',
        rating: 5,
        avatar: 'https://i.pravatar.cc/100?img=1',
        flagCode: 'ng'
    },
    {
        name: 'Michael Osei',
        location: 'Accra, Ghana',
        role: 'Crypto Trader',
        text: 'I\'ve tried multiple exchanges, but Inqoins stands out. Zero fees, instant USDT withdrawals, and their support team is always available 24/7.',
        rating: 5,
        avatar: 'https://i.pravatar.cc/100?img=4',
        flagCode: 'gh'
    },
    {
        name: 'Thabo Molefe',
        location: 'Gaborone, Botswana',
        role: 'Freelancer',
        text: 'Finally a platform that understands African needs. Local currency support and mobile money options make trading so much easier.',
        rating: 4,
        avatar: 'https://i.pravatar.cc/100?img=7',
        flagCode: 'bw'
    },
]

export default function Testimonials() {
    return (
        <section className="py-24 bg-gradient-to-b from-white to-blue-50">
            <div className="max-w-6xl mx-auto px-6">
                
                {/* Section Header */}
                <motion.div 
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">
                        Testimonials
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
                        Trusted by{' '}
                        <span className="bg-gradient-to-r from-purple-900 to-blue-600 bg-clip-text text-transparent">
                            50,000+ traders
                        </span>
                    </h2>
                    <p className="text-ink-muted max-w-2xl mx-auto">
                        Here's what our users have to say about trading on Inqoins
                    </p>
                </motion.div>

               

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            className="bg-card border border-line rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -4 }}
                        >
                            {/* Quote Icon */}
                            <Quote size={28} className="text-brand opacity-30 mb-4" />
                            
                            {/* Testimonial Text */}
                            <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                "{testimonial.text}"
                            </p>
                            
                            {/* Rating Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star 
                                        key={i} 
                                        size={14} 
                                        className={i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                                    />
                                ))}
                            </div>
                            
                            {/* User Info */}
                            <div className="flex items-center gap-3 pt-4 border-t border-line">
                                <img 
                                    src={testimonial.avatar} 
                                    alt={testimonial.name}
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                    <p className="font-semibold text-ink text-sm">{testimonial.name}</p>
                                    <div className="flex items-center gap-1">
                                        <img 
                                            src={`https://flagcdn.com/w20/${testimonial.flagCode}.png`}
                                            alt={testimonial.location}
                                            className="w-3 h-2 rounded-sm"
                                        />
                                        <p className="text-xs text-ink-muted">{testimonial.location}</p>
                                    </div>
                                    <p className="text-xs text-ink-faint mt-0.5">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Badge */}
                <motion.div 
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <div className="inline-flex items-center gap-3 bg-card border border-line rounded-full px-6 py-3">
                        <Shield size={16} className="text-brand" />
                        <span className="text-sm text-ink-muted">Join thousands of satisfied traders</span>
                        <NavLink to="/signup" className="text-sm font-semibold text-brand hover:underline">
                            Get Started →
                        </NavLink>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}