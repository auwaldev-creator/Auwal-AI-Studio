import { MessageCircle, Sparkles } from "lucide-react";
import { Link } from "wouter";

export function FloatingActions() {
  return (
    <>
      {/* WhatsApp Button - Bottom Left */}
      <a 
        href="https://wa.me/2347045648248" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 group"
      >
        <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-50"></div>
        <MessageCircle className="w-6 h-6" />
        
        <div className="absolute left-full ml-4 px-3 py-1.5 bg-card border border-white/10 rounded-lg text-sm text-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </div>
      </a>

      {/* AI Assistant Button - Bottom Right */}
      <Link href="/chat" className="fixed bottom-6 right-6 z-50">
        <button className="w-16 h-16 bg-gradient-to-tr from-primary to-accent rounded-full flex items-center justify-center text-background shadow-[0_0_25px_rgba(0,255,204,0.5)] hover:scale-110 transition-transform duration-300 group">
          <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-75 animation-duration-[3s]"></div>
          <div className="absolute inset-[-4px] rounded-full border border-accent animate-ping opacity-50 animation-duration-[2s] animation-delay-500"></div>
          
          <Sparkles className="w-7 h-7 relative z-10" />
          
          <div className="absolute right-full mr-4 px-3 py-1.5 glass-panel rounded-lg text-sm text-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Talk to AI Assistant
          </div>
        </button>
      </Link>
    </>
  );
}
