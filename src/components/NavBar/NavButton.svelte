<script lang="ts">
  export let onClick: () => void;
  export let expanded: boolean = false;
</script>

<button
  type="button"
  class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink/40 p-2 text-ink transition-colors hover:bg-sand-deep"
  aria-controls="mobile-menu"
  aria-expanded={expanded ? "true" : "false"}
  on:click={onClick}
>
  <span class="sr-only">{expanded ? "Close main menu" : "Open main menu"}</span>
  <svg
    class={`h-6 w-6 ${expanded ? "hidden" : "block"}`}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke-width="1.5"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
    />
  </svg>
  <svg
    class={`h-6 w-6 ${expanded ? "block" : "hidden"}`}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke-width="1.5"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
</button>
