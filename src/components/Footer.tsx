import { Instagram, Mail, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-24 px-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-30" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
          Let's Create Something<br />
          <span className="italic text-secondary">Beautiful</span> Together
        </h2>
        <p className="text-muted/70 mb-12 max-w-lg mx-auto font-light text-lg">
          Whether you're looking for travel inspiration or creative ideas, I'd love to connect and share our passions.
        </p>
        
        <div className="flex justify-center gap-8 mb-20">
          <a href="#" aria-label="Instagram" className="p-4 rounded-full border border-background/10 hover:border-secondary hover:bg-secondary hover:text-foreground transition-all duration-300 group">
            <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" aria-label="Twitter" className="p-4 rounded-full border border-background/10 hover:border-secondary hover:bg-secondary hover:text-foreground transition-all duration-300 group">
            <Twitter className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" aria-label="Email" className="p-4 rounded-full border border-background/10 hover:border-secondary hover:bg-secondary hover:text-foreground transition-all duration-300 group">
            <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </a>
        </div>

        <div className="text-xs text-muted/30 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Kate Wolff. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
