import EnvelopeSimpleIcon from 'phosphor-svelte/lib/EnvelopeSimpleIcon';
import GithubLogoIcon from 'phosphor-svelte/lib/GithubLogoIcon';
import LinkedinLogoIcon from 'phosphor-svelte/lib/LinkedinLogoIcon';
import TwitterLogoIcon from 'phosphor-svelte/lib/TwitterLogoIcon';
import type { ContactMethod, FAQ } from '$lib/types';

export const contactMethods: ContactMethod[] = [
  {
    href: "mailto:moshedeitsch@outlook.com",
    icon: EnvelopeSimpleIcon,
    title: "Email",
    description: "moshedeitsch [at] outlook [dot] com",
    gradient: "var(--color-accent-fill)",
    iconColor: "var(--color-on-accent)"
  },
  {
    href: "https://linkedin.com/in/moshe-deitsch",
    icon: LinkedinLogoIcon,
    title: "LinkedIn",
    description: "Connect professionally",
    gradient: "var(--color-text-primary)",
    iconColor: "var(--color-background)"
  },
  {
    href: "https://github.com/modeitsch",
    icon: GithubLogoIcon,
    title: "GitHub",
    description: "Check out my code",
    gradient: "var(--color-surface-elevated)",
    iconColor: "var(--color-text-primary)"
  },
  {
    href: "https://twitter.com/modeitsch",
    icon: TwitterLogoIcon,
    title: "Twitter",
    description: "Follow my journey",
    gradient: "var(--color-accent-alt)",
    iconColor: "#0E0F0C"
  }
];

export const faqs: FAQ[] = [
  {
    question: "What kind of projects do you work on?",
    answer: "I specialize in modern web development, including frontend applications, full-stack solutions, and API development. I work with technologies like SvelteKit, React, Node.js, and more."
  },
  {
    question: "How do you prefer to communicate?",
    answer: "Email is usually the best way to reach me initially. For ongoing projects, I'm flexible with communication methods including video calls, Slack, or other platforms you prefer."
  },
  {
    question: "Are you available for freelance work?",
    answer: "Yes! I'm always interested in exciting projects. Feel free to reach out with details about your project, timeline, and requirements."
  }
];
