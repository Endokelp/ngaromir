import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export default function Impact() {
    const testimonials = [
        {
            name: "Akosua Mensah",
            age: 14,
            location: "Rural Ghana",
            quote: "Before the solar flashlight, I could only study when the sun was out. Now I can do my homework at night and my grades have improved so much. I want to become a doctor to help my community.",
        },
        {
            name: "Kwame Asante",
            age: 16,
            location: "Ashanti Region, Ghana",
            quote: "The flashlight changed everything for me. I can now read my textbooks at night and prepare for exams. My dream is to become an engineer.",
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
                        <Link href="/impact" className="transition-colors hover:text-solar-gold text-solar-gold">Our Impact</Link>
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
                        Our Impact
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        Lighting up education and transforming lives across off-grid communities in Ghana and beyond.
                    </p>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div className="bg-offwhite rounded-lg p-8">
                            <div className="text-4xl font-bold text-solar-gold mb-4">
                                <AnimatedCounter value={685} suffix="M+" duration={2} />
                            </div>
                            <div className="text-xl font-semibold text-dark mb-2">People in Energy Poverty</div>
                            <p className="text-dark/70">Worldwide without access to electricity</p>
                        </div>
                        <div className="bg-offwhite rounded-lg p-8">
                            <div className="text-4xl font-bold text-solar-gold mb-4">
                                <AnimatedCounter value={3.8} suffix="M" duration={2} decimals={1} />
                            </div>
                            <div className="text-xl font-semibold text-dark mb-2">Deaths Annually</div>
                            <p className="text-dark/70">From indoor air pollution</p>
                        </div>
                        <div className="bg-offwhite rounded-lg p-8">
                            <div className="text-4xl font-bold text-solar-gold mb-4">2-4 hrs</div>
                            <div className="text-xl font-semibold text-dark mb-2">Extra Study Time</div>
                            <p className="text-dark/70">Added daily with solar lights</p>
                        </div>
                        <div className="bg-offwhite rounded-lg p-8">
                            <div className="text-4xl font-bold text-solar-gold mb-4">
                                <AnimatedCounter value={35} suffix="%" duration={2} />
                            </div>
                            <div className="text-xl font-semibold text-dark mb-2">Reading Improvement</div>
                            <p className="text-dark/70">With adequate lighting</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-dark mb-6">
                                Student Assembly Process
                            </h3>
                            <p className="text-lg text-dark/70 mb-6">
                                Our assembly process is designed to be educational and engaging for student volunteers. Working in teams at Sammamish High School&apos;s Builders Club, students learn valuable STEM skills while contributing to a meaningful cause.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="w-8 h-8 bg-solar-gold text-dark rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
                                    <p className="text-dark/70">Solar panel integration and testing</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="w-8 h-8 bg-solar-gold text-dark rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
                                    <p className="text-dark/70">Battery installation and wiring</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="w-8 h-8 bg-solar-gold text-dark rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
                                    <p className="text-dark/70">3D-printed housing assembly</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="w-8 h-8 bg-solar-gold text-dark rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">4</div>
                                    <p className="text-dark/70">Quality control and packaging</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-lg aspect-video overflow-hidden">
                            <Image 
                                src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                                alt="Students assembling flashlights"
                                width={800}
                                height={600}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Student Stories</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.name} className="bg-offwhite rounded-lg p-8 shadow-lg">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-offwhite rounded-full flex items-center justify-center mr-4">
                                        <span className="text-dark/40">{testimonial.name.charAt(0)}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">{testimonial.name}, {testimonial.age}</h4>
                                        <p className="text-solar-gold">{testimonial.location}</p>
                                    </div>
                                </div>
                                <p className="text-dark/70 italic">&quot;{testimonial.quote}&quot;</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Distribution Map */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Distribution Regions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="rounded-lg aspect-video overflow-hidden">
                            <Image 
                                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                                alt="Ghana community"
                                width={800}
                                height={600}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-dark mb-6">Why Ghana?</h3>
                            <p className="text-lg text-dark/70 mb-6">
                                Ghana was chosen for our pilot program after extensive research identified several factors:
                            </p>
                            <ul className="space-y-3 text-dark/70">
                                <li className="flex items-start">
                                    <span className="text-solar-gold mr-2">✓</span>
                                    <span><strong>High Need:</strong> Over 2 million students lack access to electricity at home</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-solar-gold mr-2">✓</span>
                                    <span><strong>Government Support:</strong> Ministry of Education supports educational technology initiatives</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-solar-gold mr-2">✓</span>
                                    <span><strong>Stable Infrastructure:</strong> Existing networks allow for efficient distribution</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-solar-gold mr-2">✓</span>
                                    <span><strong>Local Partners:</strong> Established relationships with churches and NGOs</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-16 bg-solar-gold text-dark">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold mb-6">Help Us Expand Our Impact</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Every donation helps us bring light to more students in need.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button className="bg-dark text-white hover:bg-dark/90" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Donate Now</Link>
                        </Button>
                        <Button variant="outline" className="border-dark text-dark hover:bg-dark/10" asChild>
                            <Link href="/partner">Partner With Us</Link>
                        </Button>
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
