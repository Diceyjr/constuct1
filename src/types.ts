/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page = 'home' | 'about' | 'services' | 'projects' | 'testimonials' | 'blog' | 'contact';

export interface Project {
  id: number;
  title: string;
  category: 'Residential' | 'Commercial' | 'Renovation' | 'Ongoing';
  location: string;
  image: string;
  description: string;
  client: string;
  year: string;
  services: string[];
}

export interface BlogPost {
  id: number;
  title: string;
  category: 'Construction Tips' | 'Design Trends' | 'Company News';
  image: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  project: string;
}
