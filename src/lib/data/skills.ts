import CodeIcon from 'phosphor-svelte/lib/CodeIcon';
import PaletteIcon from 'phosphor-svelte/lib/PaletteIcon';
import LightningIcon from 'phosphor-svelte/lib/LightningIcon';
import LayoutIcon from 'phosphor-svelte/lib/LayoutIcon';
import HardDrivesIcon from 'phosphor-svelte/lib/HardDrivesIcon';
import RocketLaunchIcon from 'phosphor-svelte/lib/RocketLaunchIcon';
import type { Skill } from '$lib/types';

// Skills for home page
export const homeSkills: Skill[] = [
  {
    icon: CodeIcon,
    title: "Full Stack Development",
    description: "Building modern web applications with cutting-edge technologies and best practices."
  },
  {
    icon: PaletteIcon,
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive user interfaces that provide exceptional user experiences."
  },
  {
    icon: LightningIcon,
    title: "Performance Optimization",
    description: "Optimizing applications for speed, scalability, and exceptional performance."
  }
];

// Skills for about page
export const aboutSkills: Skill[] = [
  {
    icon: LayoutIcon,
    title: "Frontend Development",
    description: "Creating beautiful, responsive user interfaces with modern frameworks and libraries."
  },
  {
    icon: HardDrivesIcon,
    title: "Backend Development",
    description: "Building robust APIs and server-side applications with scalable architecture."
  },
  {
    icon: RocketLaunchIcon,
    title: "DevOps & Deployment",
    description: "Implementing CI/CD pipelines and managing cloud infrastructure for optimal performance."
  }
];
