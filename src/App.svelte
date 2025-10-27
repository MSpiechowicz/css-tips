<script lang="ts">
  import AppFooter from "./components/AppFooter.svelte";
  import AppSearch from "./components/AppSearch.svelte";
  import AppTitle from "./components/AppTitle.svelte";
  import AppArticle from "./components/AppArticle.svelte";
  import websiteStore from "./stores/website.svelte";
  import { WEBSITE_PAGES } from "./constants/website";

  const currentPage = $derived(websiteStore.currentPage);
</script>

<div class="app-container">
  <main class="app-main">
    <AppTitle />
    {#if currentPage === WEBSITE_PAGES.HOME}
      <AppSearch />
    {:else if currentPage === WEBSITE_PAGES.ARTICLES}
      <AppArticle />
    {/if}
  </main>
  <AppFooter />
</div>

<style>
  .app-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .app-main {
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
</style>
