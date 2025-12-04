import React, { useContext } from 'react';
import Navbar from '../components/navbar';
import Myfooter from '../components/footer';
import { GlobalFunctionContext } from '../context/functionsContext';
import { ThemeContext } from '../context/themeContext';
import { motion } from 'framer-motion'; // Import motion

// Import icons for the features section
import { FiAward, FiPackage, FiHeart } from 'react-icons/fi';

function About() {
    // --- YOUR EXISTING LOGIC (UNCHANGED) ---
    const { navBarRef, handleLogin, handleSignUp, handleAbout, scrollToContact } = useContext(GlobalFunctionContext);
    const { theme } = useContext(ThemeContext);

    // Animation variants for sections that fade in on scroll
    const fadeInOnScroll = {
        hidden: { opacity: 0, y: 50 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
            <Navbar
                navRef={navBarRef}
                onLogin={handleLogin}
                onSignUp={handleSignUp}
                onAbout={handleAbout}
                onContact={scrollToContact}
            />

            <main className="flex-grow">
                {/* 1. Cinematic Hero Section */}
                <div className="relative h-96 flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')" }}>
                    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                    <motion.div 
                        className="relative z-10 p-4"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Crafting Experiences, Not Just Products.
                        </h1>
                    </motion.div>
                </div>

                {/* 2. Our Mission Section */}
                <motion.section 
                    className="py-20 px-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInOnScroll}
                >
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                            Our Mission
                        </h2>
                        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                            We are dedicated to sourcing and creating products of the highest quality, delivered with a seamless shopping experience. Our goal is to bring joy and value into the lives of our customers, one exceptional item at a time.
                        </p>
                    </div>
                </motion.section>

                {/* 3. Core Values / Features Section */}
                <div className="bg-gray-50 dark:bg-gray-800 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                            {/* Feature 1 */}
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInOnScroll}>
                                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600">
                                    <FiAward size={32} />
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Unmatched Quality</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">Every product is vetted for superior craftsmanship and durability.</p>
                            </motion.div>
                            {/* Feature 2 */}
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{delay: 0.2}} variants={fadeInOnScroll}>
                                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600">
                                    <FiPackage size={32} />
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Sustainable Packaging</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">We are committed to eco-friendly practices that protect our planet.</p>
                            </motion.div>
                            {/* Feature 3 */}
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{delay: 0.4}} variants={fadeInOnScroll}>
                                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600">
                                    <FiHeart size={32} />
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Customer First</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">Your satisfaction is our top priority, backed by dedicated support.</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Myfooter />
        </div>
    );
}

export default About;