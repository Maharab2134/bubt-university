import { useState } from 'react';

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "University library"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Campus sports"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Student dormitory"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "University cafeteria"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Modern lecture hall"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Campus courtyard"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Research laboratory"
  },
  {
    id: 8,
    src: "https://pixabay.com/get/g2a361c1222d718ccda2444f0908130c9c4d753076f12dd98d503e245d61c2697830655d2f14d7ef442799b53f10acfdbabbf7d02a201371bf798ab6be4e0ea73_1280.jpg",
    alt: "Graduation celebration"
  }
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="university-blue font-semibold text-lg">Campus Life</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Photo Gallery</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Take a visual journey through our vibrant campus life, state-of-the-art facilities, and memorable moments.
            </p>
          </div>
          
          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryItems.map((item, index) => (
              <div 
                key={item.id}
                className="gallery-item rounded-lg overflow-hidden aspect-square cursor-pointer" 
                data-aos="zoom-in" 
                data-aos-delay={(index % 4) * 100 + 100}
                onClick={() => openLightbox(item)}
              >
                <img 
                  src={item.src} 
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                />
                <div className="gallery-overlay">
                  <i className="fas fa-search-plus text-white text-2xl"></i>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-university-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              View Full Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button 
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl"
            >
              <i className="fas fa-times"></i>
            </button>
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-lg font-semibold">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
