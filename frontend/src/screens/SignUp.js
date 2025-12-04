import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/themeContext';
import { motion } from 'framer-motion'; // Import Framer Motion

// Make sure you have react-icons installed: npm install react-icons
import { FiUser, FiMail, FiLock } from 'react-icons/fi';

function SignUp() {
    // --- YOUR EXISTING LOGIC & STATE (UNCHANGED) ---
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [message, setMessage] = useState("");
    const { theme } = useContext(ThemeContext);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/api/auth/SignUp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
            credentials: "include"
        });
        const data = await res.json();
        setMessage(data.msg);
    };

    // --- Animation Variants (to match Login.js) ---
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        // Using min-h-screen to ensure it fills the viewport height
        <div className="flex min-h-screen bg-white dark:bg-gray-900">
            
            {/* 1. Left Side: Branding Showcase (Hidden on mobile) */}
            <div 
                className="hidden md:flex md:w-1/2 flex-col items-center justify-center bg-cover bg-center p-12 text-white text-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723a9ce683c?q=80&w=2070&auto=format&fit=crop')" }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-50 md:relative md:bg-opacity-0"></div>
                <motion.div
                    className="relative z-10"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <h1 className="text-4xl font-bold mb-4">Join Our Community</h1>
                    <p className="text-lg max-w-md">
                        Create an account to enjoy exclusive offers and a personalized shopping experience.
                    </p>
                </motion.div>
            </div>

            {/* 2. Right Side: Form Wrapper (with overflow-y-auto for scrolling on small screens) */}
            <div className="w-full md:w-1/2 flex flex-col items-center p-6 sm:p-12 overflow-y-auto">
                <motion.div 
                    className="w-full max-w-md"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2 variants={itemVariants} className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Create an Account</motion.h2>
                    <motion.p variants={itemVariants} className="text-gray-600 dark:text-gray-400 mb-8">Let's get you started!</motion.p>

                    <form onSubmit={handleSubmit}>
                        {/* Username Input */}
                        <motion.div variants={itemVariants} className="relative mb-4">
                            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                        </motion.div>

                        {/* Email Input */}
                        <motion.div variants={itemVariants} className="relative mb-4">
                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                        </motion.div>

                        {/* Password Input */}
                        <motion.div variants={itemVariants} className="relative mb-6">
                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                        </motion.div>
                        
                        {/* Submit Button */}
                        <motion.button
                            variants={itemVariants}
                            type="submit"
                            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all duration-200 shadow-lg shadow-indigo-500/30"
                        >
                            Create Account
                        </motion.button>
                        
                        {/* --- MESSAGE MOVED HERE (OUTSIDE THE FORM) --- */}
                    </form>

                    {/* Display Message */}
                    {message && (
                        <motion.p
                            variants={itemVariants}
                            initial="hidden" // Added to ensure it animates in
                            animate="visible" // Added to ensure it animates in
                            className="mt-4 text-center text-sm font-semibold text-red-600"
                        >
                            {message}
                        </motion.p>
                    )}

                    {/* Link to Sign In Page */}
                    <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <Link to="/" className="font-semibold text-indigo-600 hover:underline">
                            Sign In
                        </Link>
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}

export default SignUp;

// This function is kept as it was in your original file
export const fun = async (params) => {
    const response = await fetch("https://api.github.com/users/hiteshchoudhary");
    return response.json();
};