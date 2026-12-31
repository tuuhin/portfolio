<script lang="ts">
  import { KnownLanguage } from "../../data/languages";

  export let title: string;
  export let description: string;
  export let tags: string[];
  export let languages: readonly KnownLanguage[];
  export let image: string | undefined = undefined;
  export let projectURL: string;
  export let websiteURL: string | undefined = undefined;
  export let index: number = 0;

  let langNames = languages.map((e) => KnownLanguage[e]);

  const chipTints = ["bg-sky/30", "bg-dress/10", "bg-moss/20", "bg-card-soft"];
</script>

<article
  class="group flex flex-col rounded-2xl border border-ink/25 bg-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-paper"
>
  {#if typeof image == "string"}
    <img
      class="mb-4 rounded-lg border border-ink/30"
      src={image}
      alt={`${title} preview`}
    />
  {/if}

  <div class="flex items-start justify-between gap-3">
    <h3
      class="type-display text-2xl font-semibold text-ink transition-colors group-hover:text-dress"
    >
      {title}
    </h3>
    <div class={websiteURL != undefined ? "flex space-x-1" : ""}>
      <a
        href={projectURL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} source code`}
        class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-ink transition-colors hover:text-dress"
      >
        <svg
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M11.9989871,1 C5.92550416,1 1,5.92482888 1,12.0003376 C1,16.8603395 4.15153934,20.9829338 8.52263728,22.4374904 C9.0729918,22.5387827 9.27355045,22.199116 9.27355045,21.9073943 C9.27355045,21.6467356 9.2640965,20.954572 9.25869425,20.0368642 C6.19899322,20.7013414 5.55342398,18.5620492 5.55342398,18.5620492 C5.0530403,17.2911692 4.33183953,16.9528531 4.33183953,16.9528531 C3.33309801,16.2708186 4.40747107,16.2843243 4.40747107,16.2843243 C5.51155652,16.3619816 6.09229872,17.4181221 6.09229872,17.4181221 C7.07348292,19.0988981 8.66714755,18.6133706 9.2938089,18.3317781 C9.39375058,17.6213819 9.67804414,17.1365297 9.99205009,16.86169 C7.54955646,16.5841493 4.98146045,15.6401056 4.98146045,11.4249977 C4.98146045,10.224347 5.41026428,9.24181221 6.11390773,8.47334172 C6.00046042,8.19512569 5.62297799,7.07618404 6.22195279,5.56220265 C6.22195279,5.56220265 7.14506277,5.26642929 9.24653918,6.68992296 C10.12373,6.44547101 11.0650726,6.32392032 12.0003376,6.31919335 C12.9349274,6.32392032 13.8758947,6.44547101 14.7541361,6.68992296 C16.8542619,5.26642929 17.7760214,5.56220265 17.7760214,5.56220265 C18.3763467,7.07618404 17.9988643,8.19512569 17.8860923,8.47334172 C18.5910863,9.24181221 19.0165137,10.224347 19.0165137,11.4249977 C19.0165137,15.6509101 16.4443663,16.5807729 13.9944443,16.8529114 C14.3888087,17.192578 14.7406305,17.863808 14.7406305,18.890236 C14.7406305,20.3603241 14.7271248,21.5467939 14.7271248,21.9073943 C14.7271248,22.2018171 14.9256576,22.5441849 15.4834403,22.4368151 C19.8511618,20.9788821 23,16.8589889 23,12.0003376 C23,5.92482888 18.0744958,1 11.9989871,1"
          />
        </svg>
      </a>
      {#if websiteURL != undefined}
        <a
          href={websiteURL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} live website`}
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-ink transition-colors hover:text-dress"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24px"
            height="24px"
            ><path
              fill="currentColor"
              d="M 5 3 C 3.9069372 3 3 3.9069372 3 5 L 3 19 C 3 20.093063 3.9069372 21 5 21 L 19 21 C 20.093063 21 21 20.093063 21 19 L 21 12 L 19 12 L 19 19 L 5 19 L 5 5 L 12 5 L 12 3 L 5 3 z M 14 3 L 14 5 L 17.585938 5 L 8.2929688 14.292969 L 9.7070312 15.707031 L 19 6.4140625 L 19 10 L 21 10 L 21 3 L 14 3 z"
            /></svg
          >
        </a>
      {/if}
    </div>
  </div>

  <p class="type-micro mt-1 flex items-center gap-2 font-bold text-ink">
    <span
      class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/40 bg-dress/15 text-[0.625rem]"
    >
      {String(index).padStart(2, "0")}
    </span>
    <span>
      {#each langNames as name, i}{i > 0 ? " / " : ""}{name}{/each}
    </span>
  </p>

  <p class="mt-3 flex-grow font-medium leading-relaxed text-ink-soft">
    {description}
  </p>

  <ul class="list-none pt-4 flex flex-wrap gap-2 mt-auto">
    {#each tags as tag, i}
      <li
        class={`type-micro rounded-md border border-ink/40 px-2.5 py-1.5 font-bold text-ink transition-colors hover:bg-ink hover:text-card-soft ${chipTints[i % chipTints.length]}`}
      >
        {tag}
      </li>
    {/each}
  </ul>
</article>
