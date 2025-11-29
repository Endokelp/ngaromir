"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Volunteer() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        school: "",
        skills: "",
        availability: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("https://formspree.io/f/xnnvrwbb", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert("Thank you for your interest in volunteering! We'll get back to you soon.");
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    school: "",
                    skills: "",
                    availability: "",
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

    const opportunities = [
        {
            title: "Engineering & Design",
            description: "Work on 3D modeling, circuit design, and prototyping of solar flashlights.",
            tasks: ["CAD design and 3D printing", "Circuit assembly and testing", "Product improvement iterations"]
        },
        {
            title: "Business & Operations",
            description: "Help with project management, partnerships, and organizational growth.",
            tasks: ["Partnership development", "Project coordination", "Financial planning"]
        },
        {
            title: "Advocacy & Outreach",
            description: "Raise awareness about energy poverty and promote our mission.",
            tasks: ["Social media management", "Event organization", "Community presentations"]
        },
        {
            title: "Content & Communications",
            description: "Create compelling content to share our story and impact.",
            tasks: ["Blog writing and editing", "Video content creation", "Website maintenance"]
        },
        {
            title: "Fundraising",
            description: "Help secure funding for our solar flashlight distribution program.",
            tasks: ["Grant writing", "Fundraising events", "Donor relations"]
        },
        {
            title: "Research & Impact",
            description: "Measure and analyze the impact of our programs on student outcomes.",
            tasks: ["Data collection and analysis", "Impact reporting", "Research assistance"]
        },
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
                        Volunteer With Us
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        Join our team of passionate students making a real difference in the lives of children around the world.
                    </p>
                </div>
            </section>

            {/* Why Volunteer Section */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-dark mb-8">Why Volunteer With Flash Forward?</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="bg-solar-gold/20 rounded-lg p-6">
                                    <div className="text-2xl mb-4">🤝</div>
                                    <h3 className="text-xl font-semibold text-dark mb-2">Make Real Impact</h3>
                                    <p className="text-dark/70">Help design and distribute solar flashlights that directly improve educational outcomes for students in Ghana.</p>
                                </div>
                                <div className="bg-solar-gold/20 rounded-lg p-6">
                                    <div className="text-2xl mb-4">🔧</div>
                                    <h3 className="text-xl font-semibold text-dark mb-2">Gain STEM Skills</h3>
                                    <p className="text-dark/70">Learn 3D modeling, circuit design, soldering, and project management through hands-on experience.</p>
                                </div>
                                <div className="bg-solar-gold/20 rounded-lg p-6">
                                    <div className="text-2xl mb-4">👥</div>
                                    <h3 className="text-xl font-semibold text-dark mb-2">Build Community</h3>
                                    <p className="text-dark/70">Connect with like-minded students who share your passion for social impact and innovation.</p>
                                </div>
                                <div className="bg-solar-gold/20 rounded-lg p-6">
                                    <div className="text-2xl mb-4">🏆</div>
                                    <h3 className="text-xl font-semibold text-dark mb-2">Develop Leadership</h3>
                                    <p className="text-dark/70">Take on leadership roles in various projects and build your resume with meaningful experience.</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-offwhite rounded-lg aspect-video overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop"
                                alt="Student volunteers working together on a project"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Volunteer Opportunities */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-dark mb-12 text-center">Volunteer Opportunities</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {opportunities.map((opp) => (
                            <div key={opp.title} className="bg-white rounded-lg shadow-lg p-6">
                                <h3 className="text-xl font-semibold text-dark mb-3">{opp.title}</h3>
                                <p className="text-dark/70 mb-4">{opp.description}</p>
                                <ul className="text-dark/70 text-sm space-y-1">
                                    {opp.tasks.map((task) => (
                                        <li key={task}>• {task}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Form */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-dark mb-8 text-center">Apply to Volunteer</h2>
                    
                    <div className="max-w-2xl mx-auto bg-offwhite rounded-lg p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-dark/70 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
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
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-dark/70 mb-2">
                                        Phone Number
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
                                <div>
                                    <label htmlFor="school" className="block text-sm font-medium text-dark/70 mb-2">
                                        School/Organization
                                    </label>
                                    <input
                                        type="text"
                                        id="school"
                                        name="school"
                                        value={formData.school}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="skills" className="block text-sm font-medium text-dark/70 mb-2">
                                    Area of Interest *
                                </label>
                                <select
                                    id="skills"
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                >
                                    <option value="">Select an area</option>
                                    <option value="Engineering & Design">Engineering & Design</option>
                                    <option value="Business & Operations">Business & Operations</option>
                                    <option value="Advocacy & Outreach">Advocacy & Outreach</option>
                                    <option value="Content & Communications">Content & Communications</option>
                                    <option value="Fundraising">Fundraising</option>
                                    <option value="Research & Impact">Research & Impact</option>
                                </select>
                            </div>
                            
                            <div>
                                <label htmlFor="availability" className="block text-sm font-medium text-dark/70 mb-2">
                                    Availability
                                </label>
                                <select
                                    id="availability"
                                    name="availability"
                                    value={formData.availability}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                >
                                    <option value="">Select availability</option>
                                    <option value="1-2 hours/week">1-2 hours/week</option>
                                    <option value="3-5 hours/week">3-5 hours/week</option>
                                    <option value="5+ hours/week">5+ hours/week</option>
                                    <option value="Flexible">Flexible</option>
                                </select>
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-dark/70 mb-2">
                                    Why do you want to volunteer? *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-solar-gold"
                                    placeholder="Tell us about yourself and why you're interested in volunteering..."
                                />
                            </div>
                            
                            <div className="text-center">
                                <Button type="submit" className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold px-8 py-3">
                                    Submit Application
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
