"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useParams } from "next/navigation";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug;
  
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Keydown listener for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null || !project || !project.gallery) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((prev) => (prev + 1) % project.gallery.length);
      if (e.key === "ArrowLeft") setLightboxIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, project]);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const q = query(collection(db, "projects"), where("slug", "==", slug));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          setProject({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() });
        } else {
          setProject(null);
        }
      } catch (error) {
        console.error("Error fetching project:", error);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-white">
        <Loader2 className="w-10 h-10 animate-spin mb-4" />
      </div>
    );
  }

  if (!project) return <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">Project Not Found</div>;

  // Determine how to render the gallery based on the number of images uploaded
  const renderGallery = () => {
    if (!project.gallery || project.gallery.length === 0) return null;

    return (
      <section className="py-24 px-4 md:px-8 bg-[#111]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-12">Project Gallery</h2>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {project.gallery.map((imgUrl, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="break-inside-avoid overflow-hidden rounded-xl bg-gray-900 group cursor-pointer relative"
                onClick={() => setLightboxIndex(index)}
              >
                <img 
                  src={imgUrl} 
                  alt={`${project.title} - view ${index + 1}`} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      
      {/* 1. HERO */}
      <section className="relative w-full h-[80vh] flex items-end pb-16 px-4 md:px-8">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent z-10"></div>
          <motion.div 
            initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full relative"
          >
            <Image 
              src={project.coverImg} alt={project.title} 
              fill priority sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <Link href="/projects" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm uppercase tracking-widest font-semibold">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-8xl font-light tracking-tight leading-none mb-4">
            {project.title}
          </motion.h1>
          <span className="text-sm font-medium tracking-widest uppercase text-gray-400">{project.category}</span>
        </div>
      </section>

      {/* 2. SPECS */}
      <section className="border-y border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Client</span><span className="text-sm font-medium">{project.client || "Not Disclosed"}</span></div>
          <div><span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Location</span><span className="text-sm font-medium">{project.location || "N/A"}</span></div>
          <div><span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Area</span><span className="text-sm font-medium">{project.area || "N/A"}</span></div>
          <div><span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Timeline</span><span className="text-sm font-medium">{project.timeline || "N/A"}</span></div>
        </div>
      </section>

      {/* 3. BRIEF */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/3 shrink-0"><h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase">The Vision</h2></div>
          <div className="md:w-2/3"><p className="text-xl md:text-3xl font-light leading-relaxed text-gray-200">{project.brief}</p></div>
        </div>
      </section>

      {/* 4. DYNAMIC GALLERY (Rendered only if images exist) */}
      {renderGallery()}

      {/* 5. NEXT PROJECT CTA */}
      <section className="py-32 px-4 md:px-8 border-t border-white/10 text-center">
        <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-6">Continue Exploring</h2>
        <Link href="/projects" className="group inline-flex items-center flex-col gap-6">
          <span className="text-4xl md:text-6xl font-light tracking-tight text-white group-hover:text-gray-400 transition-colors">
            Back to All Projects
          </span>
          <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
             <ArrowRight className="text-white group-hover:text-black transition-colors" />
          </div>
        </Link>
      </section>

      {/* 6. LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-sm"
          >
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-8 right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-50"
            >
              <X size={24} />
            </button>
            
            <button 
              onClick={() => setLightboxIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)}
              className="absolute left-4 md:left-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-50"
            >
              <ChevronLeft size={32} />
            </button>

            <motion.div 
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full max-w-5xl max-h-[85vh] p-4 flex items-center justify-center"
            >
              <img 
                src={project.gallery[lightboxIndex]} 
                alt="Lightbox view" 
                className="max-w-full max-h-full object-contain shadow-2xl"
              />
            </motion.div>

            <button 
              onClick={() => setLightboxIndex((prev) => (prev + 1) % project.gallery.length)}
              className="absolute right-4 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors z-50"
            >
              <ChevronRight size={32} />
            </button>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest font-semibold">
              {lightboxIndex + 1} / {project.gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}