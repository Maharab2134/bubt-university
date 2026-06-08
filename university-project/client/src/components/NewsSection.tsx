import { useQuery } from '@tanstack/react-query';
import type { News, Event } from '@shared/schema';

export default function NewsSection() {
  const { data: featuredNews = [] } = useQuery<News[]>({
    queryKey: ['/api/news/featured'],
  });

  const { data: upcomingEvents = [] } = useQuery<Event[]>({
    queryKey: ['/api/events/upcoming'],
  });

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getMonthDay = (date: Date | string) => {
    const d = new Date(date);
    return {
      day: d.getDate().toString().padStart(2, '0'),
      month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
    };
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic':
        return 'bg-university-blue';
      case 'career':
        return 'bg-university-green';
      case 'social':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <section id="news" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="university-blue font-semibold text-lg">Stay Updated</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Latest News & Events</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Keep up with the latest happenings, achievements, and upcoming events at Prestige University.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured News */}
          <div className="lg:col-span-2">
            {featuredNews.length > 0 ? (
              <div className="news-card bg-white rounded-xl shadow-lg overflow-hidden" data-aos="fade-right">
                <img 
                  src={featuredNews[0].image} 
                  alt={featuredNews[0].title}
                  className="w-full h-64 object-cover" 
                />
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-university-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                    <span className="text-gray-500 text-sm">
                      {featuredNews[0].date ? formatDate(featuredNews[0].date) : 'No date'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{featuredNews[0].title}</h3>
                  <p className="text-gray-600 mb-6">{featuredNews[0].content}</p>
                  <button className="university-blue hover:text-blue-700 font-semibold">
                    Read Full Article <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-xl p-8 text-center" data-aos="fade-right">
                <i className="fas fa-newspaper text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-600">No featured news available at the moment.</p>
              </div>
            )}
          </div>
          
          {/* Events Sidebar */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6" data-aos="fade-left" data-aos-delay="100">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Upcoming Events</h4>
              
              {upcomingEvents.length > 0 ? (
                upcomingEvents.slice(0, 3).map((event, index) => {
                  const { day, month } = getMonthDay(event.date);
                  return (
                    <div key={event.id} className="flex space-x-4 mb-6 last:mb-0">
                      <div className={`${getCategoryColor(event.category)} text-white rounded-lg p-3 text-center min-w-[60px]`}>
                        <div className="text-lg font-bold">{day}</div>
                        <div className="text-xs">{month}</div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900">{event.title}</h5>
                        <p className="text-gray-600 text-sm">{event.description}</p>
                        <span className="text-xs university-blue">{event.time}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-600 text-sm">No upcoming events scheduled.</p>
              )}
              
              <button className="w-full mt-6 university-blue hover:text-blue-700 font-medium">
                View All Events <i className="fas fa-calendar ml-2"></i>
              </button>
            </div>
            
            {/* Quick Links */}
            <div className="bg-university-blue rounded-xl p-6 text-white" data-aos="fade-left" data-aos-delay="200">
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <div className="space-y-3">
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  <i className="fas fa-user-graduate mr-2"></i>
                  Student Portal
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  <i className="fas fa-book mr-2"></i>
                  Course Catalog
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  <i className="fas fa-building mr-2"></i>
                  Campus Map
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  <i className="fas fa-phone mr-2"></i>
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
