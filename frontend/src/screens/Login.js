import { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { setCredentials } from "../Slices/authSlice";
import { motion } from 'framer-motion';

// Context
import { GlobalFunctionContext } from "../context/functionsContext";
import { ThemeContext } from "../context/themeContext";

// Icons
import { FaGithub, FaFacebook } from 'react-icons/fa';
import { FiMail, FiLock, FiUser } from 'react-icons/fi';

function Login() {
    // --- YOUR EXISTING LOGIC & STATE (UNCHANGED) ---
    // Note: I've added 'username' to the state to match your form's input field.
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [message, setMessage] = useState("");
    const { handleSignUp } = useContext(GlobalFunctionContext);
    const { theme } = useContext(ThemeContext);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    useEffect(() => {});

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/api/auth/Login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
            credentials: "include",
        });

        const data = await res.json();
        setMessage(data.msg);

        if (res.ok) {
            dispatch(setCredentials({ user: data.user, token: data.token }));
            if (data.user.role === "admin" || data.user.role === "subadmin") {
                navigate("/dash");
            } else {
                navigate("/Main");
            }
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const token = credentialResponse.credential;
            const res = await axios.post("http://localhost:5000/api/auth/google", {
                token,
            });
            dispatch(setCredentials({ user: res.data.user, token: res.data.token }));
            navigate("/Main", { state: { token: res.data.token } });
        } catch (err) {
            console.error("Google login error:", err);
        }
    };

    const redirectToGitHub = () => {
        window.location.href = `https://github.com/login/oauth/authorize?client_id=Ov23li99KjWyqAl1Vv37&scope=user`;
    };

    const redirectToFacebook = () => {
        window.location.href = `https://www.facebook.com/v18.0/dialog/oauth?client_id=1781925845748682&redirect_uri=http://localhost:3000/facebook-callback&scope=email,public_profile`;
    };

    // --- Animation Variants ---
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
        <div className="flex flex-grow bg-white dark:bg-gray-900">
            {/* Left Side: Branding Showcase */}
            <div className="hidden md:flex md:w-1/2 flex-col items-center justify-center bg-cover bg-center p-12 text-white text-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1484807352052-23338990c6c6?q=80&w=2070&auto=format&fit=crop')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-50 md:relative md:bg-opacity-0"></div>
                <motion.div
                    className="relative z-10"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
                    <p className="text-lg max-w-md">Sign in to continue to your dashboard, manage your orders, and discover new products.</p>
                </motion.div>
            </div>

            {/* Right Side: Form Wrapper */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12">
                <motion.div
                    className="w-full max-w-md"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2 variants={itemVariants} className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Login</motion.h2>
                    <motion.p variants={itemVariants} className="text-gray-600 dark:text-gray-400 mb-8">Please enter your credentials to proceed.</motion.p>
                    
                    <form onSubmit={handleSubmit}>
                        {/* --- YOUR ORIGINAL FORM REBUILT WITH TAILWIND --- */}
                        <motion.div variants={itemVariants} className="relative mb-4">
                            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input name="username" placeholder="Username" onChange={handleChange} className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                        </motion.div>
                        <motion.div variants={itemVariants} className="relative mb-4">
                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="email" name="email" placeholder="Email" onChange={handleChange} required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                        </motion.div>
                        <motion.div variants={itemVariants} className="relative mb-6">
                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-3 pl-10 pr-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                        </motion.div>
                        
                        <motion.div variants={itemVariants}>
                            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all duration-200 shadow-lg shadow-indigo-500/30">
                                Log In
                            </button>
                        </motion.div>
                        {message && <motion.p variants={itemVariants} className="mt-4 text-center text-sm font-semibold text-red-500">{message}</motion.p>}
                    </form>

                    <motion.div variants={itemVariants} className="flex items-center my-6">
                        <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                        <span className="mx-4 text-sm font-semibold text-gray-500">OR</span>
                        <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="space-y-3">
                        <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => console.log("Error")} theme="outline" size="large" shape="pill" width="100%"/>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button onClick={redirectToGitHub} className="w-full flex items-center justify-center gap-3 border border-gray-300 dark:border-gray-600 rounded-lg py-2.5 text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <FaGithub /> GitHub
                            </button>
                            <button onClick={redirectToFacebook} className="w-full flex items-center justify-center gap-3 bg-[#1877F2] text-white rounded-lg py-2.5 font-semibold hover:bg-[#166FE5] transition-colors">
                                <FaFacebook /> Facebook
                            </button>
                        </div>
                    </motion.div>

                    <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <button onClick={handleSignUp} className="font-semibold text-indigo-600 hover:underline">Sign Up</button>
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}

export default Login;