"use client";
import React from "react";
import "./blog.css";
import OnThisPage from "@/components/OnThisPage";

export default function Blog({ blog }) {


    if (!blog) {
        return (
            <div className="flex items-center justify-center min-h-screen dark:bg-gray-900">
                <span className="text-gray-500 dark:text-gray-400">Loading...</span>
            </div>
        );
    }

    return (
        <div className="container px-32 grid grid-cols-7 max-w-7xl mx-auto p-4 my-5 ">

            <div className="col-span-5">
                <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>

                <div className="flex gap-2 mb-3">
                    <div className="text-sm text-gray-500 italic">By {blog.author}</div>
                    <div className="text-sm text-gray-500">|</div>
                    <div className="text-sm text-gray-500 mb-3">
                        {new Date(blog.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </div>

                </div>

                <p className="text-lg mb-4">{blog.description}</p>

                {/* ✅ Render Markdown content */}
                <div className="prose dark:prose-invert max-w-none">
                    <div className="prose dark:prose-invert max-w-none markdown-content text-black dark:text-white dark:markdown-content-dark" dangerouslySetInnerHTML={{ __html: blog.content }} />


                </div>

            </div>
            <OnThisPage htmlContent={blog.content}/>
        </div>
    );
}
