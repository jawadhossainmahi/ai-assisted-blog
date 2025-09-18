'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { ModeToggle } from "@/components/ThemeBtn";
import LoadingBar, { useLoadingBar } from "react-top-loading-bar";
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [progress, setProgress] = useState(0);
    const pathname = usePathname();
    useEffect(() => {
        setProgress(30);
        setTimeout(() => {
            setProgress(50);
        }, 50);
        setTimeout(() => {
            setProgress(70);
        }, 100);
        setTimeout(() => {
            setProgress(100);
        }, 400);

        return () => {
        }
    }, [pathname])


    return (
        <nav className="shadow-md bg-background/50 sticky top-0 border-b  backdrop-blur z-10">
            <LoadingBar
                color="oklch(51.1% 0.262 276.966)"
                progress={progress}
                onLoaderFinished={() => setProgress(0)}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href={'/'} className="text-2xl font-bold text-indigo-600">JawadBlog</Link>
                    </div>
                    {/* Desktop Links */}
                    <div className="hidden md:flex mx-auto space-x-8">
                        <Link
                            href="/"
                            className="relative transition-colors duration-300 font-medium text-gray-200 dark:text-gray-200 text-gray-700 hover:text-blue-400 dark:hover:text-blue-400
      before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:transition-all before:duration-300 hover:before:w-full"
                        >
                            Home
                        </Link>
                        <Link
                            href="/about"
                            className="relative transition-colors duration-300 font-medium text-gray-200 dark:text-gray-200 text-gray-700 hover:text-blue-400 dark:hover:text-blue-400
      before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:transition-all before:duration-300 hover:before:w-full"
                        >
                            About
                        </Link>
                        <Link
                            href="/blog"
                            className="relative transition-colors duration-300 font-medium text-gray-200 dark:text-gray-200 text-gray-700 hover:text-blue-400 dark:hover:text-blue-400
      before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:transition-all before:duration-300 hover:before:w-full"
                        >
                            Blog
                        </Link>
                        <Link
                            href="/contact"
                            className="relative transition-colors duration-300 font-medium text-gray-200 dark:text-gray-200 text-gray-700 hover:text-blue-400 dark:hover:text-blue-400
      before:content-[''] before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:transition-all before:duration-300 hover:before:w-full"
                        >
                            Contact
                        </Link>
                    </div>
                    <div className='hidden md:flex gap-2'>
                        <Button variant="outline">Log In</Button>
                        <Button variant="outline">Sign Up</Button>
                        <ModeToggle />
                    </div>
                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">

                        <Sheet>
                            <SheetTrigger className="me-2">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    {open ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </SheetTrigger>
                            <ModeToggle />
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Are you absolutely sure?</SheetTitle>
                                    <SheetDescription>
                                        <Link
                                            href="/"
                                            className="relative block w-fit px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300
    hover:text-blue-500 dark:hover:text-blue-400
    before:content-[''] before:absolute before:left-3 before:bottom-2 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:rounded before:transition-all before:duration-300 hover:before:w-[calc(100%-24px)]"
                                        >
                                            Home
                                        </Link>
                                        <Link
                                            href="/about"
                                            className="relative block w-fit px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300
    hover:text-blue-500 dark:hover:text-blue-400
    before:content-[''] before:absolute before:left-3 before:bottom-2 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:rounded before:transition-all before:duration-300 hover:before:w-[calc(100%-24px)]"
                                        >
                                            About
                                        </Link>
                                        <Link
                                            href="/blog"
                                            className="relative block w-fit px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300
    hover:text-blue-500 dark:hover:text-blue-400
    before:content-[''] before:absolute before:left-3 before:bottom-2 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:rounded before:transition-all before:duration-300 hover:before:w-[calc(100%-24px)]"
                                        >
                                            Blog
                                        </Link>
                                        <Link
                                            href="/contact"
                                            className="relative block w-fit px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300
    hover:text-blue-500 dark:hover:text-blue-400
    before:content-[''] before:absolute before:left-3 before:bottom-2 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-blue-400 before:to-purple-500 before:rounded before:transition-all before:duration-300 hover:before:w-[calc(100%-24px)]"
                                        >
                                            Contact
                                        </Link>
                                        <span className='flex flex-col gap-2 mt-2 w-fit'>
                                            <Button variant="outline">Log In</Button>
                                            <Button variant="outline">Sign Up</Button>

                                        </span>
                                    </SheetDescription>
                                </SheetHeader>
                            </SheetContent>
                        </Sheet>

                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden px-2 pb-3 space-y-1">

                </div>
            )}
        </nav>
    );
}