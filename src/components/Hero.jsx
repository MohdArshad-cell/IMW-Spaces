"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import RevealText from "@/components/RevealText";
import MagneticButton from "@/components/MagneticButton";

export default function Hero() {
  // Stagger animation setup for smoother content loading
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } // Custom spring-like ease
    },
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-4 pt-32 pb-24 overflow-hidden bg-black">
      
      {/* Animated Background Video */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-cover bg-center"
      >
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
          src="https://videos.pexels.com/video-files/3206969/3206969-hd_1920_1080_25fps.mp4"
        />
        {/* Gradient Overlay with blur for better depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 backdrop-blur-[2px]"></div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-white flex flex-col items-center justify-center w-full"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-6 leading-tight flex justify-center text-center">
          <RevealText text="Shaping Premium Spaces." delay={0.3} className="justify-center" />
        </h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Modern interiors, architectural precision, and execution stories that feel extraordinary at every scale.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <MagneticButton>
            <Link href="#contact" className="w-full sm:w-auto bg-white text-black px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-gray-100 transition-all flex items-center justify-center gap-2 hover:gap-4">
              Start a Project <ArrowRight size={18} />
            </Link>
          </MagneticButton>
          
          <MagneticButton>
            {/* Glassmorphism Button */}
            <Link href="#portfolio" className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-white/10 hover:border-white/40 transition-all">
              Explore Portfolio
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Stats - Flow naturally below the buttons to prevent overlap */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="relative z-10 flex gap-16 text-white/80 text-xs tracking-widest uppercase mt-20"
      >
        <div className="text-center flex flex-col items-center">
          <span className="block text-4xl font-bold text-white mb-2">3500+</span>
          <span className="text-gray-400">Projects</span>
        </div>
        <div className="w-px h-12 bg-white/20"></div>
        <div className="text-center flex flex-col items-center">
          <span className="block text-4xl font-bold text-white mb-2">60+</span>
          <span className="text-gray-400">Cities</span>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator at the very bottom */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="text-white/50 w-6 h-6" />
        </motion.div>
      </motion.div>

    </section>
  );
}