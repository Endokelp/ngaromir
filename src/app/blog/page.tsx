import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Blog() {
    const blogPosts = [
        {
            id: 1,
            title: "Why Light Matters: The Science of After-School Learning",
            category: "Impact",
            date: "Dec 15, 2024",
            excerpt: "Research shows that adequate lighting can improve reading comprehension by up to 35%. Discover how our solar flashlights are changing educational outcomes in Ghana.",
            categoryColor: "bg-solar-gold/20 text-solar-gold",
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
        {
            id: 2,
            title: "How We Prototype: From Idea to Impact",
            category: "Engineering",
            date: "Dec 8, 2024",
            excerpt: "Take a behind-the-scenes look at our design process, from initial sketches to 3D printing prototypes in the Sammamish High School Builders Club.",
            categoryColor: "bg-green-deep/20 text-green-deep",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
        {
            id: 3,
            title: "Ghana Distribution Plans: Making It Happen",
            category: "Operations",
            date: "Dec 1, 2024",
            excerpt: "Learn about our upcoming distribution partnership and how we're ensuring our flashlights reach the students who need them most in rural Ghana.",
            categoryColor: "bg-green-light/20 text-green-deep",
            image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
        {
            id: 4,
            title: "The Health Impact of Kerosene Lamps",
            category: "Research",
            date: "Nov 24, 2024",
            excerpt: "Kerosene lamps cause 3.2 million deaths annually. Learn how solar flashlights can eliminate this health hazard while providing better light.",
            categoryColor: "bg-red-100 text-red-700",
            image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
        {
            id: 5,
            title: "Student Stories: Meet Akosua from Ghana",
            category: "Stories",
            date: "Nov 17, 2024",
            excerpt: "Akosua dreams of becoming a doctor. With her new solar flashlight, she can finally study after dark and work toward her goals.",
            categoryColor: "bg-purple-100 text-purple-700",
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
        {
            id: 6,
            title: "Environmental Benefits of Solar Light",
            category: "Environment",
            date: "Nov 10, 2024",
            excerpt: "Solar flashlights prevent 190M tonnes of CO2 emissions from fuel-based lighting. Discover the environmental impact of our work.",
            categoryColor: "bg-emerald-100 text-emerald-700",
            image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
        },
    ];

    const categories = ["All", "Impact", "Engineering", "Operations", "Research", "Stories", "Environment"];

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
                        <Link href="/blog" className="transition-colors hover:text-solar-gold text-solar-gold">Blog</Link>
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
                        In the Field & Behind the Scenes
                    </h1>
                    <div className="w-24 h-1 bg-solar-gold mx-auto mb-8"></div>
                    <p className="mx-auto max-w-[700px] text-dark/70 md:text-xl">
                        Follow our journey from the engineering lab to rural villages as we work to light up education worldwide.
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="w-full py-8 bg-white border-b">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    category === "All" 
                                        ? "bg-solar-gold text-dark" 
                                        : "bg-offwhite text-dark/70 hover:bg-offwhite"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Posts Grid */}
            <section className="w-full py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="aspect-video overflow-hidden">
                                    <Image 
                                        src={post.image}
                                        alt={post.title}
                                        width={800}
                                        height={400}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor}`}>
                                            {post.category}
                                        </span>
                                        <span className="text-dark/60 text-sm">{post.date}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-dark mb-3">{post.title}</h3>
                                    <p className="text-dark/70 mb-4">{post.excerpt}</p>
                                    <Link 
                                        href={`/blog/${post.id}`}
                                        className="text-solar-gold font-medium hover:text-solar-gold/80"
                                    >
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full py-16 bg-solar-gold text-dark">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold mb-6">Join the Conversation</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Stay updated with our latest research, stories, and insights on energy poverty and education.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button className="bg-dark text-white hover:bg-dark/90" asChild>
                            <Link href="https://gofund.me/436b67db" target="_blank">Support Our Mission</Link>
                        </Button>
                        <Button variant="outline" className="border-dark text-dark hover:bg-dark/10" asChild>
                            <Link href="/contact">Get In Touch</Link>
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
