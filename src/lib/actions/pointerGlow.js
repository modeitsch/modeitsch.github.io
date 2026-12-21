/**
 * Svelte action: tracks the pointer over an element and exposes its position
 * as CSS variables, so styles can draw a spotlight or glow that follows it.
 *
 *   <section use:pointerGlow>   →   --mx, --my (px, relative to the element)
 *                                   data-glow="on" while the pointer is inside
 *
 * Only mouse/pen pointers are tracked; touch devices keep the default look.
 * Updates are batched to one per animation frame.
 */
export function pointerGlow(node) {
  let frame = 0;
  let lastEvent = null;

  function update() {
    frame = 0;
    if (!lastEvent) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${lastEvent.clientX - rect.left}px`);
    node.style.setProperty('--my', `${lastEvent.clientY - rect.top}px`);
  }

  function onMove(event) {
    if (event.pointerType === 'touch') return;
    lastEvent = event;
    node.dataset.glow = 'on';
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onLeave() {
    delete node.dataset.glow;
  }

  node.addEventListener('pointermove', onMove, { passive: true });
  node.addEventListener('pointerleave', onLeave);

  return {
    destroy() {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    }
  };
}
