import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function About() {
    const teamMembers = [
        {
            name: "Sree Kokkonda",
            role: "President",
            bio: "Leads the team with vision and direction, passionate about combining technology and social impact.",
            image: "/images/team/sreeface.jpeg",
        },
        {
            name: "Nithilan Selvakumar",
            role: "Vice President",
            bio: "Handles the paperwork side—researching laws, partnerships, and making sure we operate responsibly.",
            image: "/images/team/nithilanface.jpeg",
        },
        {
            name: "Romir Chekuri",
            role: "Treasurer and Outreach Lead",
            bio: "Manages our budget, tracks donations, and ensures every dollar is spent wisely to support our mission.",
            image: "/images/team/romirface.jpeg",
        },
        {
            name: "Samarth Morentsov",
            role: "Secretary and R&D Lead",
            bio: "Keeps our team organized and conducts impact studies to improve our solar flashlight design.",
            image: "/images/team/samarthface.jpeg",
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
                        <Link href="/about" className="transition-colors hover:text-solar-gold text-solar-gold">About</Link>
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
                        About Flash Forward
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        We&apos;re a student-led nonprofit on a mission to light up education for children in off-grid communities.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="bg-offwhite rounded-lg shadow-lg p-8">
                        <h2 className="text-3xl font-bold text-dark mb-8 text-center">Our Team Story</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
                            <div>
                                <p className="text-lg text-dark/70 mb-6">
                                    Flash Forward was founded by a group of passionate students in the Bellevue School District who witnessed the devastating effects of energy poverty during a school presentation about global challenges. Moved by the stories of children unable to study after dark, our founders decided to take action.
                                </p>
                                <p className="text-lg text-dark/70 mb-6">
                                    What started as a small project has grown into a comprehensive nonprofit organization. Our team combines engineering students who design and prototype the solar flashlights, business students who manage operations and partnerships, and advocacy students who raise awareness about energy poverty.
                                </p>
                                <p className="text-lg text-dark/70">
                                    We believe that young people have the power to create meaningful change. Through Flash Forward, we&apos;re not just providing light – we&apos;re empowering the next generation of leaders to tackle global challenges with innovation and compassion.
                                </p>
                            </div>
                            <div className="rounded-lg aspect-video overflow-hidden">
                                <Image 
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                                    alt="Team working together"
                                    width={800}
                                    height={600}
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Meet the Students Behind the Mission</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="w-32 h-32 mx-auto mb-4">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={128}
                                        height={128}
                                        className="h-32 w-32 rounded-full object-cover"
                                    />
                                </div>
                                <h4 className="text-lg font-semibold text-dark mb-1">{member.name}</h4>
                                <p className="text-solar-gold font-medium mb-2">{member.role}</p>
                                <p className="text-dark/70 text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-12 bg-solar-gold/20 rounded-lg p-8 text-center">
                        <h4 className="text-xl font-semibold text-dark mb-4">Join Our Growing Team</h4>
                        <p className="text-dark/70 mb-6">
                            We&apos;re always looking for passionate students, educators, and professionals who want to make a difference in global education and energy access.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold" asChild>
                                <Link href="/volunteer">Volunteer With Us</Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href="/team">View Full Team</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto space-y-6">
                        <div className="border-l-4 border-solar-gold pl-6">
                            <h3 className="text-xl font-semibold text-dark mb-3">How do the solar flashlights work?</h3>
                            <p className="text-dark/70">
                                Our solar flashlights use monocrystalline solar panels to charge lithium-ion batteries during the day. The batteries can provide up to 8 hours of continuous bright light and can be recharged over 1000 times.
                            </p>
                        </div>
                        <div className="border-l-4 border-solar-gold pl-6">
                            <h3 className="text-xl font-semibold text-dark mb-3">Where does the funding go?</h3>
                            <p className="text-dark/70">
                                100% of donations go directly to producing and distributing solar flashlights. Our operational costs are covered by grants and in-kind donations.
                            </p>
                        </div>
                        <div className="border-l-4 border-solar-gold pl-6">
                            <h3 className="text-xl font-semibold text-dark mb-3">How can students get involved?</h3>
                            <p className="text-dark/70">
                                Absolutely! We welcome student volunteers to help with assembly, fundraising, advocacy, and project management. Contact us to learn about current opportunities at your school.
                            </p>
                        </div>
                        <div className="border-l-4 border-solar-gold pl-6">
                            <h3 className="text-xl font-semibold text-dark mb-3">How much does it cost to provide one flashlight?</h3>
                            <p className="text-dark/70">
                                Each solar flashlight costs approximately $15 to produce and distribute. This includes materials, assembly, packaging, and shipping to Ghana.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-16 bg-solar-gold text-dark">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Together, we can light up education and create brighter futures for children around the world.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button className="bg-dark text-white hover:bg-dark/90" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Donate Now</Link>
                        </Button>
                        <Button variant="outline" className="border-dark text-dark hover:bg-dark/10" asChild>
                            <Link href="/contact">Contact Us</Link>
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
