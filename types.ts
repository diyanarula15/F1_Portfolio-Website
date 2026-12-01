import React from 'react';

export interface Project {
  id: number;
  title: string;
  tagline?: string;
  award?: string;
  category: string;
  filterCategory: 'full-stack' | 'ai-ml' | 'creative' | 'systems';
  description: string;
  metrics?: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  image: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  duration: string;
  location?: string;
  highlights: string[];
  techStack: string[];
  type: 'education' | 'work' | 'hackathon';
}

export interface Stat {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

export interface Achievement {
  id: number;
  title: string;
  event: string;
  badge: string;
  level: 'gold' | 'silver' | 'rosso';
  description: string;
  date: string;
}

export interface Hobby {
  title: string;
  type: string;
  description: string;
  gridArea: string;
  icon: React.ReactNode;
  accentBorder: string;
  accentText: string;
  image: string;
}
