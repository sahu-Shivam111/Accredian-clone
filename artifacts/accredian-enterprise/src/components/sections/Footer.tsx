import { Container } from "@/components/ui/container";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-950 pt-14 pb-8 sm:pt-20 sm:pb-10 border-t border-slate-800">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12 lg:gap-8 mb-12 sm:mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
                alt="Accredian Logo"
                className="h-10 object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md pr-8">
              Accredian is a leading ed-tech company helping professionals and enterprises globally to build skills in Data Science, AI, Product Management, and Leadership.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Enterprise</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Our Methodology</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Client Success</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Leadership Training</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Data & AI Upskilling</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Newsroom</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-slate-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} Accredian. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {/* Social icons placeholders */}
            <a href="#" className="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
