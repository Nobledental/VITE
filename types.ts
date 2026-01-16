
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  keywords?: string; // For search functionality
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  role: string;
  experience: string;
  image: string;
  cases: string;
  success: string;
  aligners: boolean;
  books?: { title: string; img: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  sources?: { uri: string; title: string }[];
}
