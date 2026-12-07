<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(false),
    title = '',
    size = 'md',
    children,
    footer,
  }: {
    open: boolean;
    title?: string;
    size?: 'sm' | 'md' | 'lg';
    children: Snippet;
    footer?: Snippet;
  } = $props();

  const widths = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' };

  function onkeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window {onkeydown} />

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4"
    role="presentation"
    onclick={(e) => { if (e.target === e.currentTarget) open = false; }}
  >
    <div
      class="flex max-h-[90vh] w-full {widths[size]} flex-col rounded-lg bg-white shadow-xl dark:bg-gray-800"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div class="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <button
          type="button"
          class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white"
          aria-label="Close"
          onclick={() => (open = false)}
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 18 17.94 6M18 18 6.06 6" /></svg>
        </button>
      </div>
      <div class="overflow-y-auto p-5">
        {@render children()}
      </div>
      {#if footer}
        <div class="flex border-t border-gray-200 px-5 py-4 dark:border-gray-700">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
