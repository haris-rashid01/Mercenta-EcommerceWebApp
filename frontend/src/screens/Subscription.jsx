import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi"; // Using a nice check icon

const Subscription = () => {
    // --- YOUR EXISTING LOGIC & DATA (UNCHANGED) ---
    const plans = [
        {
            name: "Standard",
            price: "3000PKR",
            priceId: "price_1S3I0IL8C4rv3XTGoZ30cFiv",
            features: [
                "Basic feature access",
                "5 projects per month",
                "Community Support",
                "Weekly Updates",
            ],
        },
        {
            name: "Premium Plan",
            price: "10,000PKR",
            priceId: "price_1S3J3tL8C4rv3XTG3PXVCovG",
            features: [
                "All advanced features",
                "Unlimited projects",
                "Priority Support",
                "Daily Updates",
            ],
            isPopular: true, // Added a flag to highlight the popular plan
        },
    ];
    const { token } = useSelector((state) => state.auth) || {};

    const handleSubscribe = async (priceId) => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/stripe/subscription",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ priceId }),
                }
            );
            const session = await response.json();
            window.location.href = session.url;
        } catch (error) {
            console.log(error);
        }
    };

    // --- Animation Variants ---
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl"
                >
                    Flexible Pricing for Everyone
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-4 text-xl text-gray-600 dark:text-gray-400"
                >
                    Choose the plan that's right for you and unlock your potential.
                </motion.p>
            </div>

            <motion.div 
                className="mt-12 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-end"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {plans.map((plan) => (
                    <motion.div
                        key={plan.name}
                        variants={itemVariants}
                        className={`relative flex flex-col rounded-2xl shadow-xl p-8
                            ${plan.isPopular 
                                ? 'bg-gray-800 text-white border-2 border-indigo-500 lg:scale-105' 
                                : 'bg-white dark:bg-gray-800'
                            }`
                        }
                    >
                        {plan.isPopular && (
                            <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
                                <span className="bg-indigo-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                                    Most Popular
                                </span>
                            </div>
                        )}
                        
                        <h2 className="text-2xl font-bold">{plan.name}</h2>
                        <div className="mt-4">
                            <span className={`text-4xl font-extrabold ${plan.isPopular ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{plan.price}</span>
                            <span className="text-base font-medium text-gray-500 dark:text-gray-400">/month</span>
                        </div>

                        <ul className="mt-8 space-y-4 text-left">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start">
                                    <FiCheck className={`flex-shrink-0 w-6 h-6 ${plan.isPopular ? 'text-indigo-400' : 'text-indigo-600'}`} />
                                    <span className={`ml-3 ${plan.isPopular ? 'text-gray-300' : 'text-gray-700 dark:text-gray-300'}`}>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => handleSubscribe(plan.priceId)}
                            className={`mt-10 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium transition
                                ${plan.isPopular 
                                    ? 'bg-indigo-500 text-white hover:bg-indigo-600' 
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                }`
                            }
                        >
                            Subscribe
                        </button>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Subscription;