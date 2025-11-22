import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-solid border-b-[#e6f4f1] px-10 py-3">
      <div className="flex items-center gap-4 text-fitText">
        <div className="w-10 h-10 text-fitText">
          {/* simplified logo */}
          <svg viewBox="0 0 48 48" className="w-10 h-10">
            <path d="M24 45.8C..." fill="currentColor" />
          </svg>
        </div>
        <h2 className="text-fitText text-lg font-bold">FitMorphs</h2>
      </div>

      <nav className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-6">
          <Link href="#about" className="text-fitText">
            About
          </Link>
          <Link href="#how" className="text-fitText">
            How It Works
          </Link>
          <Link href="#programs" className="text-fitText">
            Programs
          </Link>
          <Link href="#testimonials" className="text-fitText">
            Testimonials
          </Link>
        </div>

        <button className="rounded-lg px-4 py-2 bg-fitGreen text-white font-bold">
          Start Free Assessment
        </button>
      </nav>
    </header>
  );
}
