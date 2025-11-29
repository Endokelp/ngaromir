import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Team() {
    const teamMembers = [
        {
            name: "Sree Kokkonda",
            role: "President",
            bio: "Leads the team with vision and direction, passionate about combining technology and social impact.",
            longBio: "Sree leads our team with passion for using technology to address real-world issues. With a background in nonprofit leadership, he focuses on strategic planning, empowering team members, and aligning our mission with long-term impact.",
            email: "sreekokkonda@gmail.com",
            linkedin: "https://www.linkedin.com/in/sree-kokkonda/",
            image: "/images/team/sreeface.jpeg"
        },
        {
            name: "Nithilan Selvakumar",
            role: "Vice President",
            bio: "Handles the paperwork side—researching laws, partnerships, and ensuring we operate responsibly.",
            longBio: "Nithilan keeps our operations compliant and sustainable by managing research, legal documentation, and responsible practices. His focus on thoughtful infrastructure ensures we scale effectively and ethically.",
            email: "nithilan@flashforwardfoundation.org",
            linkedin: "#",
            image: "/images/team/nithilanface.jpeg"
        },
        {
            name: "Romir Chekuri",
            role: "Treasurer and Outreach Lead",
            bio: "Manages our budget, tracks donations, and ensures every dollar is spent wisely.",
            longBio: "Romir ensures financial transparency and efficiency across the organization. With an analytical mind and a heart for service, he ensures all funding is aligned with our mission to create impact where it's needed most.",
            email: "romir@flashforwardfoundation.org",
            linkedin: "#",
            image: "/images/team/romirface.jpeg"
        },
        {
            name: "Samarth Morentsov",
            role: "Secretary and R&D Lead",
            bio: "Keeps us organized by documenting meetings, records, and keeping everyone in sync.",
            longBio: "Samarth keeps our team organized by documenting meetings, maintaining records, and making sure everyone stays on the same page. He also conducts impact studies and develops new features to improve our solar flashlight design.",
            email: "samarth@flashforwardfoundation.org",
            linkedin: "#",
            image: "/images/team/samarthface.jpeg"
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
                        Meet the Students Behind the Mission
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        The passionate students driving our mission to bring solar light to communities in need.
                    </p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="w-32 h-32 mx-auto mb-6">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={128}
                                        height={128}
                                        className="h-32 w-32 rounded-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                                <p className="text-solar-gold font-semibold mb-4">{member.role}</p>
                                <p className="text-dark/70 text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Team Section */}
            <section className="w-full py-16 bg-offwhite">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold text-dark mb-6">Want to Join Our Team?</h2>
                    <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
                        We&apos;re always looking for passionate students who want to make a difference.
                        Whether you&apos;re interested in engineering, marketing, operations, or something else entirely,
                        we&apos;d love to hear from you.
                    </p>
                    <Button className="bg-solar-gold hover:bg-solar-gold/90 text-dark font-semibold" asChild>
                        <Link href="/volunteer">Get Involved</Link>
                    </Button>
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
