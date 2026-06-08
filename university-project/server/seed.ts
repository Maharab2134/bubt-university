import { db } from "./db";
import { courses, news, events } from "@shared/schema";

export async function seedDatabase() {
  console.log("Seeding database...");

  // Check if data already exists
  const existingCourses = await db.select().from(courses);
  if (existingCourses.length > 0) {
    console.log("Database already seeded");
    return;
  }

  // Insert sample courses
  const sampleCourses = [
    {
      title: "Computer Science Engineering",
      description: "Comprehensive program covering software development, AI, and emerging technologies.",
      category: "engineering",
      duration: "4 Years",
      price: 45000,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Master of Business Administration",
      description: "Advanced business education with focus on leadership and strategic thinking.",
      category: "business",
      duration: "2 Years",
      price: 55000,
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Biotechnology",
      description: "Cutting-edge program in molecular biology and genetic engineering.",
      category: "science",
      duration: "4 Years",
      price: 42000,
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Digital Media Arts",
      description: "Creative program combining traditional arts with digital innovation.",
      category: "arts",
      duration: "3 Years",
      price: 38000,
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Mechanical Engineering",
      description: "Traditional engineering with modern automation and robotics focus.",
      category: "engineering",
      duration: "4 Years",
      price: 44000,
      image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Digital Marketing",
      description: "Modern marketing strategies in the digital age with hands-on experience.",
      category: "business",
      duration: "3 Years",
      price: 35000,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    }
  ];

  await db.insert(courses).values(sampleCourses);

  // Insert sample news
  const sampleNews = [
    {
      title: "Spring 2024 Graduation Ceremony",
      content: "Join us in celebrating the achievements of over 2,500 graduates as they embark on their next journey. The ceremony will feature keynote speaker Dr. Sarah Johnson, renowned scientist and alumna.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      featured: true
    },
    {
      title: "New Research Center Opens",
      content: "Our state-of-the-art AI and Robotics Research Center is now open, featuring cutting-edge equipment and collaborative spaces.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      featured: false
    }
  ];

  await db.insert(news).values(sampleNews);

  // Insert sample events
  const sampleEvents = [
    {
      title: "Research Symposium",
      description: "Annual showcase of student research projects",
      date: new Date("2024-03-22"),
      time: "10:00 AM - 4:00 PM",
      category: "academic"
    },
    {
      title: "Career Fair 2024",
      description: "Connect with top employers and internship opportunities",
      date: new Date("2024-03-28"),
      time: "9:00 AM - 5:00 PM",
      category: "career"
    },
    {
      title: "Alumni Homecoming",
      description: "Reunion weekend with special activities",
      date: new Date("2024-04-05"),
      time: "All Day Event",
      category: "social"
    }
  ];

  await db.insert(events).values(sampleEvents);

  console.log("Database seeded successfully!");
}