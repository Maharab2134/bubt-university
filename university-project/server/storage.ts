import { 
  users, 
  courses, 
  news, 
  events, 
  contacts,
  type User, 
  type InsertUser,
  type Course,
  type InsertCourse,
  type News,
  type InsertNews,
  type Event,
  type InsertEvent,
  type Contact,
  type InsertContact
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCourses(): Promise<Course[]>;
  getCoursesByCategory(category: string): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  getAllNews(): Promise<News[]>;
  getFeaturedNews(): Promise<News[]>;
  createNews(news: InsertNews): Promise<News>;
  
  getAllEvents(): Promise<Event[]>;
  getUpcomingEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private courses: Map<number, Course>;
  private news: Map<number, News>;
  private events: Map<number, Event>;
  private contacts: Map<number, Contact>;
  private currentUserId: number;
  private currentCourseId: number;
  private currentNewsId: number;
  private currentEventId: number;
  private currentContactId: number;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.news = new Map();
    this.events = new Map();
    this.contacts = new Map();
    this.currentUserId = 1;
    this.currentCourseId = 1;
    this.currentNewsId = 1;
    this.currentEventId = 1;
    this.currentContactId = 1;
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize sample courses
    const sampleCourses: InsertCourse[] = [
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

    sampleCourses.forEach(course => {
      this.createCourse(course);
    });

    // Initialize sample news
    const sampleNews: InsertNews[] = [
      {
        title: "Spring 2024 Graduation Ceremony",
        content: "Join us in celebrating the achievements of over 2,500 graduates as they embark on their next journey. The ceremony will feature keynote speaker Dr. Sarah Johnson, renowned scientist and alumna.",
        image: "https://pixabay.com/get/gf01a69d03be061ba62814c5324061e6342360d6f7945399a71e1d711d80afdbb1d690a455d42fd34ea6968e6e9ca58cd42169f88a3cb4863ab5be2619a4af139_1280.jpg",
        featured: true
      }
    ];

    sampleNews.forEach(news => {
      this.createNews(news);
    });

    // Initialize sample events
    const sampleEvents: InsertEvent[] = [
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

    sampleEvents.forEach(event => {
      this.createEvent(event);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(
      course => course.category === category
    );
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = this.currentCourseId++;
    const course: Course = { 
      ...insertCourse, 
      id, 
      createdAt: new Date() 
    };
    this.courses.set(id, course);
    return course;
  }

  async getAllNews(): Promise<News[]> {
    return Array.from(this.news.values());
  }

  async getFeaturedNews(): Promise<News[]> {
    return Array.from(this.news.values()).filter(
      news => news.featured
    );
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = this.currentNewsId++;
    const news: News = { 
      ...insertNews, 
      id, 
      date: new Date(),
      featured: insertNews.featured ?? false
    };
    this.news.set(id, news);
    return news;
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async getUpcomingEvents(): Promise<Event[]> {
    const now = new Date();
    return Array.from(this.events.values()).filter(
      event => event.date > now
    ).sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = this.currentEventId++;
    const event: Event = { ...insertEvent, id };
    this.events.set(id, event);
    return event;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date(),
      phone: insertContact.phone ?? null
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.category, category));
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const [newCourse] = await db
      .insert(courses)
      .values(course)
      .returning();
    return newCourse;
  }

  async getAllNews(): Promise<News[]> {
    return await db.select().from(news);
  }

  async getFeaturedNews(): Promise<News[]> {
    return await db.select().from(news).where(eq(news.featured, true));
  }

  async createNews(newsItem: InsertNews): Promise<News> {
    const [newNews] = await db
      .insert(news)
      .values({
        ...newsItem,
        featured: newsItem.featured ?? false
      })
      .returning();
    return newNews;
  }

  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getUpcomingEvents(): Promise<Event[]> {
    const now = new Date();
    return await db.select().from(events);
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db
      .insert(events)
      .values(event)
      .returning();
    return newEvent;
  }

  async createContact(contact: InsertContact): Promise<Contact> {
    const [newContact] = await db
      .insert(contacts)
      .values({
        ...contact,
        phone: contact.phone ?? null
      })
      .returning();
    return newContact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return await db.select().from(contacts);
  }
}

export const storage = new DatabaseStorage();
