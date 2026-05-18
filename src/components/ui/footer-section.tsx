'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

interface FooterLink {
	title: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
	label: string;
	links: FooterLink[];
}

const footerLinks: FooterSection[] = [
	{
		label: 'Quick Links',
		links: [
			{ title: 'Home', href: '#home' },
			{ title: 'Plans', href: '#pricing' },
			{ title: 'Trainers', href: '#trainers' },
			{ title: 'Gallery', href: '#gallery' },
		],
	},
	{
		label: 'Legal',
		links: [
			{ title: 'Privacy Policy', href: '#' },
			{ title: 'Terms of Service', href: '#' },
			{ title: 'Cancellation Policy', href: '#' },
		],
	},
];

export function Footer() {
	return (
		<footer className="relative w-full border-t border-white/10 bg-[#0a0a0a] px-6 py-12 lg:py-16">
			{/* Top subtle glow line */}
			<div className="bg-orange-500/20 absolute top-0 right-1/2 left-1/2 h-px w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md" />
            <div className="bg-gradient-to-r from-transparent via-orange-500/50 to-transparent absolute top-0 right-1/2 left-1/2 h-px w-1/2 -translate-x-1/2" />

			<div className="mx-auto max-w-7xl grid w-full gap-12 lg:grid-cols-12 lg:gap-8">
                
                {/* Column 1: Brand & Connect With Us */}
				<AnimatedContainer className="space-y-6 lg:col-span-4">
                    <div className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
                        <path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>
                        </svg>
                        <span className="text-2xl font-bold uppercase tracking-wide text-white">IronForge</span>
                    </div>
                    
                    <div className="space-y-4 pt-2">
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Connect With Us</h3>
                        <ul className="text-white/60 space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="size-5 text-orange-500 shrink-0 mt-0.5" />
                                <span>123 Fitness Avenue, MG Road<br/>Kochi, Kerala 682015</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="size-5 text-orange-500 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="size-5 text-orange-500 shrink-0" />
                                <span>hello@ironforge.gym</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <a href="#" className="p-2 rounded-full bg-white/5 text-white/70 hover:bg-orange-500 hover:text-white transition-all"><FaFacebook className="size-5" /></a>
                        <a href="#" className="p-2 rounded-full bg-white/5 text-white/70 hover:bg-orange-500 hover:text-white transition-all"><FaInstagram className="size-5" /></a>
                        <a href="#" className="p-2 rounded-full bg-white/5 text-white/70 hover:bg-orange-500 hover:text-white transition-all"><FaYoutube className="size-5" /></a>
                        <a href="#" className="p-2 rounded-full bg-white/5 text-white/70 hover:bg-orange-500 hover:text-white transition-all"><FaLinkedin className="size-5" /></a>
                    </div>
				</AnimatedContainer>

                {/* Column 2: Links */}
				<div className="grid grid-cols-2 gap-8 lg:col-span-3">
					{footerLinks.map((section, index) => (
						<AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
							<div>
								<h3 className="text-sm font-semibold text-white uppercase tracking-wider">{section.label}</h3>
								<ul className="text-white/60 mt-4 space-y-3 text-sm">
									{section.links.map((link) => (
										<li key={link.title}>
											<a
												href={link.href}
												className="hover:text-orange-400 inline-flex items-center transition-all duration-300"
											>
												{link.icon && <link.icon className="me-2 size-4" />}
												{link.title}
											</a>
										</li>
									))}
								</ul>
							</div>
						</AnimatedContainer>
					))}
				</div>

                {/* Column 3: Map */}
                <AnimatedContainer delay={0.3} className="lg:col-span-5 h-64 lg:h-full min-h-[250px] w-full rounded-2xl overflow-hidden border border-white/10 relative">
                    <iframe 
                        src="https://maps.google.com/maps?q=MG%20Road,%20Kochi,%20Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(85%) contrast(85%)" }} 
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Gym Location"
                    ></iframe>
                </AnimatedContainer>
			</div>

            <AnimatedContainer delay={0.4} className="mx-auto max-w-7xl mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-4">
                <p className="text-white/40 text-sm">
                    © {new Date().getFullYear()} IronForge Gym. All rights reserved.
                </p>
            </AnimatedContainer>
		</footer>
	);
};

type ViewAnimationProps = {
	delay?: number;
	className?: ComponentProps<typeof motion.div>['className'];
	children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
	const shouldReduceMotion = useReducedMotion();

	if (shouldReduceMotion) {
		return <div className={className}>{children}</div>;
	}

	return (
		<motion.div
			initial={{ filter: 'blur(4px)', translateY: 10, opacity: 0 }}
			whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={{ delay, duration: 0.8 }}
			className={className}
		>
			{children}
		</motion.div>
	);
};
