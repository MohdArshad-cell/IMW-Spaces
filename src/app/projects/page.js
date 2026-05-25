"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const categories = ["All", "Residential", "Commercial", "Modular", "Architecture"];

  // Fetch Live Projects from Firebase
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Fetch projects ordered by latest first
        const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        
        const projectsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setProjects(projectsData);
      } catch (error) {
        console.error("Error fetching live projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#0A0A0A] overflow-hidden">
      
      {/* 1. THE HERO SECTION */}
      <section className="relative pt-40 pb-20 px-4 md:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
              <span className="text-xs font-semibold tracking-widest text-white uppercase">Portfolio Showcase</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-light tracking-tight text-white leading-[1.1] mb-6">
              Modern spaces, detailed execution, and portfolio stories that feel <span className="font-semibold">premium at every scale.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-gray-400 text-lg font-light leading-relaxed mb-10 max-w-xl">
              Explore IMW Spaces interior, architectural, modular, and drawing portfolios through a sleeker project experience built to match our premium standard.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-16">
              <Link href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide text-sm hover:bg-gray-200 transition-colors">
                BOOK CONSULTATION <div className="w-2 h-2 rounded-full bg-black"></div>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"><span className="block text-2xl font-bold text-white mb-2">3500+</span><p className="text-xs text-gray-400 leading-relaxed">Projects shaped across interiors</p></div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"><span className="block text-2xl font-bold text-white mb-2">60+</span><p className="text-xs text-gray-400 leading-relaxed">Cities served through our network</p></div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"><span className="block text-2xl font-bold text-white mb-2">4</span><p className="text-xs text-gray-400 leading-relaxed">Core project tracks to execution</p></div>
            </motion.div>
          </div>

          <div className="relative h-[600px] hidden lg:block perspective-1000">
            <motion.div initial={{ opacity: 0, x: 50, rotateY: -10 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="absolute top-10 left-0 w-72 h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-10">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" alt="Hotel" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent"><span className="text-[10px] font-semibold tracking-widest text-white/70 uppercase mb-1 block">Interior</span><h4 className="text-white font-medium text-lg">Hotel Lobby</h4></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50, rotateY: 10 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="absolute top-24 right-0 w-72 h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-20">
              <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" alt="Elevation" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent"><span className="text-[10px] font-semibold tracking-widest text-white/70 uppercase mb-1 block">Architecture</span><h4 className="text-white font-medium text-lg">Office Elevation</h4></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.6, duration: 0.8, type: "spring" }} className="absolute bottom-10 left-1/2 -translate-x-1/2 w-80 h-96 rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-30 bg-[#1A1A1A]">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" alt="Plan" className="w-full h-2/3 object-cover" />
              <div className="absolute bottom-0 left-0 w-full h-1/3 p-6 bg-[#2A2A2A] border-t border-white/10"><span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] font-semibold tracking-widest text-white uppercase mb-2">Drawings</span><h4 className="text-white font-medium text-xl">Floor Plan</h4></div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. THE LIVE GRID SECTION */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        
        <div className="sticky top-24 z-40 bg-[#0A0A0A]/90 backdrop-blur-md py-4 mb-12 border-b border-white/10 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 text-sm rounded-full transition-all duration-300 ${
                activeCategory === cat 
                  ? "bg-white text-black font-semibold shadow-sm" 
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p>Loading your portfolio...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20 text-gray-500 border border-white/5 rounded-2xl bg-white/5">
            <p>No projects found in this category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  key={project.id}
                >
                  <Link href={`/projects/${project.slug}`} className="group block relative overflow-hidden rounded-xl bg-gray-900 aspect-[4/3] cursor-pointer">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
                    <img 
                      src={project.coverImg} // USING LIVE CLOUDINARY IMAGE
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-6 right-6 z-20 opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
                        <ArrowUpRight size={24} />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-8 z-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <span className="block text-white/70 text-xs font-semibold tracking-widest uppercase mb-3">
                          {project.category}
                        </span>
                        <h4 className="text-white text-3xl font-medium tracking-tight">
                          {project.title}
                        </h4>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </main>
  );
}