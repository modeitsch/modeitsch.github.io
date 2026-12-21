<script>
  import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
  import GithubLogoIcon from 'phosphor-svelte/lib/GithubLogoIcon';
  import ArrowSquareOutIcon from 'phosphor-svelte/lib/ArrowSquareOutIcon';
  import GuitarIcon from 'phosphor-svelte/lib/GuitarIcon';
  import SkillCard from '$lib/components/SkillCard.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import GitHubStats from '$lib/components/GitHubStats.svelte';
  import GitHubActivity from '$lib/components/GitHubActivity.svelte';
  import LazyImage from '$lib/components/LazyImage.svelte';
  import { homeSkills, featuredProjects, techStackPreview } from '$lib/data';
  import { pointerGlow } from '$lib/actions/pointerGlow.js';

  // Each letter of the name is its own span so it can drop in and be "plucked"
  const firstName = 'Moshe'.split('');
  const lastName = 'Deitsch'.split('');

  const skills = homeSkills;
  const projects = featuredProjects;
</script>

<svelte:head>
  <title>Moshe Deitsch - Developer & Guitarist</title>
  <meta name="description" content="Moshe Deitsch - Coding for breakfast, coding for lunch... playing guitar for brunch. Full-stack developer passionate about modern web technologies." />
</svelte:head>

