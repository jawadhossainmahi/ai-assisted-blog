// TopBlogsSection.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import Image from 'next/image';

const blogs = [
    {
        title: "How to Build a Modern Web App",
        excerpt: "A step-by-step guide to building scalable web applications using React and Node.js.",
        link: "/blog/modern-web-app",
        image: "/images/blog/photo-1.avif", // Modern web app/dev
    },
    {
        title: "Tailwind CSS Tips & Tricks",
        excerpt: "Boost your productivity with these advanced Tailwind CSS techniques.",
        link: "/blog/tailwind-tips",
        image: "/images/blog/photo-2.avif", // Coding/Design
    },
    {
        title: "Understanding Shadcn UI",
        excerpt: "A deep dive into shadcn/ui and how it can speed up your development.",
        link: "/blog/shadcn-ui-guide",
        image: "/images/blog/photo-3.avif", // UI/UX
    },
];

export default function TopBlogsSection() {
    return (

        <section className="py-16 bg-muted/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center">Top Blogs</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {blogs.map((blog, idx) => (
                        <motion.div
                            key={blog.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.15, duration: 0.6, type: "spring" }}
                        >
                            <Card className="hover:scale-105 transition-transform duration-300 shadow-lg">
                                <CardHeader>
                                    {blog.image && (
                                        <div className="mb-4">
                                            <Image
                                                src={blog.image}
                                                alt={blog.title}
                                                width={400}
                                                height={250}
                                                className="rounded-lg object-cover w-full h-48"
                                            />
                                        </div>
                                    )}
                                    <CardTitle>{blog.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="mb-4 text-muted-foreground">{blog.excerpt}</p>
                                    <a
                                        href={blog.link}
                                        className="text-primary hover:underline font-medium"
                                    >
                                        Read more &rarr;
                                    </a>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}