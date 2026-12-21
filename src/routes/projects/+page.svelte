<script>
  import ArrowSquareOutIcon from 'phosphor-svelte/lib/ArrowSquareOutIcon';
  import GithubLogoIcon from 'phosphor-svelte/lib/GithubLogoIcon';
  import PlayIcon from 'phosphor-svelte/lib/PlayIcon';
  import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
  import { setlist } from '$lib/data';
  import { pointerGlow } from '$lib/actions/pointerGlow.js';

  const tracks = setlist;
  const years = tracks.map((t) => Number(t.year)).filter(Boolean);
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);

  // Where the track title links: the live site if there is one, else GitHub
  const mainLink = (t) => t.demo || t.github;
  const pad = (n) => String(n).padStart(2, '0');
</script>

<svelte:head>
  <title>Projects - Moshe Deitsch</title>
  <meta name="description" content="Tonight's setlist: the projects Moshe Deitsch has built, from npm packages to local-first media tools." />
</svelte:head>

<!-- Hero -->
<section class="hero-section">
  <div class="container mx-auto px-4">
    <div class="max-w-5xl mx-auto">
      <p class="eyebrow">tonight's setlist</p>
      <h1 class="page-title setlist-title">The <span class="text-accent">Setlist</span></h1>
      <p class="hero-description">
        Moshe Deitsch, live from localhost. Every track is a real project: hover to cue it up, click to play.
      </p>
      <ul class="show-meta" aria-label="Setlist summary">
        <li><b>{tracks.length}</b> tracks</li>
        <li><b>{firstYear}&ndash;{lastYear}</b> on tour</li>
        <li><b>0</b> skips</li>
      </ul>
    </div>
  </div>
</section>

