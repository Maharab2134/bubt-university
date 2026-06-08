import { useState, useEffect } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-xl' 
            : 'bg-white shadow-lg'
        }`}
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8" style={{ color: 'var(--university-blue)' }} />
              <span className="text-xl font-bold text-gray-900">Prestige University</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('courses')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                Courses
              </button>
              <button 
                onClick={() => scrollToSection('news')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                News
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-university-blue transition-colors font-medium"
              >
                Contact
              </button>
              <button className="bg-university-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-gray-700 hover:text-university-blue"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div 
        className={`mobile-menu fixed top-0 right-0 w-64 h-full bg-white shadow-lg md:hidden z-50 ${
          isMobileMenuOpen ? 'active' : ''
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="text-lg font-bold">Menu</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-500"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="space-y-4">
            <button 
              onClick={() => scrollToSection('home')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('courses')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              Courses
            </button>
            <button 
              onClick={() => scrollToSection('news')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              News
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block text-gray-700 hover:text-university-blue transition-colors py-2 w-full text-left"
            >
              Contact
            </button>
            <button className="w-full bg-university-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors mt-4">
              Apply Now
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
}
