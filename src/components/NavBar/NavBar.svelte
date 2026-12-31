<script lang="ts">
  import { slide } from "svelte/transition";

  import NavItems from "./NavItems.svelte";
  import NavButton from "./NavButton.svelte";

  let isFocused: boolean = false;

  const onClick = (): boolean => (isFocused = !isFocused);
</script>

<nav
  class="sticky top-0 z-40 border-b border-ink/20 bg-sand/95 backdrop-blur-sm"
>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <div class="-mr-2 flex md:hidden">
        <NavButton {onClick} expanded={isFocused} />
      </div>
      <div class="flex items-center">
        <div class="hidden md:block">
          <NavItems isflex={true} />
        </div>
      </div>
      <a
        href="https://drive.google.com/file/d/1iEhVHXh_XHFyelz6HjHDEactjuHS2P4Z/view?usp=drive_link"
        class="type-micro inline-flex min-h-[44px] items-center rounded-xl border border-ink/60 bg-dress px-5 font-bold text-card-soft transition-colors hover:bg-dress-deep"
        >{"Resume"}</a
      >
    </div>
  </div>
  <div>
    <div class="md:hidden" id="mobile-menu">
      {#if isFocused}
        <div
          transition:slide
          class="space-y-1 border-t border-ink/20 bg-sand px-2 pt-2 pb-3 sm:px-3"
        >
          <NavItems />
        </div>
      {/if}
    </div>
  </div>
</nav>
