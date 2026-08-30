"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

function ParallaxImage({ src, alt, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
        <Image 
          src={src} 
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={className}
        />
      </motion.div>
    </div>
  );
}

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Residential", "Commercial", "Modular", "Architecture"];

  // Firebase se data fetch karne ka logic
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const projectsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        // Bento grid ko dynamic sizes dene ke liye array index ka use kar rahe hain
        // Taaki layout hamesha premium aur asymmetric lage
        const formattedProjects = projectsData.map((project, index) => {
          let size = "normal";
          if (index % 6 === 0) size = "large";
          else if (index % 6 === 3) size = "wide";
          else if (index % 6 === 2) size = "tall";
          
          return { ...project, size };
        });

        setProjects(formattedProjects);
      } catch (error) {
        console.error("Error fetching projects from Firebase:", error);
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
    <section className="py-32 bg-[#0A0A0A] px-4" id="portfolio">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-3"
            >
              Our Work
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-light tracking-tight text-white"
            >
              Featured Projects.
            </motion.h3>
          </div>
          
          {/* Pill-style Filters */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-full border border-white/10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-sm rounded-full transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-white text-black font-medium shadow-sm" 
                    : "bg-transparent text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Loading State or Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 grid-flow-row-dense">
            {[...Array(6)].map((_, index) => {
              let size = "normal";
              if (index % 6 === 0) size = "large";
              else if (index % 6 === 3) size = "wide";
              else if (index % 6 === 2) size = "tall";
              
              return (
                <div 
                  key={index} 
                  className={`bg-white/5 border border-white/5 animate-pulse rounded-2xl ${
                    size === 'large' ? 'md:col-span-2 md:row-span-2' :
                    size === 'wide' ? 'md:col-span-2 md:row-span-1' :
                    size === 'tall' ? 'md:col-span-1 md:row-span-2' :
                    'md:col-span-1 md:row-span-1'
                  }`}
                ></div>
              );
            })}
          </div>
        ) : projects.length === 0 ? (
          <div className="w-full h-64 flex items-center justify-center text-gray-500 border border-white/10 rounded-2xl bg-white/5">
            <p>No projects found. Add some from the Admin Panel.</p>
          </div>
        ) : (
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 grid-flow-row-dense"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  key={project.id}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-gray-900 ${
                    project.size === 'large' ? 'md:col-span-2 md:row-span-2' :
                    project.size === 'wide' ? 'md:col-span-2 md:row-span-1' :
                    project.size === 'tall' ? 'md:col-span-1 md:row-span-2' :
                    'md:col-span-1 md:row-span-1'
                  }`}
                >
                  <Link href={`/projects/${project.slug}`} className="block w-full h-full">
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-500 z-10"></div>
                    
                    {/* Notice we use project.coverImg now, mapping directly from Firebase */}
                    <ParallaxImage 
                      src={project.coverImg || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop"} 
                      alt={project.title}
                      className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:blur-[2px]"
                    />

                    {/* Content Overlay */}
                    <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-8">
                      {/* Top Right Arrow */}
                      <div className="self-end opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>

                      {/* Bottom Text */}
                      <div className="transform translate-y-4 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        <span className="block text-white/70 text-xs font-semibold tracking-widest uppercase mb-2">
                          {project.category}
                        </span>
                        <h4 className="text-white text-2xl md:text-3xl font-medium tracking-tight">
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
      </div>
    </section>
  );
}