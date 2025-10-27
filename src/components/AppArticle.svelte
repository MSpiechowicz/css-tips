<script lang="ts">
  import websiteStore from "../stores/website.svelte";
  import AppCodePreview from "./AppCodePreview.svelte";
  import AppResultPreview from "./AppResultPreview.svelte";
  import { WEBSITE_PAGES } from "../constants/website";

  const article = $derived(websiteStore.currentArticle);

  function goHome() {
    websiteStore.currentPage = WEBSITE_PAGES.HOME;
  }
</script>

<div class="article-page">
  {#if article}
    <div class="article-header">
      <div class="header-row">
        <h2 class="title">{article.title}</h2>
        <button class="back-btn" onclick={goHome}>Back</button>
      </div>
      {#if article.description}
        <p class="description">{article.description}</p>
      {/if}
    </div>

    <div class="previews">
      <AppResultPreview html={article.html} css={article.css} />
      <AppCodePreview html={article.html} css={article.css} />
    </div>
  {:else}
    <div class="empty">No article selected.</div>
  {/if}
  
</div>

<style>
  .article-page {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    padding-inline: 2rem;
    align-items: center;
  }

  .article-header {
    width: 100%;
    max-width: 840px;
  }

  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .title {
    font-size: 1.5rem;
    color: var(--secondary-color);
  }

  .description {
    margin-top: 0.25rem;
    color: #1f2937;
  }

  .back-btn {
    background: var(--primary-color);
    color: #fff;
    height: 34px;
    padding: 0 0.9rem;
  }

  .back-btn:hover {
    background: var(--primary-color-hover);
  }

  .previews {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    align-items: center;
  }

  .empty {
    color: #6b7280;
    font-style: italic;
  }
</style>
