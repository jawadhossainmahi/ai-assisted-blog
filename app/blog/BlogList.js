"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function BlogList({ blogs }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br dark:from-slate-900 dark:to-slate-800 from-slate-100 to-slate-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Blogs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.slug}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              transition={{ delay: idx * 0.15 }}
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
                  <CardTitle className="text-xl font-bold group-hover:text-indigo-600 transition-colors duration-300">
                    {blog.title}
                  </CardTitle>
                  <div className="text-xs text-gray-400 mt-1">
                    {blog.author} • {new Date(blog.date).toLocaleDateString()}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="dark:text-gray-300 text-gray-700 mb-4">
                    {blog.excerpt}
                  </p>
                  <Link
                    href={`/blogpost/${blog.slug}`}
                    className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
                  >
                    Read More
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
