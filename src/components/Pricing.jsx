"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const packages = [
    {
      name: "Architectural",
      desc: "Essential structural planning and blueprints.",
      price: "₹20",
      unit: "/sq. ft.",
      features: ["Presentation", "Layout Plan", "Working Drawing", "3D Elevation"],
      popular: false,
    },
    {
      name: "Interior Setup",
      desc: "End-to-end spatial design and material curation.",
      price: "₹50",
      unit: "/sq. ft.",
      features: ["Presentation", "Layout Plan", "Working Drawing", "3D Elevation", "Premium Material Selection", "Execution Support"],
      popular: true,
    },
    {
      name: "3D Design Only",
      desc: "High-fidelity visual renders for your space.",
      price: "₹25",
      unit: "/sq. ft.",
      features: ["Renders & Source File", "Environment Setup", "Material Edit", "Realistic Light Settings"],
      popular: false,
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
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    <section className="py-32 bg-[#FAFAFA] px-4 border-t border-gray-100" id="pricing">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-4"
          >
            Clear Investment
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-light tracking-tight text-black"
          >
            Service Packages.
          </motion.h3>
        </div>

        {/* Pricing Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
        >
          {packages.map((pkg, index) => (
            <motion.div 
              key={index} 
              variants={cardVariants}
              className={`relative flex flex-col p-8 md:p-10 transition-all duration-500 group ${
                pkg.popular 
                  ? "bg-[#0A0A0A] text-white shadow-2xl shadow-black/20 md:-translate-y-4 border border-black" 
                  : "bg-white text-black border border-gray-200 hover:border-black/30 hover:shadow-xl hover:shadow-black/5"
              }`}
            >
              {/* Most Selected Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-full shadow-sm">
                  Most Selected
                </div>
              )}
              
              <div className="mb-8">
                <h4 className={`text-2xl font-medium mb-3 tracking-tight ${pkg.popular ? "text-white" : "text-black"}`}>
                  {pkg.name}
                </h4>
                <p className={`text-sm font-light leading-relaxed ${pkg.popular ? "text-gray-400" : "text-gray-500"}`}>
                  {pkg.desc}
                </p>
              </div>

              <div className={`mb-8 border-b pb-8 ${pkg.popular ? "border-white/10" : "border-gray-100"}`}>
                <span className={`text-5xl font-light tracking-tight ${pkg.popular ? "text-white" : "text-black"}`}>
                  {pkg.price}
                </span>
                <span className={`text-sm ml-1 ${pkg.popular ? "text-gray-400" : "text-gray-500"}`}>
                  {pkg.unit}
                </span>
              </div>
              
              <ul className="space-y-5 mb-10 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm">
                    <Check 
                      size={18} 
                      className={`mr-3 shrink-0 mt-0.5 ${pkg.popular ? "text-white" : "text-black"}`} 
                      strokeWidth={2}
                    />
                    <span className={`font-light leading-relaxed ${pkg.popular ? "text-gray-300" : "text-gray-600"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 text-sm font-semibold tracking-wide transition-all duration-300 ${
                pkg.popular 
                  ? "bg-white text-black hover:bg-gray-200 hover:scale-[1.02]" 
                  : "bg-transparent text-black border border-black hover:bg-black hover:text-white"
              }`}>
                Book Consultation
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}