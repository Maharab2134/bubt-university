export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right">
            <img 
              src="https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Historic university building" 
              className="rounded-2xl shadow-xl" 
            />
          </div>
          <div data-aos="fade-left">
            <div className="mb-6">
              <span className="university-blue font-semibold text-lg">About Prestige University</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Shaping Tomorrow's Leaders</h2>
            </div>
            <p className="text-gray-600 text-lg mb-6">
              Founded in 1973, Prestige University has been at the forefront of academic excellence and innovation. We are committed to providing world-class education that prepares students for success in an ever-changing global landscape.
            </p>
            <p className="text-gray-600 text-lg mb-8">
              Our diverse community of scholars, researchers, and students creates an environment where ideas flourish and futures are shaped. With cutting-edge facilities and renowned faculty, we offer unparalleled opportunities for growth and discovery.
            </p>
            
            {/* Key Features */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <i className="fas fa-award university-blue text-xl"></i>
                <span className="text-gray-700 font-medium">Accredited Programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-globe university-blue text-xl"></i>
                <span className="text-gray-700 font-medium">Global Recognition</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-users university-blue text-xl"></i>
                <span className="text-gray-700 font-medium">Expert Faculty</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-laptop university-blue text-xl"></i>
                <span className="text-gray-700 font-medium">Modern Facilities</span>
              </div>
            </div>
            
            <button className="mt-8 bg-university-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
