"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight, ChevronDown, Loader2, CheckCircle2 } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import MagneticButton from "@/components/MagneticButton";

export default function ContactForm() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    details: "",
    honey: "" // Honeypot field
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const servicesList = [
    "Interior Design",
    "Architectural Planning",
    "Modular Execution",
    "Only 3D Elevation"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Honeypot spam check - if filled, silently fail
    if (formData.honey) {
      console.warn("Bot detected, silently ignoring submission.");
      setSuccess(true); // Fake success for the bot
      setTimeout(() => setSuccess(false), 5000);
      return;
    }

    if (!formData.service) {
      alert("Please select a service required.");
      return;
    }
    
    setLoading(true);
    try {
      // Data Firebase ke "leads" collection mein jayega
      await addDoc(collection(db, "leads"), {
        ...formData,
        status: "New", // Default status tracking ke liye
        createdAt: new Date(),
      });
      
      setSuccess(true);
      setFormData({ firstName: "", lastName: "", email: "", service: "", details: "", honey: "" });
      
      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting lead:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-32 bg-[#0A0A0A] px-4 overflow-hidden" id="contact">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left Side: Contact Information */}
        <div className="flex flex-col justify-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-4">
            Get in Touch
          </motion.h2>
          <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-light tracking-tight text-white mb-8 leading-tight">
            Lets discuss your <br/> next space.
          </motion.h3>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-400 mb-16 max-w-md font-light leading-relaxed">
            Fill out the form with your project details, and our design team will get back to you within 24 hours to schedule a consultation.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 1 }} className="space-y-10">
            <div className="flex items-start group">
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:border-white transition-colors duration-300 mr-6"><Phone className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors duration-300" strokeWidth={1.5} /></div>
              <div><h4 className="font-semibold tracking-wider text-sm text-gray-300 uppercase mb-1">Phone</h4><a href="tel:+919129810830" className="text-xl text-white font-light hover:text-gray-300 transition-colors">+91 91298 10830</a></div>
            </div>
            <div className="flex items-start group">
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:border-white transition-colors duration-300 mr-6"><Mail className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors duration-300" strokeWidth={1.5} /></div>
              <div><h4 className="font-semibold tracking-wider text-sm text-gray-300 uppercase mb-1">Email</h4><a href="mailto:mohdweasely@gmail.com" className="text-xl text-white font-light hover:text-gray-300 transition-colors">mohdweasely@gmail.com</a></div>
            </div>
            <div className="flex items-start group">
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:border-white transition-colors duration-300 mr-6"><MapPin className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors duration-300" strokeWidth={1.5} /></div>
              <div><h4 className="font-semibold tracking-wider text-sm text-gray-300 uppercase mb-1">Studio</h4><p className="text-xl text-white font-light leading-relaxed">IMW Spaces Design Studio<br />Lucknow, Uttar Pradesh<br />India</p></div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Glassmorphism Form */}
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-white/5 backdrop-blur-xl p-8 md:p-12 border border-white/10 rounded-2xl shadow-2xl">
          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6"><CheckCircle2 className="text-black w-8 h-8" /></div>
              <h3 className="text-2xl font-semibold text-white mb-2">Request Received</h3>
              <p className="text-gray-400">Our design team will contact you shortly.</p>
            </div>
          ) : (
            <form className="space-y-10" onSubmit={handleSubmit}>
              
              {/* Honeypot field (hidden from view and screen readers) */}
              <div className="hidden absolute w-0 h-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="honey">Do not fill this out if you are human</label>
                <input type="text" id="honey" name="honey" value={formData.honey} onChange={handleChange} tabIndex="-1" autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group">
                  <input type="text" id="firstName" value={formData.firstName} onChange={handleChange} className="block w-full bg-transparent border-0 border-b border-white/20 py-3 px-0 text-white focus:ring-0 focus:border-white transition-colors peer" placeholder=" " required />
                  <label htmlFor="firstName" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">First Name</label>
                </div>
                <div className="relative group">
                  <input type="text" id="lastName" value={formData.lastName} onChange={handleChange} className="block w-full bg-transparent border-0 border-b border-white/20 py-3 px-0 text-white focus:ring-0 focus:border-white transition-colors peer" placeholder=" " required />
                  <label htmlFor="lastName" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Last Name</label>
                </div>
              </div>

              <div className="relative group">
                <input type="email" id="email" value={formData.email} onChange={handleChange} className="block w-full bg-transparent border-0 border-b border-white/20 py-3 px-0 text-white focus:ring-0 focus:border-white transition-colors peer" placeholder=" " required />
                <label htmlFor="email" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email Address</label>
              </div>

              <div className="relative z-50">
                <div className="block w-full bg-transparent border-0 border-b border-white/20 py-3 px-0 text-white cursor-pointer flex justify-between items-center transition-colors hover:border-white/50" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                  <span className={formData.service ? "text-white" : "text-gray-500/0"}>{formData.service || "Placeholder"}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
                <label className={`absolute text-sm duration-300 transform -z-10 origin-[0] ${formData.service || isDropdownOpen ? "scale-75 -translate-y-6 top-3 left-0 text-white" : "scale-100 translate-y-0 top-3 text-gray-500"}`}>Service Required</label>
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full left-0 w-full mt-1 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-2xl overflow-hidden">
                      {servicesList.map((service, idx) => (
                        <div key={idx} className="px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white cursor-pointer transition-colors" onClick={() => { setFormData({...formData, service}); setIsDropdownOpen(false); }}>{service}</div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative group z-0">
                <textarea id="details" value={formData.details} onChange={handleChange} rows={4} className="block w-full bg-transparent border-0 border-b border-white/20 py-3 px-0 text-white focus:ring-0 focus:border-white transition-colors resize-none peer" placeholder=" " required></textarea>
                <label htmlFor="details" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Project Details</label>
              </div>

              <MagneticButton className="w-full mt-8">
                <button type="submit" disabled={loading} className="w-full bg-white text-black px-8 py-5 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-gray-200 transition-colors flex items-center justify-center gap-3 disabled:opacity-50">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Submit Request"} {loading ? "" : <ArrowRight size={18} />}
                </button>
              </MagneticButton>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}