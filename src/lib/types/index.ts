import type { ComponentType, SvelteComponent } from 'svelte';

// Skill type for skill cards
export interface Skill {
  icon: ComponentType<SvelteComponent> | (() => string);
  title: string;
  description: string;
}

// Project type for project cards
export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  /** Live site or package page; leave out if there is none */
  demo?: string;
  /** Year the project started (shown where a track length would be) */
  year?: string;
  /** Main language, shown as the track's "genre" */
  genre?: string;
}

// Experience type for about page
export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

// Contact method type for contact page
export interface ContactMethod {
  href: string;
  icon: ComponentType<SvelteComponent>;
  title: string;
  description: string;
  /** CSS background for the icon tile */
  gradient: string;
  /** CSS color for the icon on that tile */
  iconColor?: string;
}

// FAQ type for contact page
export interface FAQ {
  question: string;
  answer: string;
}
