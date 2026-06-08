import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitContactMutation = useMutation({
    mutationFn: (data: ContactFormData) => 
      apiRequest('POST', '/api/contact', data),
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message! We will get back to you soon.",
      });
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to send message. Please try again.",
      });
      console.error('Contact form error:', error);
    }
  });

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields.",
      });
      return;
    }

    submitContactMutation.mutate(formData);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="university-blue font-semibold text-lg">Get In Touch</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Contact Us</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Have questions about admissions, programs, or campus life? We're here to help you on your educational journey.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div data-aos="fade-right">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName" className="block text-gray-700 font-medium mb-2">
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="John"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="block text-gray-700 font-medium mb-2">
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Doe"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="john.doe@email.com"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                    Subject *
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('subject', value)} required>
                    <SelectTrigger className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="admissions">Admissions</SelectItem>
                      <SelectItem value="academic">Academic Programs</SelectItem>
                      <SelectItem value="financial">Financial Aid</SelectItem>
                      <SelectItem value="visit">Campus Visit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us how we can help you..."
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-university-blue focus:ring-1 focus:ring-university-blue outline-none transition-colors resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={submitContactMutation.isPending}
                  className="w-full bg-university-blue text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50"
                >
                  {submitContactMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <i className="fas fa-paper-plane ml-2"></i>
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
          
          {/* Contact Info & Map */}
          <div data-aos="fade-left">
            {/* Contact Information */}
            <div className="space-y-8 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-university-blue text-white p-3 rounded-lg">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Visit Our Campus</h4>
                  <p className="text-gray-600">123 University Ave<br />Academic City, AC 12345</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-university-green text-white p-3 rounded-lg">
                  <i className="fas fa-phone text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Call Us</h4>
                  <p className="text-gray-600">Admissions: +1 (555) 123-4567<br />General: +1 (555) 987-6543</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-purple-500 text-white p-3 rounded-lg">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Us</h4>
                  <p className="text-gray-600">admissions@prestige.edu<br />info@prestige.edu</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-orange-500 text-white p-3 rounded-lg">
                  <i className="fas fa-clock text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Hours</h4>
                  <p className="text-gray-600">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 3:00 PM</p>
                </div>
              </div>
            </div>
            
            {/* Embedded Map Placeholder */}
            <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
              <div className="text-center">
                <i className="fas fa-map text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-500">Interactive Campus Map</p>
                <button className="mt-2 university-blue hover:text-blue-700 font-medium">
                  View Full Map <i className="fas fa-external-link-alt ml-1"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
