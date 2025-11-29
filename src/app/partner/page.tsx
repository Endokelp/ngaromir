"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Partner() {
    const [formData, setFormData] = useState({
        organizationName: "",
        contactName: "",
        email: "",
        phone: "",
        organizationType: "",
        location: "",
        partnershipInterest: "",
        existingPrograms: "",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("https://formspree.io/f/mjkrzlea", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert("Thank you for your interest in partnering with us! We'll get back to you soon.");
                setFormData({
                    organizationName: "",
                    contactName: "",
                    email: "",
                    phone: "",
                    organizationType: "",
                    location: "",
                    partnershipInterest: "",
                    existingPrograms: "",
                    message: ""
                });
            } else {
                alert("There was an error submitting your form. Please try again.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("There was an error submitting your form. Please try again.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const partnerTypes = [
        {
            title: "Educational Institutions",
            description: "Schools, universities, and educational NGOs focused on improving student outcomes.",
            benefits: ["Distribution partnerships", "Program integration", "Community outreach", "Impact measurement"]
        },
        {
            title: "Corporate Partners",
            description: "Companies committed to social responsibility and sustainable development goals.",
            benefits: ["CSR program integration", "Employee engagement", "Technology partnerships", "Funding opportunities"]
        },
        {
            title: "Local Organizations",
            description: "Community-based organizations in target regions for distribution and impact.",
            benefits: ["Local distribution networks", "Community needs assessment", "Cultural adaptation", "Long-term sustainability"]
        },
        {
            title: "Research Institutions",
            description: "Universities and research centers focused on sustainable technology and development.",
            benefits: ["Technology improvement", "Impact studies", "Academic publications", "Grant collaborations"]
        },
    ];

    const currentPartners = [
        { name: "Sammamish High School", subtitle: "Builders Club & Engineering Program" },
        { name: "Ghana Education Network", subtitle: "Local Distribution Partner" },
        { name: "Local Churches", subtitle: "Malawi & Ghana Distribution" },
        { name: "Thrive Consulting", subtitle: "Strategic Advisory" },
    ];

    return (
        <main className="flex min-h-screen flex-col">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-white">
                <div className="container flex h-20 items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="h-10 w-10 bg-solar-gold rounded-full flex items-center justify-center font-bold text-dark">
                            FF
                        </div>
                        <span className="font-bold text-xl hidden sm:inline-block text-dark">
                            Flash Forward
                        </span>
                    </Link>
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-solar-gold text-dark/70">Home</Link>
                        <Link href="/about" className="transition-colors hover:text-solar-gold text-dark/70">About</Link>
                        <Link href="/impact" className="transition-colors hover:text-solar-gold text-dark/70">Our Impact</Link>
                        <Link href="/blog" className="transition-colors hover:text-solar-gold text-dark/70">Blog</Link>
                        <Link href="/contact" className="transition-colors hover:text-solar-gold text-dark/70">Contact</Link>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <Button variant="default" className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Donate</Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6 text-center">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6">
                        Partner With Us
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        Join our network of organizations committed to bringing light and education to communities in need.
                    </p>
                </div>
            </section>

            {/* Why Partner Section */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-dark mb-8">Why Partner With Flash Forward?</h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="bg-solar-gold/20 rounded-lg p-3 mr-4">
                                        <span className="text-solar-gold text-xl">🌍</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-dark mb-2">Global Impact</h3>
                                        <p className="text-dark/70">Reach more communities and amplify your organization&apos;s social impact through our established distribution network.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-solar-gold/20 rounded-lg p-3 mr-4">
                                        <span className="text-solar-gold text-xl">💡</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-dark mb-2">Innovation Access</h3>
                                        <p className="text-dark/70">Access cutting-edge solar technology and student-driven innovation for sustainable development projects.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-solar-gold/20 rounded-lg p-3 mr-4">
                                        <span className="text-solar-gold text-xl">👥</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-dark mb-2">Community Engagement</h3>
                                        <p className="text-dark/70">Connect with passionate student volunteers and expand your community outreach capabilities.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-solar-gold/20 rounded-lg p-3 mr-4">
                                        <span className="text-solar-gold text-xl">📊</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-dark mb-2">Measurable Results</h3>
                                        <p className="text-dark/70">Track and measure educational outcomes with our comprehensive impact assessment tools.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-offwhite rounded-lg aspect-video overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                                alt="Team collaboration and partnership meeting"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Partner Types */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-dark mb-12 text-center">Partnership Opportunities</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {partnerTypes.map((type) => (
                            <div key={type.title} className="bg-white rounded-lg shadow-lg p-6">
                                <h3 className="text-xl font-semibold text-dark mb-3">{type.title}</h3>
                                <p className="text-dark/70 mb-4">{type.description}</p>
                                <ul className="text-dark/70 text-sm space-y-2">
                                    {type.benefits.map((benefit) => (
                                        <li key={benefit}>• {benefit}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Current Partners */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-dark mb-12 text-center">Our Current Partners</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {currentPartners.map((partner) => (
                            <div key={partner.name} className="text-center">
                                <div className="bg-offwhite rounded-lg p-6 mb-4 aspect-square flex items-center justify-center">
                                    <span className="text-dark/40 text-4xl">🤝</span>
                                </div>
                                <h3 className="text-lg font-semibold text-dark mb-2">{partner.name}</h3>
                                <p className="text-dark/70">{partner.subtitle}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial */}
            <section className="w-full py-16 bg-solar-gold/20">
                <div className="container px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-xl text-dark/70 italic mb-6">
                            &quot;Working with Flash Forward has been incredible. These students don&apos;t just dream about changing the world – they actually do it. Their innovative approach to solving real problems through sustainable technology is exactly what our communities need.&quot;
                        </p>
                        <div>
                            <p className="font-semibold text-dark">Shreyas Prabhu</p>
                            <p className="text-dark/70">Founder, Sammamish Builders Club</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partnership Application Form */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-dark mb-8 text-center">Apply for Partnership</h2>
                    
                    <div className="max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="organizationName" className="block text-sm font-medium text-dark/70 mb-2">
                                        Organization Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="organizationName"
                                        name="organizationName"
                                        value={formData.organizationName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contactName" className="block text-sm font-medium text-dark/70 mb-2">
                                        Contact Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="contactName"
                                        name="contactName"
                                        value={formData.contactName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-dark/70 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-dark/70 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="organizationType" className="block text-sm font-medium text-dark/70 mb-2">
                                        Organization Type *
                                    </label>
                                    <select
                                        id="organizationType"
                                        name="organizationType"
                                        value={formData.organizationType}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    >
                                        <option value="">Select type</option>
                                        <option value="Educational Institution">Educational Institution</option>
                                        <option value="Corporation">Corporation</option>
                                        <option value="NGO/Nonprofit">NGO/Nonprofit</option>
                                        <option value="Government">Government</option>
                                        <option value="Research Institution">Research Institution</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="location" className="block text-sm font-medium text-dark/70 mb-2">
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                        placeholder="City, Country"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="partnershipInterest" className="block text-sm font-medium text-dark/70 mb-2">
                                    Partnership Interest *
                                </label>
                                <select
                                    id="partnershipInterest"
                                    name="partnershipInterest"
                                    value={formData.partnershipInterest}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                >
                                    <option value="">Select interest</option>
                                    <option value="Distribution Partnership">Distribution Partnership</option>
                                    <option value="Funding/Sponsorship">Funding/Sponsorship</option>
                                    <option value="Technology Collaboration">Technology Collaboration</option>
                                    <option value="Research Partnership">Research Partnership</option>
                                    <option value="Volunteer Programs">Volunteer Programs</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-dark/70 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    placeholder="Describe how you envision partnering with Flash Forward and the mutual benefits..."
                                />
                            </div>
                            
                            <div className="text-center">
                                <Button type="submit" className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold px-8 py-3">
                                    Submit Partnership Application
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full py-12 bg-dark text-white">
                <div className="container px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg text-solar-gold">Flash Forward Foundation</h4>
                        <p className="text-sm text-white/60">
                            Student-led nonprofit delivering solar-powered light to kids in off-grid communities.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg">About Us</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="/about" className="hover:text-solar-gold">Our Mission</Link></li>
                            <li><Link href="/blog" className="hover:text-solar-gold">Blog</Link></li>
                            <li><Link href="/team" className="hover:text-solar-gold">Our Team</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg">Get Involved</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="https://gofund.me/436b67db" target="_blank" className="hover:text-solar-gold">Donate</Link></li>
                            <li><Link href="/volunteer" className="hover:text-solar-gold">Volunteer</Link></li>
                            <li><Link href="/partner" className="hover:text-solar-gold">Partner</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg">Contact</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="mailto:flashforwardnp@gmail.com" className="hover:text-solar-gold">flashforwardnp@gmail.com</Link></li>
                            <li>Bellevue, WA</li>
                            <li><Link href="https://instagram.com/flashforwardfoundation" target="_blank" className="hover:text-solar-gold">@flashforwardfoundation</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="container px-4 md:px-6 mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/50">
                    © 2025 Flash Forward Foundation. All rights reserved. Flash Forward is a 501(c)(3) nonprofit organization.
                </div>
            </footer>
        </main>
    );
}
