<script lang="ts">
	import magnifyingGlass from "../assets/magnifying-glass.svg";
	import websiteStore from "../stores/website.svelte";

  let searchQuery = $derived(websiteStore.searchQuery);
</script>

<div class="app-search">
  <div class="search-container">
    <img src={magnifyingGlass} alt="Search" class="search-icon" />
    <input id="search-input" type="text" placeholder="Search" bind:value={searchQuery} class="search-input" />
  </div>

  <div class="search-buttons">
    <button class="button-primary">Search</button>
    <button class="button-secondary">Inspire Me</button>
  </div>
</div>

<style>
  .search-container {
    display: flex;
    align-items: center;
    min-height: 50px;
    width: 100%;
    max-width: 600px;
    padding: 0 16px;
    background-color: #ffffff;
    border: 1px solid var(--secondary-color);
    border-radius: 9999px;
    box-shadow: 0px 2px 6px 0px rgba(116, 69, 26, 0.15);
    transition:
      box-shadow 0.2s ease,
      border-color 0.2s ease,
      transform 0.15s ease;
  }

  .search-container:focus-within {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.25); /* subtle glow */
    /*transform: translateY(-1px); */
  }

  .search-container input {
    flex: 1;
    border: none;
    outline: none;
    padding: 0.5rem 0.75rem;
    font-size: 1rem;
    background-color: transparent;
    color: var(--secondary-color);
  }

  .search-container input::placeholder {
    color: var(--secondary-color);
    opacity: 0.4;
  }

  .search-icon {
    width: 20px;
    height: 20px;
    margin-left: 0.5rem;
  }

  .search-input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    padding: 0 10px;
    background-color: transparent;
    font-size: 16px;
    font-weight: 500;
    color: #333;
    resize: none;
  }

  .search-buttons {
    display: flex;
    gap: 1rem;
    width: 100%;
    justify-content: center;
    margin-top: 1.5rem;
  }

  .button-primary {
    background-color: var(--primary-color);
    color: #fff;
  }

  .button-primary:hover {
    background-color: var(--primary-color-hover);
  }

  .button-primary:active {
    background-color: var(--primary-color-active);
    transform: scale(0.97);
  }

  .button-primary:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.5);
  }

  .button-secondary {
    background-color: var(--secondary-color);
    color: #fff;
  }

  .button-secondary:hover {
    background-color: var(--secondary-color-hover);
  }

  .button-secondary:active {
    background-color: var(--secondary-color-active);
    transform: scale(0.97);
  }

  .button-secondary:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(55, 65, 81, 0.5);
  }

  .app-search {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: calc(min(100%, 580px));
    padding-inline: 2rem;
  }
</style>