<!-- Hero Section -->
<section class="hero-section" role="banner" aria-label="Hero section with introduction" use:pointerGlow>
  <div class="container mx-auto px-4">
    <div class="max-w-6xl mx-auto">
      <div class="hero-content">
        <!-- Content -->
        <div class="hero-text">
          <p class="eyebrow hero-eyebrow">localhost &middot; full-stack developer</p>

          <h1 class="hero-title" aria-label="Hi, I'm Moshe Deitsch">
            <span class="hero-hi" aria-hidden="true">Hi, I'm</span>
            <span class="hero-name" aria-hidden="true">
              {#each firstName as char, i}
                <span class="letter" style="--i: {i}"><span class="letter-in">{char}</span></span>
              {/each}
            </span>
            <span class="hero-name hero-name-accent" aria-hidden="true">
              {#each lastName as char, i}
                <span class="letter" style="--i: {i + firstName.length}"><span class="letter-in">{char}</span></span>
              {/each}<span class="cursor"></span>
            </span>
          </h1>

          <p class="hero-tagline">
            Coding for breakfast, coding for lunch&hellip;
            <span class="hero-brunch">
              <GuitarIcon size={20} aria-hidden="true" />
              <span>playing guitar for brunch</span>
            </span>
          </p>

          <p class="hero-description">
            Full-stack developer passionate about creating beautiful, modern web experiences with cutting-edge technologies.
          </p>

          <div class="hero-buttons">
            <a href="/projects" class="btn-primary">
              <span>View My Work</span>
              <ArrowRightIcon size={20} />
            </a>
            <a href="/contact" class="btn-secondary">
              <span>Get In Touch</span>
              <ArrowRightIcon size={20} />
            </a>
          </div>

          <GitHubStats />
        </div>

        <!-- Profile Image -->
        <div class="hero-image">
          <div class="profile-sticker">
            <div class="profile-container">
              <LazyImage
                src="https://avatars.githubusercontent.com/u/41856538?v=4"
                alt="Moshe Deitsch"
                className="w-full h-full"
              />
            </div>
            <span class="now-playing" aria-hidden="true">
              <span class="eq"><i></i><i></i><i></i></span>
              now playing: <b>git push</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Tech ticker -->
<div class="ticker-wrap">
<div class="ticker" aria-label="Technologies I work with">
  <div class="ticker-track">
    {#each [0, 1] as copy}
      <ul class="ticker-list" aria-hidden={copy === 1}>
        {#each techStackPreview as tech}
          <li>{tech}</li>
        {/each}
      </ul>
    {/each}
  </div>
</div>
</div>

<!-- Skills Section -->
<section class="section" aria-labelledby="skills-heading">
  <div class="container mx-auto px-4">
    <div class="max-w-6xl mx-auto">
      <div class="section-header reveal">
        <p class="eyebrow">what I do</p>
        <h2 id="skills-heading" class="section-title">
          What I <span class="text-accent">Specialize</span> In
        </h2>
        <p class="section-subtitle">
          Combining technical expertise with creative problem-solving to build exceptional digital experiences
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each skills as skill}
          <SkillCard {skill} />
        {/each}
      </div>
    </div>
  </div>
</section>

<!-- Giant faded words that slide sideways as you scroll -->
<div class="scroll-words" aria-hidden="true">
  <p class="scroll-row scroll-row-left">Write code <span>&#10022;</span> Play loud <span>&#10022;</span> Write code <span>&#10022;</span> Play loud</p>
  <p class="scroll-row scroll-row-right">Ship it <span>&#10022;</span> Tune it <span>&#10022;</span> Ship it <span>&#10022;</span> Tune it</p>
</div>

<!-- Projects Section -->
<section id="projects" class="section section-alt">
  <div class="container mx-auto px-4">
    <div class="max-w-6xl mx-auto">
      <div class="section-header reveal">
        <p class="eyebrow">selected work</p>
        <h2 class="section-title">
          Featured <span class="text-accent">Projects</span>
        </h2>
        <p class="section-subtitle">
          A collection of projects that showcase my passion for creating innovative web solutions
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each projects as project}
          <ProjectCard {project} />
        {/each}
      </div>

      <div class="text-center mt-12">
        <a href="/projects" class="btn-primary">
          <span>View All Projects</span>
          <ArrowRightIcon size={20} />
        </a>
      </div>
    </div>
  </div>
</section>

<!-- GitHub Activity Section -->
<section class="section">
  <div class="container mx-auto px-4">
    <div class="max-w-4xl mx-auto">
      <div class="section-header reveal">
        <p class="eyebrow">git log</p>
        <h2 class="section-title">
          Latest <span class="text-accent">Activity</span>
        </h2>
        <p class="section-subtitle">
          See what I've been working on lately
        </p>
      </div>

      <div class="card p-6 rounded-2xl">
        <GitHubActivity />
      </div>
    </div>
  </div>
</section>

<!-- Contact Section -->
<section class="section section-alt">
  <div class="container mx-auto px-4">
    <div class="max-w-4xl mx-auto text-center">
      <p class="eyebrow">encore</p>
      <h2 class="section-title mb-4">
        Let's build something <span class="text-accent">loud</span>
      </h2>
      <p class="section-subtitle mb-8">
        Have a project in mind? Let's discuss how we can bring your ideas to life with modern web technologies.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/contact" class="btn-primary">
          <span>Get In Touch</span>
          <ArrowRightIcon size={20} />
        </a>
        <a href="https://github.com/modeitsch" target="_blank" rel="noopener noreferrer" class="btn-secondary">
          <GithubLogoIcon size={20} />
          <span>View GitHub</span>
          <ArrowSquareOutIcon size={16} />
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .hero-section {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    min-height: 100vh;
    display: flex;
    align-items: center;
  }

  /* Stage spotlight: follows the cursor (pointerGlow), parks top-right otherwise */
  .hero-section::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background:
      radial-gradient(
        circle 520px at var(--mx, 78%) var(--my, 30%),
        color-mix(in srgb, var(--color-accent-fill) 16%, transparent),
        color-mix(in srgb, var(--color-accent-fill) 5%, transparent) 45%,
        transparent 70%
      );
    transition: background-position 200ms ease;
  }

  /* Letters drop in one by one... */
  .letter {
    display: inline-block;
    transform-origin: 50% 100%;
  }

  .letter-in {
    display: inline-block;
    animation: drop-in 700ms cubic-bezier(0.2, 1.4, 0.4, 1) both;
    animation-delay: calc(150ms + var(--i) * 55ms);
  }

  @keyframes drop-in {
    from {
      opacity: 0;
      transform: translateY(-0.7em) rotate(-12deg);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  /* ...and vibrate like a plucked string when hovered */
  .letter:hover {
    animation: pluck 600ms ease-out;
    color: var(--color-accent-alt);
  }

  @keyframes pluck {
    0% { transform: none; }
    15% { transform: translateY(-0.12em) skewX(-8deg); }
    30% { transform: translateY(0.06em) skewX(6deg); }
    45% { transform: translateY(-0.04em) skewX(-4deg); }
    60% { transform: translateY(0.02em) skewX(2deg); }
    100% { transform: none; }
  }

  /* Huge outline words, moved by scroll position (pure CSS) */
  .scroll-words {
    overflow: hidden;
    padding: 3rem 0 1rem;
    pointer-events: none;
  }

  .scroll-row {
    margin: 0;
    white-space: nowrap;
    font-family: var(--font-heading);
    font-weight: 900;
    font-size: clamp(3.5rem, 11vw, 9rem);
    line-height: 1;
    text-transform: uppercase;
    letter-spacing: -0.03em;
    /* solid low-contrast fill (outlined text shows stray strokes inside
       letters with variable fonts) */
    color: color-mix(in srgb, var(--color-text-primary) 9%, transparent);
  }

  .scroll-row span {
    color: var(--color-accent-fill);
    font-size: 0.5em;
    vertical-align: 0.35em;
  }

  .scroll-row-right {
    color: color-mix(in srgb, var(--color-accent-fill) 22%, transparent);
    transform: translateX(-30%);
  }

  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .scroll-row {
        animation: slide-left linear both;
        animation-timeline: view();
      }

      .scroll-row-right {
        animation-name: slide-right;
      }
    }
  }

  @keyframes slide-left {
    from { transform: translateX(5%); }
    to { transform: translateX(-45%); }
  }

  @keyframes slide-right {
    from { transform: translateX(-50%); }
    to { transform: translateX(0%); }
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
  }

  @media (min-width: 1024px) {
    .hero-content {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  .hero-text {
    flex: 1;
    text-align: center;
  }

  @media (min-width: 1024px) {
    .hero-text {
      text-align: left;
    }
  }

  .hero-eyebrow {
    margin-bottom: 1.25rem;
  }

  .hero-title {
    font-family: var(--font-heading);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: var(--color-text-primary);
    margin-bottom: 1.75rem;
  }

  .hero-hi {
    display: block;
    font-size: clamp(1.25rem, 3vw, 1.75rem);
    font-weight: 500;
    letter-spacing: 0;
    margin-bottom: 0.5rem;
    color: var(--color-text-secondary);
  }

  .hero-name {
    display: block;
    font-size: clamp(3rem, 10vw, 6.25rem);
  }

  .hero-name-accent {
    color: var(--color-accent);
  }

  /* Blinking block cursor after the name */
  .cursor {
    display: inline-block;
    width: 0.12em;
    height: 0.8em;
    margin-left: 0.08em;
    vertical-align: -0.02em;
    background: var(--color-accent-alt);
    animation: blink 1.1s step-end infinite;
  }

  .hero-brunch {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-text-primary);
    font-weight: 600;
  }

  .hero-brunch :global(svg) {
    color: var(--color-accent-alt);
  }

  .hero-tagline {
    font-size: 1.25rem;
    color: var(--color-text-secondary);
    margin-bottom: 1rem;
    line-height: 1.6;
  }

  .hero-description {
    font-size: 1.125rem;
    color: var(--color-text-muted);
    margin-bottom: 2rem;
    max-width: 36rem;
  }

  @media (min-width: 1024px) {
    .hero-description {
      margin-left: 0;
      margin-right: auto;
    }
  }

  .hero-buttons {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  @media (min-width: 640px) {
    .hero-buttons {
      flex-direction: row;
      justify-content: center;
    }
  }

  @media (min-width: 1024px) {
    .hero-buttons {
      justify-content: flex-start;
    }
  }

  .hero-image {
    flex-shrink: 0;
  }

  /* Photo as a tilted sticker with a hard lime shadow */
  .profile-sticker {
    position: relative;
    transform: rotate(3deg);
    transition: transform 300ms ease;
  }

  .profile-sticker:hover {
    transform: rotate(0deg);
  }

  .profile-container {
    width: 260px;
    height: 300px;
    border-radius: 1.5rem;
    overflow: hidden;
    border: 2px solid var(--color-text-primary);
    box-shadow: 12px 12px 0 var(--color-accent-fill);
    background: var(--color-surface);
  }

  @media (min-width: 768px) {
    .profile-container {
      width: 340px;
      height: 400px;
    }
  }

  .now-playing {
    position: absolute;
    left: -1.25rem;
    bottom: 1.5rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.9rem;
    border-radius: 999px;
    background: var(--color-text-primary);
    color: var(--color-background);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    transform: rotate(-6deg);
    white-space: nowrap;
  }

  .now-playing b {
    color: var(--color-background);
  }

  /* Tiny equalizer bars */
  .eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 12px;
  }

  .eq i {
    width: 3px;
    background: var(--color-accent-fill);
    animation: eq 0.9s ease-in-out infinite;
  }

  .eq i:nth-child(2) { animation-delay: -0.3s; }
  .eq i:nth-child(3) { animation-delay: -0.6s; }

  @keyframes eq {
    0%, 100% { height: 30%; }
    50% { height: 100%; }
  }

  /* Scrolling tech band under the hero */
  .ticker-wrap {
    overflow: hidden;
    padding: 1.5rem 0;
  }

  .ticker {
    overflow: hidden;
    background: var(--color-accent-fill);
    color: var(--color-on-accent);
    border-block: 2px solid var(--color-text-primary);
    transform: rotate(-1.5deg) scale(1.02);
  }

  .ticker-track {
    display: flex;
    width: max-content;
    animation: ticker 32s linear infinite;
  }

  .ticker:hover .ticker-track {
    animation-play-state: paused;
  }

  .ticker-list {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0.9rem 0;
  }

  .ticker-list li {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: 1.125rem;
    text-transform: uppercase;
    white-space: nowrap;
    padding: 0 1.5rem;
  }

  .ticker-list li::after {
    content: '\2726';
    margin-left: 3rem;
    font-size: 0.875rem;
    vertical-align: 0.15em;
  }

  @keyframes ticker {
    to { transform: translateX(-50%); }
  }

  .section-header {
    margin-bottom: 4rem;
  }

  .section-header .eyebrow,
  .text-center > .eyebrow {
    margin-bottom: 0.75rem;
  }

</style>
