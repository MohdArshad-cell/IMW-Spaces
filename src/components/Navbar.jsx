"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, User } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "py-4" : "py-6"
      }`}
    >
      {/* Background blur layer that only shows when scrolled */}
      <div className={`absolute inset-0 transition-opacity duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 opacity-100" : "opacity-0"
      }`}></div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        
        {/* Left: Typographic Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className={`flex items-baseline tracking-tighter ${isScrolled ? "text-black" : "text-white"}`}>
            <span className="text-2xl font-bold">IMW</span>
            <span className="text-xl font-light ml-1">Spaces.</span>
          </div>
        </Link>

        {/* Center: Floating Pill Navigation */}
        <div className={`hidden md:flex items-center justify-center gap-1 px-2 py-1.5 rounded-full transition-colors duration-300 ${
          isScrolled ? "bg-gray-100/50" : "bg-white/10 backdrop-blur-sm border border-white/20"
        }`}>
          {/* LOGIC CHANGED HERE */}
          <Link href="/" className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isScrolled ? "text-gray-600 hover:text-black hover:bg-white shadow-sm" : "text-gray-200 hover:text-white hover:bg-white/20"}`}>Home</Link>
          <Link href="/projects" className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isScrolled ? "text-gray-600 hover:text-black hover:bg-white shadow-sm" : "text-gray-200 hover:text-white hover:bg-white/20"}`}>Projects</Link>
          <Link href="/#services" className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isScrolled ? "text-gray-600 hover:text-black hover:bg-white shadow-sm" : "text-gray-200 hover:text-white hover:bg-white/20"}`}>Services</Link>
          <Link href="/#pricing" className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isScrolled ? "text-gray-600 hover:text-black hover:bg-white shadow-sm" : "text-gray-200 hover:text-white hover:bg-white/20"}`}>Pricing</Link>
        </div>

        {/* Right: Actions (Login + CTA) */}
        <div className="hidden md:flex items-center gap-4 flex-shrink-0">
          <Link 
            href="/admin" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              isScrolled ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"
            }`}
          >
            <User size={16} />
            LOGIN
          </Link>
          
          <Link 
            href="/#contact"
            className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
              isScrolled 
                ? "bg-black text-white hover:bg-gray-800 shadow-md hover:shadow-lg" 
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            GET QUOTE
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden relative z-10 ${isScrolled || mobileMenuOpen ? "text-black" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center gap-4 md:hidden text-black border-t border-gray-100">
          {/* AND CHANGED HERE */}
          <Link href="/" className="text-lg font-medium w-full text-center py-2 hover:bg-gray-50" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link href="/projects" className="text-lg font-medium w-full text-center py-2 hover:bg-gray-50" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
          <Link href="/#services" className="text-lg font-medium w-full text-center py-2 hover:bg-gray-50" onClick={() => setMobileMenuOpen(false)}>Services</Link>
          <Link href="/#pricing" className="text-lg font-medium w-full text-center py-2 hover:bg-gray-50" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
          
          <div className="w-11/12 h-px bg-gray-100 my-2"></div>
          <Link href="/admin" className="text-gray-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Admin Login</Link>
          <button className="bg-black text-white px-8 py-4 rounded-full w-11/12 font-medium tracking-wide">
            GET QUOTE
          </button>
        </div>
      )}
    </nav>
  );
}