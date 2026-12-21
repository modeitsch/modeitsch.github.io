<script>
  import { page } from '$app/stores';
  import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
  import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';

  const isNotFound = $derived($page.status === 404);
</script>

<svelte:head>
  <title>{$page.status} - {isNotFound ? 'Page Not Found' : 'Error'} | Moshe Deitsch</title>
  <meta name="description" content="The page you're looking for doesn't exist or has been moved." />
</svelte:head>

<div class="error-page">
  <div class="error-inner">
    <p class="eyebrow">{isNotFound ? 'feedback loop' : 'blown fuse'}</p>

    <h1 class="error-code" aria-label="Error {$page.status}">
      {$page.status}<span class="cursor" aria-hidden="true"></span>
    </h1>

    <h2 class="error-title">
      {isNotFound ? 'This track isn\u2019t on the setlist' : 'Something went wrong'}
    </h2>
    <p class="error-text">
      {#if isNotFound}
        The page you're looking for doesn't exist or has been moved. Let's get you back on stage.
      {:else}
        {$page.error?.message || 'An unexpected error occurred. Please try again.'}
      {/if}
    </p>

    <div class="error-actions">
      <a href="/" class="btn-primary">
        <HouseIcon size={20} />
        <span>Go Home</span>
      </a>
      <button onclick={() => history.back()} class="btn-secondary">
        <ArrowLeftIcon size={20} />
        <span>Go Back</span>
      </button>
      {#if !isNotFound}
        <button onclick={() => location.reload()} class="btn-secondary">
          <ArrowClockwiseIcon size={20} />
          <span>Try Again</span>
        </button>
      {/if}
    </div>

    <pre class="error-code-block"><code><span class="kw">if</span> (lost) {'{'}
  <span class="kw">return</span> <span class="str">"/"</span>;
{'}'}</code></pre>

    <div class="error-links">
      <p class="eyebrow">or try</p>
      <div class="tech-tags">
        {#each ['About', 'Projects', 'Blog', 'Contact'] as link}
          <a href="/{link.toLowerCase()}" class="tech-tag">{link}</a>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  .error-page {
    min-height: 80vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4rem 1rem;
    text-align: center;
  }

  .error-inner {
    max-width: 40rem;
  }

  .error-code {
    font-family: var(--font-heading);
    font-size: clamp(6rem, 22vw, 12rem);
    font-weight: 900;
    line-height: 0.9;
    letter-spacing: -0.05em;
    color: var(--color-accent);
    margin: 0.5rem 0 1.5rem;
  }

  .cursor {
    display: inline-block;
    width: 0.1em;
    height: 0.75em;
    margin-left: 0.05em;
    background: var(--color-accent-alt);
    animation: blink 1.1s step-end infinite;
  }

  .error-title {
    font-size: clamp(1.25rem, 3vw, 1.75rem);
    font-weight: 700;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
  }

  .error-text {
    color: var(--color-text-secondary);
    font-size: 1.125rem;
    margin-bottom: 2.5rem;
  }

  .error-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
  }

  .error-code-block {
    display: inline-block;
    text-align: left;
    margin-top: 3rem;
  }

  .kw { color: var(--color-accent-alt); }
  .str { color: var(--color-accent); }

  .error-links {
    margin-top: 3rem;
  }

  .error-links .eyebrow {
    margin-bottom: 1rem;
  }
</style>
