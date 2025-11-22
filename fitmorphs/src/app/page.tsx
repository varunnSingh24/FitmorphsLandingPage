import Hero from "./components/Hero";
import Stats from "./components/Stats";
import ProgramHighlights from "./components/ProgramHighlights";
import HowItWorks from "./components/HowitWorks";
import Testimonials from "./components/Testimonial";
import CTASection from "./components/CTAsection";
import InteractiveBackground from "./components/InteractiveBackground";

export default function Home() {
    return (
        <div className="relative overflow-hidden">
            <InteractiveBackground />
            <div className="relative z-10 flex flex-col gap-16 pb-20">
                <Hero />
                <Stats />
                <ProgramHighlights />
                <HowItWorks />
                <Testimonials />
                <CTASection />
            </div>
        </div>
    );
}
