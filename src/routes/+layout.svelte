<script>
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import KeyboardHints from '$lib/components/KeyboardHints.svelte';
  import KonamiCode from '$lib/components/KonamiCode.svelte';
  import SEO from '$lib/components/SEO.svelte';
  import PageTransition from '$lib/components/PageTransition.svelte';
  import BackToTop from '$lib/components/BackToTop.svelte';
  import IconContext from 'phosphor-svelte/lib/IconContext';
  import { onMount } from 'svelte';
  import { onNavigate } from '$app/navigation';
  import { initAudio } from '$lib/stores/sound.js';

  let { children } = $props();

  // Browsers with the View Transitions API get the lime-curtain page wipe
  // (styles in app.css); others keep the Svelte fade in PageTransition.
  let supportsViewTransitions = $state(false);

  let showCurtain = $state(false);

  onNavigate((navigation) => {
    if (!supportsViewTransitions) return;
    if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    return new Promise((resolve) => {
      const transition = document.startViewTransition(async () => {
        showCurtain = true;
        resolve();
        await navigation.complete;
      });
      transition.finished.finally(() => (showCurtain = false));
    });
  });

  onMount(() => {
    supportsViewTransitions = 'startViewTransition' in document;

    // Initialize audio on first user interaction
    const handleInteraction = () => {
      initAudio();
      // Remove the other listener since only one interaction is needed
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
    document.addEventListener('click', handleInteraction);
    document.addEventListener('keydown', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  });
</script>

<!-- SEO -->
<SEO />

<!-- Every Phosphor icon on the site is duotone by default; the second
     layer is colored lime in app.css ("ICONS") -->
<IconContext values={{ weight: 'duotone' }}>
<div class="min-h-screen flex flex-col bg-background">
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <Header />
  <main id="main-content" class="flex-1">
    <PageTransition enabled={!supportsViewTransitions}>
      {@render children()}
    </PageTransition>
  </main>
  <Footer />
  <KeyboardHints />
  <KonamiCode />
  <BackToTop />
</div>
</IconContext>

{#if showCurtain}
  <div class="vt-curtain" aria-hidden="true"></div>
{/if}
