
import React from 'react';
import { 
  LayoutDashboard, 
  Bell, 
  BookOpen, 
  FileText, 
  BarChart3, 
} from 'lucide-react';

export const SIDEBAR_ITEMS = [
  { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'jee', label: 'JEE Preparation', icon: <BookOpen size={20} /> },
  { id: 'exam', label: 'Exam Mode', icon: <FileText size={20} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
];

export const SLIDES_CONTENT = [
  {
    id: 1,
    title: "India's #1 Agentic AI Platform",
    subtitle: "The future of learning is here. Our AI doesn't just teach; it understands you.",
    quote: "Learn smarter, not harder. Smartlearners.ai is your personal path to the top.",
    author: "Founder, Smartlearners",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    type: 'hero',
    accentColor: '#3b82f6'
  },
  {
    id: 2,
    title: "Visual Growth Tracking",
    subtitle: "Real-time analytics for parents to monitor progress with 100% transparency.",
    quote: "Knowing where you are is the first step to getting where you want to be.",
    author: "Topper Student",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    type: 'analytics',
    accentColor: '#10b981'
  },
  {
    id: 3,
    title: "24/7 Smart AI Tutor",
    subtitle: "Doubt clearance at midnight? Our friendly AI is always awake and ready.",
    quote: "Questions are the beginning of knowledge. Never stop asking.",
    author: "A.P.J. Abdul Kalam",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200",
    type: 'feature',
    accentColor: '#06b6d4'
  },
  {
    id: 4,
    title: "Personalized JEE/Board Focus",
    subtitle: "Custom practice sets that adapt to your speed and accuracy automatically.",
    quote: "Success is a series of small wins. We help you win every single day.",
    author: "Academic Head",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200",
    type: 'mockup',
    accentColor: '#8b5cf6'
  },
  {
    id: 5,
    title: "Bridge Your Learning Gaps",
    subtitle: "Our AI identifies 'Blind Spots' in your knowledge and fills them instantly.",
    quote: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1200",
    type: 'feature',
    accentColor: '#f59e0b'
  },
  {
    id: 6,
    title: "Detailed Student Analysis",
    subtitle: "From accuracy to time-management, we track every second of your learning.",
    quote: "Data-driven learning is the fastest way to improve marks for Grade 6-12.",
    author: "Parent Review",
    avatar: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    type: 'analytics',
    accentColor: '#ec4899'
  },
  {
    id: 7,
    title: "Become a Topper Effortlessly",
    subtitle: "Smart habits led by Agentic AI ensure you never feel overwhelmed by study.",
    quote: "Believe in yourself and the rest will fall into place.",
    author: "Successful Student",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    type: 'hero',
    accentColor: '#6366f1'
  },
  {
    id: 8,
    title: "Instant WhatsApp Support",
    subtitle: "Facing a doubt? Just drop a message on WhatsApp and get instant help.",
    quote: "We are just one message away from solving your academic troubles.",
    author: "Support Team",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200",
    type: 'whatsapp',
    accentColor: '#25D366'
  },
  {
    id: 9,
    title: "Free Access for Visitors!",
    subtitle: "Join the revolution today at our stall and get premium features for FREE.",
    quote: "Small steps in the right direction lead to the biggest changes.",
    author: "Learning Expert",
    avatar: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1513258496099-48168024adb0?auto=format&fit=crop&q=80&w=1200",
    type: 'cta',
    accentColor: '#ef4444'
  },
  {
    id: 10,
    title: "Smartlearners.ai Journey",
    subtitle: "Transforming from a student to a high-performer with the power of AI.",
    quote: "Aim for the stars, and let Smartlearners.ai be your rocket.",
    author: "National Topper",
    avatar: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=300",
    bgImage: "https://images.unsplash.com/photo-1523050853064-db7ef6b26084?auto=format&fit=crop&q=80&w=1200",
    type: 'hero',
    accentColor: '#2563eb'
  }
];
