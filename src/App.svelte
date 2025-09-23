<script lang="ts">
  import AppFooter from "./components/AppFooter.svelte";
  import AppSearch from "./components/AppSearch.svelte";
  import AppTitle from "./components/AppTitle.svelte";
</script>

<div class="app-container">
  <main class="app-main">
    <AppTitle />
    <AppSearch />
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
