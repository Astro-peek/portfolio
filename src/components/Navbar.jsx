import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // Navbar height offset
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-panel py-3 md:py-4 shadow-lg shadow-black/10' : 'bg-transparent py-4 md:py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Brand Logo */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center space-x-2 text-xl font-bold tracking-tight text-white hover:text-accent transition-colors group z-50"
          >
            <Code2 className="h-6 w-6 text-accent group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-accent">
              Paras.Dev
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm tracking-wide transition-colors relative py-1 hover:text-white ${
                  activeSection === item.href.substring(1)
                    ? 'text-accent font-semibold'
                    : 'text-slate-400'
                }`}
              >
                {item.label}
                {activeSection === item.href.substring(1) && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full animate-pulse" />
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-xs uppercase tracking-wider font-semibold bg-accent/15 border border-accent/30 text-accent hover:bg-accent hover:text-white px-4 py-2 rounded-lg transition-all duration-300"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors relative z-50"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Backdrop overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <div className={`fixed top-0 right-0 bottom-0 z-40 w-4/5 max-w-[300px] bg-dark-950/98 backdrop-blur-xl md:hidden transition-transform duration-300 ease-in-out flex flex-col justify-between p-6 pt-24 border-l border-white/5 shadow-2xl ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col space-y-6">
          <div className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-white/5 pb-2 mb-2">
            Navigation
          </div>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-lg tracking-wide transition-all duration-200 flex items-center justify-between ${
                activeSection === item.href.substring(1) 
                  ? 'text-accent font-bold translate-x-1' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {activeSection === item.href.substring(1) && (
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              )}
            </a>
          ))}
        </div>
        
        <div className="space-y-4">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="w-full block text-center tracking-wide font-semibold bg-accent text-white py-3 rounded-xl hover:bg-accent/80 transition-all"
          >
            Hire Me
          </a>
          <p className="text-[10px] text-center text-slate-500">
            &copy; {new Date().getFullYear()} Paras Gupta
          </p>
        </div>
      </div>
    </>
  );
}
