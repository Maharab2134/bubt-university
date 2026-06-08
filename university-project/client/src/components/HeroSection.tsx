export default function HeroSection() {
  const scrollToNext = () => {
    const element = document.getElementById('statistics');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white" data-aos="fade-right" data-aos-duration="1000">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Excellence in <span className="text-yellow-300">Education</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Empowering minds, shaping futures. Join our community of scholars and innovators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-university-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <i className="fas fa-play mr-2"></i>
                Virtual Tour
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-university-blue transition-colors">
                <i className="fas fa-download mr-2"></i>
                Download Brochure
              </button>
            </div>
          </div>
          <div className="hidden lg:block" data-aos="fade-left" data-aos-duration="1000">
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="University campus with students" 
              className="rounded-2xl shadow-2xl hover-lift" 
            />
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <button onClick={scrollToNext}>
          <i className="fas fa-chevron-down text-2xl"></i>
        </button>
      </div>
    </section>
  );
}
