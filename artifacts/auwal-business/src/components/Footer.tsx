import { Link } from "wouter";
import { Facebook, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 backdrop-blur-lg pt-12 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="font-display font-bold text-background text-lg">A</span>
              </div>
              <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-foreground">
                Auwal<span className="text-primary">.Business</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm md:text-base max-w-sm mb-6">
              Building Smart Websites &amp; Apps That Grow Your Business. Operating at the intersection of design, code, and artificial intelligence.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://wa.me/2347045648248" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="https://www.facebook.com/share/1Ar4MNo6Yf/" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="mailto:bussinesman600@gmail.com" className="w-9 h-9 md:w-10 md:h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <Mail className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">Navigation</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="/#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About</a></li>
              <li><a href="/#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Services</a></li>
              <li><a href="/#portfolio" className="text-muted-foreground hover:text-primary transition-colors text-sm">Portfolio</a></li>
              <li><Link href="/chat" className="text-muted-foreground hover:text-primary transition-colors text-sm">AI Assistant</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">Legal</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</Link></li>
              <li><Link href="/admin" className="text-muted-foreground hover:text-secondary transition-colors text-xs opacity-40 hover:opacity-70">Admin Portal</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-muted-foreground text-xs md:text-sm">
            © 2026 Auwal Business. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(0,255,204,0.5)]"></span>
            Built with AI
          </div>
        </div>
      </div>
    </footer>
  );
}
