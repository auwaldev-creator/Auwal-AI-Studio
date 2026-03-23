import { Link } from "wouter";
import { Facebook, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 backdrop-blur-lg pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="font-display font-bold text-background text-lg">A</span>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-foreground">
                Auwal<span className="text-primary">.Business</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              Building Smart Websites & Apps That Grow Your Business. Operating at the intersection of design, code, and artificial intelligence.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/2347045648248" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/1Ar4MNo6Yf/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="mailto:bussinesman600@gmail.com" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="/#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="/#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
              <li><a href="/#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</a></li>
              <li><Link href="/chat" className="text-muted-foreground hover:text-primary transition-colors">AI Assistant</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/hidden-portal/login" className="text-muted-foreground hover:text-secondary transition-colors text-xs opacity-50">Admin Portal</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 Auwal Business. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(0,255,204,0.5)]"></span>
            Built with AI
          </div>
        </div>
      </div>
    </footer>
  );
}