<!-- Setlist -->
<section class="section setlist-section">
  <div class="container mx-auto px-4">
    <ol class="setlist max-w-5xl mx-auto">
      {#each tracks as track, i}
        <li class="track reveal glow-card" class:headliner={i === 0} use:pointerGlow>
          <span class="track-no" aria-hidden="true">
            <span class="no">{pad(i + 1)}</span>
            <span class="play"><PlayIcon size={22} weight="fill" /></span>
          </span>

          <div class="track-main">
            <h2 class="track-title">
              <a href={mainLink(track)} target="_blank" rel="noopener noreferrer">
                {track.title}
                <ArrowUpRightIcon size={20} class="track-arrow" aria-hidden="true" />
              </a>
              {#if i === 0}<span class="badge">opener</span>{/if}
            </h2>
            <p class="track-desc">{track.description}</p>
            <ul class="track-tech" aria-label="Built with">
              {#each track.tech as tech}
                <li class="tech-tag">{tech}</li>
              {/each}
            </ul>
          </div>

          <div class="track-side">
            <span class="track-year" title="Year started">{track.year}</span>
            <span class="track-genre">{track.genre}</span>
            <span class="track-links">
              <a href={track.github} target="_blank" rel="noopener noreferrer" aria-label="{track.title} source on GitHub">
                <GithubLogoIcon size={18} />
              </a>
              {#if track.demo}
                <a href={track.demo} target="_blank" rel="noopener noreferrer" aria-label="{track.title} live">
                  <ArrowSquareOutIcon size={18} />
                </a>
              {/if}
            </span>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<!-- Call to Action -->
<section class="section section-alt">
  <div class="container mx-auto px-4">
    <div class="cta-card">
      <p class="cta-eyebrow">encore?</p>
      <h2 class="cta-title">Want your project on the next setlist?</h2>
      <p class="cta-description">
        Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life.
      </p>
      <a href="/contact" class="cta-button">
        <span>Get In Touch</span>
        <ArrowUpRightIcon size={16} />
      </a>
    </div>
  </div>
</section>

<style>
  .hero-section {
    padding-bottom: 2rem;
  }

  .setlist-title {
    margin-top: 0.75rem;
  }

  .show-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 2rem;
    list-style: none;
    padding: 0;
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-text-muted);
  }

  .show-meta b {
    color: var(--color-accent);
    font-weight: 700;
  }

  .setlist-section {
    padding-top: 2rem;
  }

  /* ---------- the list ---------- */
  .setlist {
    list-style: none;
    padding: 0;
    margin: 0;
    border-top: 2px solid var(--color-text-primary);
  }

  .track {
    display: grid;
    grid-template-columns: 2.75rem 1fr;
    gap: 0.75rem 1rem;
    padding: 1.5rem 0.25rem;
    border-bottom: 1px solid var(--color-border-hover);
    border-radius: 0;
    transition: background-color 200ms ease;
  }

  @media (min-width: 768px) {
    .track {
      grid-template-columns: 6rem 1fr 11rem;
      gap: 1rem 1.5rem;
      padding: 2rem 1.25rem;
    }
  }

  .track:hover {
    background: var(--color-surface);
  }

  /* glow-card's lime edge reads oddly on a full-width row; keep only the light */
  .track:global(.glow-card)::after {
    display: none;
  }

  /* track number, swaps to a play button on hover */
  .track-no {
    position: relative;
    font-family: var(--font-heading);
    font-weight: 900;
    font-size: clamp(1.5rem, 5vw, 3.25rem);
    line-height: 1;
    color: var(--color-text-muted);
    opacity: 0.55;
    transition: color 200ms ease, opacity 200ms ease;
  }

  .track-no .play {
    position: absolute;
    left: 0;
    top: 0.2em;
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 999px;
    background: var(--color-accent-fill);
    color: var(--color-on-accent);
    opacity: 0;
    transform: scale(0.6) rotate(-30deg);
    transition: opacity 200ms ease, transform 300ms cubic-bezier(0.2, 1.5, 0.4, 1);
  }

  .track:hover .track-no {
    opacity: 1;
  }

  .track:hover .track-no .no {
    opacity: 0;
  }

  .track:hover .track-no .play {
    opacity: 1;
    transform: none;
  }

  .track-no .no {
    transition: opacity 150ms ease;
  }

  /* title + text */
  .track-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin: 0 0 0.5rem;
    font-size: clamp(1.25rem, 3vw, 1.875rem);
    font-weight: 800;
    text-transform: uppercase;
  }

  .track-title a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--color-text-primary);
  }

  .track-title a:hover {
    color: var(--color-accent);
  }

  .track-title :global(.track-arrow) {
    opacity: 0;
    transform: translate(-6px, 6px);
    transition: opacity 200ms ease, transform 200ms ease;
  }

  .track:hover .track-title :global(.track-arrow) {
    opacity: 1;
    transform: none;
  }

  .badge {
    font-family: var(--font-mono);
    font-size: 0.6875rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    background: var(--color-accent-alt);
    color: #0E0F0C;
    transform: rotate(-4deg);
  }

  .track-desc {
    color: var(--color-text-secondary);
    max-width: 42rem;
    margin: 0 0 1rem;
  }

  .track-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .track-tech .tech-tag {
    padding: 0.3rem 0.7rem;
    font-size: 0.75rem;
  }

  /* right column: year / genre / links */
  .track-side {
    grid-column: 2;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  @media (min-width: 768px) {
    .track-side {
      grid-column: 3;
      flex-direction: column;
      align-items: flex-end;
      text-align: right;
    }
  }

  .track-year {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: 1.5rem;
    color: var(--color-text-primary);
    font-variant-numeric: tabular-nums;
  }

  .track-genre {
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .track-genre::before {
    content: '\266A  ';
    color: var(--color-accent);
  }

  .track-links {
    display: inline-flex;
    gap: 0.25rem;
  }

  .track-links a {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 999px;
    border: 1px solid var(--color-border);
    color: var(--color-text-secondary);
    transition: all 150ms ease;
  }

  .track-links a:hover {
    border-color: var(--color-accent-fill);
    background: var(--color-accent-fill);
    color: var(--color-on-accent);
  }

  /* the opener gets a bigger slot */
  .headliner .track-title {
    font-size: clamp(1.4rem, 4vw, 2.5rem);
  }

  /* keep names like react-webcam-kit on one line on wider screens */
  @media (min-width: 768px) {
    .track-title a {
      white-space: nowrap;
    }
  }

  .headliner .track-no {
    color: var(--color-accent);
    opacity: 1;
  }

  .cta-eyebrow {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-on-accent);
    opacity: 0.7;
    margin-bottom: 0.5rem;
  }

  .cta-card {
    max-width: 48rem;
    margin: 0 auto;
    background: var(--color-accent-fill);
    border: 2px solid var(--color-text-primary);
    box-shadow: 10px 10px 0 var(--color-text-primary);
    border-radius: 1.5rem;
    padding: 3rem 2rem;
    text-align: center;
  }

  .cta-title {
    font-family: var(--font-heading);
    font-size: clamp(1.5rem, 4vw, 2rem);
    font-weight: 800;
    text-transform: uppercase;
    color: var(--color-on-accent);
    margin-bottom: 1rem;
  }

  .cta-description {
    font-size: 1.125rem;
    color: var(--color-on-accent);
    opacity: 0.85;
    margin-bottom: 2rem;
    max-width: 36rem;
    margin-left: auto;
    margin-right: auto;
  }

  .cta-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.875rem 1.5rem;
    background: var(--color-on-accent);
    color: var(--color-accent-fill);
    font-weight: 700;
    border-radius: 999px;
    transition: all 150ms ease;
  }

  .cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }
</style>
