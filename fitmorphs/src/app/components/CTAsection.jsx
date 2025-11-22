"use client";
import { motion } from "framer-motion";

export default function CTASection() {
    return (
        <section className="py-20 px-6 bg-fitGreen text-white text-center rounded-3xl mx-4 md:mx-10 mb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                    Ready to Transform Your Health?
                </h2>
                <p className="text-lg md:text-xl mb-8 text-black opacity-90">
                    Join thousands of others who have successfully reversed diabetes and
                    reclaimed their lives with FitMorphs.
                </p>
                <button className="bg-white text-fitGreen font-bold py-4 px-8 rounded-xl text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Start Your Journey Today
                </button>
            </motion.div>
        </section>
    );
}
