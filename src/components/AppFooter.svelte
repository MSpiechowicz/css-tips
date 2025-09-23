<script lang="ts">
  const currentYear = new Date().getFullYear();
</script>

<footer class="app-footer">
  <p>© {currentYear} Maciej Spiechowicz</p>
</footer>

<style>
  .app-footer {
    width: 100%;
    padding: 1rem;
    text-align: center;
    background-color: var(--primary-color);
    color: white;
    font-size: 14px;
    margin-top: auto;
  }
</style>
