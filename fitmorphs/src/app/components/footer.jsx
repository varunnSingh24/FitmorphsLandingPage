import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-fitText text-white py-12 px-6">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-2xl font-bold mb-4">FitMorphs</h3>
                    <p className="text-gray-400 max-w-sm">
                        Empowering you to take control of your health through science-backed
                        nutrition and lifestyle changes.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Quick Links</h4>
                    <ul className="space-y-2 text-white">
                        <li><Link href="#about" className="hover:text-fitGreen transition-colors">About Us</Link></li>
                        <li><Link href="#programs" className="hover:text-fitGreen transition-colors">Programs</Link></li>
                        <li><Link href="#testimonials" className="hover:text-fitGreen transition-colors">Success Stories</Link></li>
                        <li><Link href="#contact" className="hover:text-fitGreen transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-red-500">Contact</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li>hello@fitmorphs.com</li>
                        <li>+1 (555) 123-4567</li>
                        <li>123 Health Street, Wellness City</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} FitMorphs. All rights reserved.</p>
            </div>
        </footer>
    );
}
