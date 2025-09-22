<script lang="ts">
  import AppSearch from "./components/AppSearch.svelte";
  import AppTitle from "./components/AppTitle.svelte";
</script>

<main class="app-main">
  <AppTitle />
  <AppSearch />
</main>

<style>
  .app-main {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
  }
</style>
