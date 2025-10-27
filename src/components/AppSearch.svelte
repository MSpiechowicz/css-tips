<script lang="ts">
  import magnifyingGlass from "../assets/magnifying-glass.svg";
  import websiteStore from "../stores/website.svelte";
  import { WEBSITE_PAGES } from "../constants/website";

  let searchQuery = $derived(websiteStore.searchQuery);

  // Eagerly import all articles as plain objects
  const modules = import.meta.glob("../articles/*.json", { eager: true });
  const articles = Object.values(modules).map((m: any) => m.default ?? m) as Array<{
    title: string;
    description?: string;
    html: string;
    css: string;
    content?: string;
    tags?: string[];
  }>;

  function inspireMe() {
    if (!articles.length) return;
    const index = Math.floor(Math.random() * articles.length);
    const article = articles[index];
    websiteStore.currentArticle = article;
    websiteStore.currentPage = WEBSITE_PAGES.ARTICLES;
  }

  function openArticle(article: (typeof articles)[number]) {
    websiteStore.currentArticle = article;
    websiteStore.currentPage = WEBSITE_PAGES.ARTICLES;
  }

  function normalize(s: string) {
    return s.toLowerCase();
  }

  function matches(a: (typeof articles)[number], q: string) {
    const query = normalize(q);
    if (!query) return false;
    if (normalize(a.title).includes(query)) return true;
    if (a.description && normalize(a.description).includes(query)) return true;
    if (a.content && normalize(a.content).includes(query)) return true;
    if (a.tags && a.tags.some((t) => normalize(t).includes(query))) return true;
    return false;
  }

  let trimmed = $derived(searchQuery.trim());
  let results = $derived(trimmed ? articles.filter((a) => matches(a, trimmed)) : []);

  function onSearchClick() {
    // For now filtering is reactive; clicking just ensures trimming is applied
    websiteStore.searchQuery = trimmed;
    const el = document.getElementById("results");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
</script>

<div class="app-search">
  <div class="search-container">
    <img src={magnifyingGlass} alt="Search" class="search-icon" />
    <input
      id="search-input"
      type="text"
      autocomplete="off"
      placeholder="Search"
      bind:value={searchQuery}
      class="search-input"
      onkeydown={(e) => { if (e.key === 'Enter') onSearchClick(); }}
    />
  </div>

  <div class="search-buttons">
    <button class="button-primary" onclick={onSearchClick}>Search</button>
    <button class="button-secondary" onclick={inspireMe}>Inspire Me</button>
  </div>
  <div id="results" class="search-results">
    {#if trimmed && results.length === 0}
      <div class="no-results">No results for "{trimmed}"</div>
    {/if}
    {#if results.length > 0}
      <div class="result-stats">{results.length} result{results.length === 1 ? '' : 's'}</div>
      <ul class="result-list" role="list">
        {#each results as a}
          <li class="result-item">
            <div class="result-text" onclick={() => openArticle(a)} role="button" tabindex="0">
              <div class="result-title">{a.title}</div>
              {#if a.description}
                <div class="result-desc">{a.description}</div>
              {/if}
              {#if a.tags && a.tags.length}
                <div class="tags">
                  {#each a.tags as t}
                    <span class="tag">{t}</span>
                  {/each}
                </div>
              {/if}
            </div>
            <button class="open-btn" onclick={() => openArticle(a)}>Open</button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>

<style>
  .search-container {
    display: flex;
    align-items: center;
    min-height: 54px;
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
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.25);
    /*transform: translateY(-1px); */
  }

  .search-icon {
    width: 22px;
    height: 22px;
    margin-left: 0.5rem;
  }

  .search-input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    padding: 0 10px;
    background-color: transparent;
    font-size: 18px;
    font-weight: 500;
    color: var(--secondary-color);
    resize: none;
  }

  .search-input::placeholder {
    color: var(--secondary-color);
    opacity: 0.4;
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

  .search-results {
    width: 100%;
    margin-top: 1rem;
  }

  .result-stats {
    color: #374151;
    font-size: 14px;
    margin-bottom: 0.5rem;
  }

  .result-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 0;
  }

  .result-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    background: #fff;
    border: 1px solid var(--secondary-color);
    border-radius: 12px;
    padding: 0.75rem 0.9rem;
    box-shadow: 0px 2px 6px 0px rgba(116, 69, 26, 0.12);
  }

  .result-text {
    flex: 1;
    cursor: pointer;
  }

  .result-title {
    color: var(--secondary-color);
    font-weight: 700;
    margin-bottom: 0.1rem;
  }

  .result-desc {
    color: #1f2937;
    font-size: 14px;
  }

  .tags {
    margin-top: 0.25rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tag {
    font-size: 12px;
    color: #fff;
    background: var(--secondary-color);
    padding: 0.1rem 0.5rem;
    border-radius: 9999px;
  }

  .open-btn {
    background: var(--primary-color);
    color: #fff;
    height: 34px;
    white-space: nowrap;
  }

  .open-btn:hover {
    background: var(--primary-color-hover);
  }

  .no-results {
    color: #6b7280;
    font-style: italic;
  }
</style>
