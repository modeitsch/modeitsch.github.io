import type { Project } from '$lib/types';

// The setlist on /projects, in running order. Descriptions come from each
// repo's README. Add a project here and it shows up on the page.
export const setlist: Project[] = [
  {
    title: "react-webcam-kit",
    description: "A typed React toolkit for webcam preview, screenshot capture, video recording, device switching and front/back camera flows, with safe getUserMedia cleanup. Published on npm.",
    tech: ["React", "TypeScript", "WebRTC", "MediaRecorder"],
    github: "https://github.com/modeitsch/react-webcam-kit",
    demo: "https://modeitsch.com/react-webcam-kit/",
    year: "2026",
    genre: "TypeScript"
  },
  {
    title: "Face Blur YuNet",
    description: "A local-first media dashboard: blur faces in video with OpenCV YuNet, transcribe Hebrew or English video and audio, translate transcripts and export subtitles, without the files leaving your computer.",
    tech: ["Python", "OpenCV", "Speech-to-text"],
    github: "https://github.com/modeitsch/face-blur-yunet",
    year: "2026",
    genre: "Python"
  },
  {
    title: "NefeshCare.org",
    description: "Website for NefeshCare, a community support initiative helping people access restorative services, trusted facilitators and subsidized care.",
    tech: ["Astro", "GitHub Pages"],
    github: "https://github.com/modeitsch/nefeshcare.org",
    year: "2026",
    genre: "Astro"
  },
  {
    title: "This Portfolio",
    description: "The site you're on: SvelteKit 5 and Tailwind 4 with the Backstage theme, scroll-driven effects, a live GitHub activity feed and a markdown blog.",
    tech: ["SvelteKit", "Svelte 5", "Tailwind CSS"],
    github: "https://github.com/modeitsch/modeitsch.github.io",
    demo: "https://modeitsch.com",
    year: "2025",
    genre: "Svelte"
  },
  {
    title: "Beatmaker",
    description: "A simple beat maker built with nothing but vanilla JavaScript.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/modeitsch/beatmaker-vanilla-js",
    year: "2019",
    genre: "JavaScript"
  },
  {
    title: "React Mikud",
    description: "Look up the Israeli postal code (mikud) for any address. React front end with a Node.js back end.",
    tech: ["React", "Node.js"],
    github: "https://github.com/modeitsch/react-mikud",
    year: "2020",
    genre: "JavaScript"
  },
  {
    title: "Sudoku Solver",
    description: "Solves any valid 9×9 Sudoku with a backtracking algorithm. Written in C as a school assignment.",
    tech: ["C", "Backtracking"],
    github: "https://github.com/modeitsch/sudoku-withC",
    year: "2021",
    genre: "C"
  },
  {
    title: "React Hebrew Docs",
    description: "Contributing to the Hebrew translation of the React documentation, making React more accessible to Hebrew-speaking developers.",
    tech: ["React", "i18n", "Documentation"],
    github: "https://github.com/modeitsch/he.reactjs.org",
    year: "2019",
    genre: "JavaScript"
  }
];

// Home page shows the first three tracks
export const featuredProjects: Project[] = setlist.slice(0, 3);

// Kept for older imports
export const allProjects: Project[] = setlist;
