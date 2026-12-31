<script lang="ts">
  export let isflex: boolean = false;

  enum NavItem {
    About,
    Skills,
    Projects,
    Contacts,
  }

  interface NavData {
    name: NavItem;
    uri: string;
    title: string;
  }

  const navItemMap: NavData[] = [
    { name: NavItem.About, title: "About", uri: "#about" },
    { name: NavItem.Skills, title: "Skills", uri: "#skills" },
    { name: NavItem.Projects, title: "Projects", uri: "#projects" },
    { name: NavItem.Contacts, title: "Contacts", uri: "#contacts" },
  ];

  let selected: NavItem = NavItem.About;

  const onTap = (item: NavItem): NavItem => (selected = item);
</script>

<div class={isflex ? "flex ml-10 items-center space-x-1" : "flex flex-col"}>
  {#each navItemMap as item}
    <a
      href={item.uri}
      class={`type-micro inline-flex min-h-[44px] items-center px-3 font-bold transition-colors ${
        selected == item.name
          ? "text-ink underline decoration-dress decoration-2 underline-offset-[6px]"
          : "text-ink-soft hover:bg-sand-deep hover:text-ink"}`}
      on:click={() => onTap(item.name)}>{item.title}</a
    >
  {/each}
</div>
