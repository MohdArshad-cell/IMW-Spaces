"use client";
import { motion } from "framer-motion";
import { Building2, Home, Blocks, PenTool, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      num: "01",
      title: "Interior Design",
      desc: "Curated aesthetic designs for residential and commercial spaces focusing on function, form, and flow.",
      icon: <Home className="w-10 h-10 text-black relative z-10" strokeWidth={1} />
    },
    {
      num: "02",
      title: "Architecture",
      desc: "Comprehensive structural planning, 3D elevations, and meticulous civil execution blueprints.",
      icon: <Building2 className="w-10 h-10 text-black relative z-10" strokeWidth={1} />
    },
    {
      num: "03",
      title: "Modular Execution",
      desc: "Production-ready modular kitchens, wardrobes, and customized high-end storage solutions.",
      icon: <Blocks className="w-10 h-10 text-black relative z-10" strokeWidth={1} />
    },
    {
      num: "04",
      title: "Detailed Drawings",
      desc: "Technical blueprints including floor plans, electrical, and complex plumbing documentation.",
      icon: <PenTool className="w-10 h-10 text-black relative z-10" strokeWidth={1} />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    <section className="relative py-32 bg-[#FCFCFC] px-4 border-t border-gray-100 overflow-hidden" id="services">
      
      {/* 1. BOOSTED Ambient Lighting - Making them brighter and larger */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-gray-200/60 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gray-200/50 rounded-full blur-[130px] pointer-events-none"></div>

      {/* 2. BOOSTED Blueprint Grid - Darker lines, larger pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="md:w-3/5">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-4"
            >
              Core Expertise
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-light tracking-tight text-black leading-tight"
            >
              From raw concept to <br className="hidden md:block" />
              <span className="font-medium">flawless execution.</span>
            </motion.h3>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="md:w-2/5 md:border-l border-gray-200 md:pl-8"
          >
            <p className="text-gray-500 font-light leading-relaxed">
              We bridge the gap between imagination and reality. Every line we draw and every material we select is engineered to elevate the human experience within the spaces we create.
            </p>
          </motion.div>
        </div>

        {/* Enhanced Grid with boosted numbers and larger icons */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
            key={index} 
            variants={cardVariants}
            className="group relative bg-white p-8 border border-gray-200 hover:border-black transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[360px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-2xl hover:shadow-black/5"
            >
              {/* New Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>

              {/* Massive, Boosted Background Number - Made darker and bolder */}
              <span className="absolute -bottom-10 -right-4 text-[200px] font-extrabold text-gray-100/80 group-hover:text-gray-200 transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-105 z-0 pointer-events-none leading-none select-none tracking-tighter">
                {service.num}
              </span>

              <div className="relative z-10 flex justify-between items-start">
                <div className="p-3 bg-gray-50 rounded-xl">
                  {service.icon}
                </div>
                <div className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all duration-500">
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:-rotate-45 transition-all duration-500" />
                </div>
              </div>
              
              <div className="relative z-10 mt-auto pt-16">
                <h4 className="text-2xl font-semibold mb-3 text-black tracking-tight">{service.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  {service.desc}
                </p>
              </div>
              
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}