
import React from 'react';
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Minimal Edit',
    category: 'Commercial',
    thumbnail: 'https://picsum.photos/seed/midnight/1280/720',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'A sleek automotive commercial focusing on lighting and high-speed motion.',
    aspectRatio: '16:9'
  },
  {
    id: '2',
    title: 'Long Informative Edit',
    category: 'Narrative',
    thumbnail: 'https://picsum.photos/seed/iceland/1280/720',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Breathtaking landscape cinematography with deep emotional resonance.',
    aspectRatio: '16:9'
  },
  {
    id: '3',
    title: 'Neon Pulse',
    category: 'Music Video',
    thumbnail: 'https://picsum.photos/seed/neon/1280/720',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Vibrant, fast-paced edits with intensive VFX and color grading.',
    aspectRatio: '16:9'
  },
  {
    id: '4',
    title: 'FitLife Pro',
    category: 'Social',
    thumbnail: 'https://picsum.photos/seed/fitness/1280/720',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'High-energy social media advertisement designed for maximum retention.',
    aspectRatio: '16:9'
  },
  {
    id: '5',
    title: 'Urban Echoes',
    category: 'Narrative',
    thumbnail: 'https://picsum.photos/seed/urban/1280/720',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'A documentary-style look at city life through a cinematic lens.',
    aspectRatio: '16:9'
  },
  {
    id: '6',
    title: 'Gourmet Art',
    category: 'Commercial',
    thumbnail: 'https://picsum.photos/seed/food/1280/720',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Macro shots and ASMR-style sound design for a luxury restaurant brand.',
    aspectRatio: '16:9'
  }
];

export const SHORTS_PROJECTS: Project[] = [
  {
    id: 's1',
    title: 'Street Pulse',
    category: 'Social',
    thumbnail: 'https://images.unsplash.com/photo-1514525253344-991f7187ca73?auto=format&fit=crop&q=80&w=400&h=711',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Fast-paced street fashion reel.',
    aspectRatio: '9:16'
  },
  {
    id: 's2',
    title: 'Cyber Glow',
    category: 'Music Video',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400&h=711',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Atmospheric synthwave visual.',
    aspectRatio: '9:16'
  },
  {
    id: 's3',
    title: 'Product Macro',
    category: 'Commercial',
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400&h=711',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'High-end watch macro showcase.',
    aspectRatio: '9:16'
  },
  {
    id: 's4',
    title: 'Fitness Flow',
    category: 'Social',
    thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400&h=711',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Dynamic gym training montage.',
    aspectRatio: '9:16'
  }
];

export const MARQUEE_ITEMS = [
  { label: 'Cinematic Editing', icon: 'fa-video' },
  { label: 'Color Grading', icon: 'fa-palette' },
  { label: 'Sound Design', icon: 'fa-volume-high' },
  { label: 'Motion Graphics', icon: 'fa-bolt' },
  { label: 'VFX Compositing', icon: 'fa-wand-magic-sparkles' },
  { label: 'Storytelling', icon: 'fa-book-open' },
];
