import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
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
                        <Link href="/about" className="transition-colors hover:text-solar-gold text-dark/70">About</Link>
                        <Link href="/impact" className="transition-colors hover:text-solar-gold text-dark/70">Our Impact</Link>
                        <Link href="/blog" className="transition-colors hover:text-solar-gold text-dark/70">Blog</Link>
                        <Link href="/volunteer" className="transition-colors hover:text-solar-gold text-dark/70">Volunteer</Link>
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
            <section className="w-full py-16 md:py-24 lg:py-32 xl:py-40 bg-green-deep text-white">
                <div className="container px-4 md:px-6 flex flex-col items-center text-center">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white">
                        Lighting the Future, One Flashlight at a Time
                    </h1>
                    <p className="mx-auto max-w-[700px] text-white/80 md:text-xl mt-6 mb-10">
                        Student-led nonprofit delivering solar-powered light to kids in off-grid communities across Ghana and beyond.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Donate Now</Link>
                        </Button>
                        <Button variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white/10" asChild>
                            <Link href="/about">Learn More</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="w-full py-16 md:py-24 lg:py-32 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-10 lg:grid-cols-2 items-center">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-dark">
                                Our Mission
                            </h2>
                            <p className="text-dark/70 md:text-lg leading-relaxed">
                                Flash Forward was founded by high school students in Washington state who recognized that educational inequality could be addressed through sustainable technology. We believe every child deserves the opportunity to learn, regardless of whether they have access to electricity.
                            </p>
                            <p className="text-dark/70 md:text-lg leading-relaxed">
                                Our solar-powered flashlights help children study after sunset, adding 2-4 extra hours of study time daily while eliminating toxic kerosene fumes.
                            </p>
                        </div>
                        <div className="mx-auto aspect-video overflow-hidden rounded-lg sm:w-full lg:order-last">
                            <Image 
                                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                                alt="Students studying with solar lights"
                                width={800}
                                height={600}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section className="w-full py-16 md:py-24 lg:py-32 bg-offwhite">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-12 text-dark">
                        Why Flashlights Matter
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center space-y-2 p-6 bg-white rounded-lg border border-dark/10">
                            <span className="text-5xl font-bold text-solar-gold">
                                <AnimatedCounter value={100} suffix="M+" duration={2} />
                            </span>
                            <span className="text-lg text-dark/70">Students Lack Electricity for Studying</span>
                        </div>
                        <div className="flex flex-col items-center space-y-2 p-6 bg-white rounded-lg border border-dark/10">
                            <span className="text-5xl font-bold text-solar-gold">2-4 hrs</span>
                            <span className="text-lg text-dark/70">Extra Study Time Daily</span>
                        </div>
                        <div className="flex flex-col items-center space-y-2 p-6 bg-white rounded-lg border border-dark/10">
                            <span className="text-5xl font-bold text-solar-gold">
                                <AnimatedCounter value={35} suffix="%" duration={2} />
                            </span>
                            <span className="text-lg text-dark/70">Improvement in Reading</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Flashlights Section */}
            <section className="w-full py-16 md:py-24 lg:py-32 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center mb-12 text-dark">
                        Benefits of Solar Flashlights
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="rounded-lg border border-dark/10 bg-white p-6 space-y-3">
                            <div className="w-12 h-12 bg-green-light/20 rounded-lg flex items-center justify-center">
                                <span className="text-green-deep text-xl">♥</span>
                            </div>
                            <h3 className="text-xl font-semibold text-dark">Health & Safety</h3>
                            <p className="text-dark/60">
                                Eliminates toxic kerosene fumes that cause millions of deaths annually. Prevents fires and burns from open flame lamps.
                            </p>
                        </div>
                        <div className="rounded-lg border border-dark/10 bg-white p-6 space-y-3">
                            <div className="w-12 h-12 bg-green-light/20 rounded-lg flex items-center justify-center">
                                <span className="text-green-deep text-xl">🌱</span>
                            </div>
                            <h3 className="text-xl font-semibold text-dark">Environmental Impact</h3>
                            <p className="text-dark/60">
                                Prevents millions of tonnes of CO2 emissions from fuel-based lighting. Zero ongoing environmental impact after production.
                            </p>
                        </div>
                        <div className="rounded-lg border border-dark/10 bg-white p-6 space-y-3">
                            <div className="w-12 h-12 bg-green-light/20 rounded-lg flex items-center justify-center">
                                <span className="text-green-deep text-xl">$</span>
                            </div>
                            <h3 className="text-xl font-semibold text-dark">Economic Freedom</h3>
                            <p className="text-dark/60">
                                Families save up to 40% of income spent on kerosene. One-time cost vs. ongoing fuel expenses.
                            </p>
                        </div>
                        <div className="rounded-lg border border-dark/10 bg-white p-6 space-y-3">
                            <div className="w-12 h-12 bg-green-light/20 rounded-lg flex items-center justify-center">
                                <span className="text-green-deep text-xl">📚</span>
                            </div>
                            <h3 className="text-xl font-semibold text-dark">Extended Learning</h3>
                            <p className="text-dark/60">
                                2-4 additional study hours per day after sunset. 35% improvement in reading comprehension.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Flashlight Design Section */}
            <section className="w-full py-16 md:py-24 lg:py-32 bg-dark text-white">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-10 lg:grid-cols-2 items-center">
                        <div className="mx-auto aspect-square overflow-hidden rounded-lg sm:w-full">
                            <Image 
                                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"
                                alt="Solar flashlight technology"
                                width={800}
                                height={800}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                                Our Solar Flashlight Design
                            </h2>
                            <p className="text-white/80 md:text-lg leading-relaxed">
                                Engineered by students for durability, efficiency, and ease of use in challenging environments. Features high-efficiency solar panels, long-lasting lithium-ion batteries providing up to 8 hours of light, and durable waterproof 3D-printed housing.
                            </p>
                            <Button size="lg" className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold" asChild>
                                <Link href="https://gofund.me/436b67db" target="_blank">Support Our Work</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="w-full py-16 md:py-24 lg:py-32 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center mb-12 text-dark">
                        In the Field & Behind the Scenes
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col space-y-3">
                            <div className="aspect-video overflow-hidden rounded-lg">
                                <Image 
                                    src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                                    alt="Why Light Matters"
                                    width={800}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-sm text-dark/50">December 15, 2024</span>
                            <h3 className="text-xl font-bold text-dark">Why Light Matters: The Science of After-School Learning</h3>
                            <p className="text-dark/60">Research shows that adequate lighting can improve reading comprehension by up to 35%.</p>
                        </div>
                        <div className="flex flex-col space-y-3">
                            <div className="aspect-video overflow-hidden rounded-lg">
                                <Image 
                                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                                    alt="How We Prototype"
                                    width={800}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-sm text-dark/50">December 8, 2024</span>
                            <h3 className="text-xl font-bold text-dark">How We Prototype: From Idea to Impact</h3>
                            <p className="text-dark/60">Take a behind-the-scenes look at our design process, from initial sketches to 3D printing prototypes.</p>
                        </div>
                        <div className="flex flex-col space-y-3">
                            <div className="aspect-video overflow-hidden rounded-lg">
                                <Image 
                                    src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                                    alt="Ghana Distribution Plans"
                                    width={800}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-sm text-dark/50">December 1, 2024</span>
                            <h3 className="text-xl font-bold text-dark">Ghana Distribution Plans: Making It Happen</h3>
                            <p className="text-dark/60">Learn about our upcoming distribution partnership and how we&apos;re ensuring our flashlights reach students.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-16 md:py-20 bg-solar-gold">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-dark mb-4">
                        Help Us Bring Light to Students Around the World
                    </h2>
                    <p className="text-dark/70 md:text-lg mb-8 max-w-2xl mx-auto">
                        Your support can light up education and create opportunities for thousands of students in off-grid communities.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-dark hover:bg-dark/90 text-white font-semibold" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Donate Now</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-dark text-dark hover:bg-dark/10" asChild>
                            <Link href="/volunteer">Get Involved</Link>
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
                            <li><Link href="/about" className="hover:text-solar-gold transition-colors">Our Mission</Link></li>
                            <li><Link href="/blog" className="hover:text-solar-gold transition-colors">Blog</Link></li>
                            <li><Link href="/team" className="hover:text-solar-gold transition-colors">Our Team</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg">Get Involved</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="https://gofund.me/436b67db" target="_blank" className="hover:text-solar-gold transition-colors">Donate</Link></li>
                            <li><Link href="/volunteer" className="hover:text-solar-gold transition-colors">Volunteer</Link></li>
                            <li><Link href="/partner" className="hover:text-solar-gold transition-colors">Partner</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-lg">Contact</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="mailto:flashforwardnp@gmail.com" className="hover:text-solar-gold transition-colors">flashforwardnp@gmail.com</Link></li>
                            <li>Bellevue, WA</li>
                            <li><Link href="https://instagram.com/flashforwardfoundation" target="_blank" className="hover:text-solar-gold transition-colors">@flashforwardfoundation</Link></li>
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
