"use client";
import { motion } from "framer-motion";

const programs = [
    {
        title: "Diabetes Reversal",
        description: "A specialized program focusing on insulin sensitivity and blood sugar management.",
        color: "bg-fitGreen",
    },
    {
        title: "Weight Management",
        description: "Sustainable weight loss strategies that work in harmony with your metabolism.",
        color: "bg-fitTeal",
    },
    {
        title: "PCOS Management",
        description: "Holistic approach to manage PCOS symptoms through nutrition and lifestyle.",
        color: "bg-fitOrange",
    },
];

export default function ProgramHighlights() {
    return (
        <section id="programs" className="py-20 px-6 bg-fitSoftGray/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-fitText mb-4">
                        Our Programs
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Scientifically backed programs designed to address specific health challenges.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
                        >
                            <div className={`h-2 ${program.color}`} />
                            <div className="p-8">
                                <h3 className="text-xl font-bold text-fitText mb-3 group-hover:text-fitGreen transition-colors">
                                    {program.title}
                                </h3>
                                <p className="text-gray-600 mb-6">{program.description}</p>
                                <button className="text-fitText font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Learn More <span>→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
