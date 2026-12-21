<script>
  import { page } from '$app/stores';
  import { fade, fly } from 'svelte/transition';

  // `enabled` turns false when the browser does the page change with
  // View Transitions instead (see +layout.svelte). The markup stays the same
  // either way so server and browser render identically.
  let { duration = 300, enabled = true, children } = $props();

  let d = $derived(enabled ? duration : 0);
</script>

{#key $page.url.pathname}
  <div
    in:fly={{ y: 20, duration: d, delay: d }}
    out:fade={{ duration: d }}
  >
    {@render children()}
  </div>
{/key}

<style>
  div {
    display: contents;
  }
</style>
