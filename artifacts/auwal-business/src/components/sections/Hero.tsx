import { motion } from "framer-motion";
import { ArrowDown, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StaggeredText, TypewriterText } from "@/components/AnimatedText";
import { Link } from "wouter";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-primary/20 rounded-full blur-[80px] md:blur-[100px] floating-orb pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-secondary/20 rounded-full blur-[90px] md:blur-[120px] floating-orb-delayed pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 md:mb-8"
        >
          <Badge variant="glow" className="px-3 py-1 text-xs sm:text-sm gap-2">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
            ✦ Powered by AI
          </Badge>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight mb-4 md:mb-6 leading-tight">
          <StaggeredText text="Auwal Business" className="justify-center text-glow" />
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-base sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-3 md:mb-4 px-4"
        >
          Building Smart Websites &amp; Apps That Grow Your Business
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-sm sm:text-lg md:text-xl text-primary font-medium h-7 md:h-8 mb-8 md:mb-12"
        >
          <TypewriterText 
            phrases={[
              "Building Smart Websites...",
              "Developing AI-Powered Apps...",
              "Scaling Your Digital Presence...",
              "Automating Business Operations...",
              "Transforming Ideas Into Revenue..."
            ]} 
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-center justify-center w-full max-w-sm sm:max-w-md mx-auto"
        >
          <a href="#form" className="w-full sm:w-auto">
            <Button size="lg" className="w-full group text-sm sm:text-base h-11 sm:h-12">
              Start Your Project
              <ChevronRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <Link href="/chat" className="w-full sm:w-auto block">
            <Button size="lg" variant="glow" className="w-full gap-2 text-sm sm:text-base h-11 sm:h-12">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,255,204,0.8)]"></span>
              Talk to AI Assistant
            </Button>
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-wrap gap-3 justify-center mt-8 md:mt-10"
        >
          {["50+ Projects", "AI-Powered", "Fast Delivery"].map(tag => (
            <span key={tag} className="text-xs text-muted-foreground border border-white/10 rounded-full px-3 py-1 bg-white/5">
              ✓ {tag}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs uppercase tracking-widest font-mono opacity-50">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-4 h-4 text-primary opacity-70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
