"use client";
import TopBlogsSection from '@/components/Blogs/TopBlogSection';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';


export default function Home() {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['coding', 'web development','soft development','mobile app'],
      typeSpeed: 50,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);


  return (
    <main>
      <section className="container px-4 py-10 mx-auto lg:h-128 lg:space-x-8 lg:flex lg:items-center">
        <div className="w-full text-center lg:text-left lg:w-1/2 lg:-mt-8">
          <h1 className="text-3xl leading-snug text-gray-800 dark:text-gray-200 md:text-4xl">
            A <span className="font-semibold">free repository</span> for community <br className="hidden lg:block" /> components using <span className="font-semibold underline decoration-primary" ref={el}></span>
          </h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            Open source Tailwind UI components and templates to <br className="hidden lg:block" /> bootstrap your new apps, projects or landing sites!
          </p>

        </div>
        <div className="w-full mt-4 lg:mt-0 lg:w-1/2">
          <Image src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg" alt="tailwind css components" className="w-full h-full max-w-md mx-auto" width={500} height={500} />
        </div>
      </section>

      <section className="py-16 flex flex-col items-center relative transition-colors duration-700 bg-gray-100 dark:bg-black">

        <div className="absolute inset-0 -z-10 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" width="100%" height="100%">
            <defs>
              <radialGradient id="bg-gradient" cx="50%" cy="50%" r="80%">
                <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.35" className="dark:stop-[#6366f1]" />
                <stop offset="60%" stopColor="#f1f5f9" stopOpacity="0.15" className="dark:stop-[#0f172a]" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0.0" className="dark:stop-[#000]" />
              </radialGradient>
              <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="60" />
              </filter>
            </defs>
            <rect width="100%" height="100%" fill="url(#bg-gradient)" filter="url(#blur)" />
            <circle cx="80%" cy="20%" r="180" fill="#818cf8" opacity="0.18" filter="url(#blur)" className="dark:fill-[#6366f1]" />
            <circle cx="20%" cy="80%" r="120" fill="#6366f1" opacity="0.12" filter="url(#blur)" className="dark:fill-[#818cf8]" />
          </svg>
        </div>

        <div className="max-w-6xl w-full px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-4 transition-colors duration-700">Our Pricing Plans</h2>
            <p className="text-lg transition-colors duration-700 text-gray-600 dark:text-gray-300">Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime.</p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="pricing-card w-full md:w-1/3 rounded-xl shadow-lg transform transition duration-500 p-8 flex flex-col items-center mb-8 md:mb-0 animate-fadeInUp bg-white dark:bg-gray-900" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Basic</h3>
              <div className="text-4xl font-bold text-indigo-600 mb-4">$19<span className="text-base font-normal text-gray-500 dark:text-gray-400">/mo</span></div>
              <ul className="mb-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>✔️ 1 User</li>
                <li>✔️ 5 Projects</li>
                <li>✔️ Email Support</li>
              </ul>
              <button className="mt-auto bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">Choose Basic</button>
            </div>
            <div className="pricing-card w-full md:w-1/3 rounded-xl shadow-lg transform transition duration-500 p-8 flex flex-col items-center animate-fadeInUp bg-white dark:bg-gray-900" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Pro</h3>
              <div className="text-4xl font-bold text-indigo-600 mb-4">$49<span className="text-base font-normal text-gray-500 dark:text-gray-400">/mo</span></div>
              <ul className="mb-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>✔️ 5 Users</li>
                <li>✔️ 25 Projects</li>
                <li>✔️ Priority Support</li>
              </ul>
              <button className="mt-auto bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">Choose Pro</button>
            </div>
            <div className="pricing-card w-full md:w-1/3 rounded-xl shadow-lg transform transition duration-500 p-8 flex flex-col items-center animate-fadeInUp bg-white dark:bg-gray-900" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Enterprise</h3>
              <div className="text-4xl font-bold text-indigo-600 mb-4">$99<span className="text-base font-normal text-gray-500 dark:text-gray-400">/mo</span></div>
              <ul className="mb-6 space-y-2 text-gray-600 dark:text-gray-300">
                <li>✔️ Unlimited Users</li>
                <li>✔️ Unlimited Projects</li>
                <li>✔️ 24/7 Support</li>
              </ul>
              <button className="mt-auto bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">Choose Enterprise</button>
            </div>
          </div>
        </div>
        <style jsx>{`
      @keyframes fadeInUp {
        0% {
          opacity: 0;
          transform: translateY(40px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fadeInUp {
        animation: fadeInUp 0.8s cubic-bezier(0.23, 1, 0.32, 1) both;
      }
      .pricing-card {
        position: relative;
        overflow: hidden;
        cursor: pointer;
        z-index: 1;
      }
      .pricing-card::before {
        content: '';
        position: absolute;
        inset: 0;
        background: #6366f1;
        opacity: 0;
        transition: opacity 0.4s cubic-bezier(0.23, 1, 0.32, 1), transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
        z-index: 0;
        pointer-events: none;
        border-radius: inherit;
        transform: scale(1);
      }
      .pricing-card:hover::before {
        opacity: 0.15;
        transform: scale(1.04);
        transition: opacity 0.4s cubic-bezier(0.23, 1, 0.32, 1), transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .pricing-card:hover {
        box-shadow: 0 10px 32px 0 rgba(99,102,241,0.18), 0 2px 4px 0 rgba(0,0,0,0.08);
        transform: scale(1.05);
        z-index: 2;
      }
      .pricing-card > * {
        position: relative;
        z-index: 1;
      }
    `}</style>
      </section>

      <TopBlogsSection />
    </main>
  );
}