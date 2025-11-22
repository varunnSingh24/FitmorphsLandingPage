"use client";
import { motion } from "framer-motion";

const steps = [
    {
        title: "Assessment",
        description: "Complete a comprehensive health assessment to understand your unique needs.",
        icon: "📋",
    },
    {
        title: "Personalized Plan",
        description: "Receive a custom nutrition and fitness plan tailored to your body and goals.",
        icon: "🥗",
    },
    {
        title: "Ongoing Support",
        description: "Get continuous guidance from our experts to ensure you stay on track.",
        icon: "🤝",
    },
    {
        title: "Results",
        description: "See measurable improvements in your health markers and energy levels.",
        icon: "🎉",
    },
];

export default function HowItWorks() {
    return (
        <section id="how" className="py-20 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-fitText mb-4">
                    How It Works
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Our proven 4-step process makes reversing diabetes simple and sustainable.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <div className="text-4xl mb-4">{step.icon}</div>
                        <h3 className="text-xl font-bold text-fitText mb-3">{step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
