<script lang="ts">
  import Coffee from "../assets/coffee.webp";
</script>

<div class="app-title">
  <img src={Coffee} alt="CSS Tips" aria-hidden="true" class="app-image" />
  <div class="logo-container">
    <h1 class="logo">CSS</h1>
    <h1 class="logo">Tips</h1>
  </div>
</div>

<style>
  .logo-container {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    align-items: center;
    justify-content: center;

    @media (max-width: 512px) {
      flex-direction: column;
      gap: 0;
    }
  }

  .logo {
    font-family: "Pacifico", cursive;
    font-size: 4.5rem;
    color: var(--primary-color);

    @media (max-width: 512px) {
      font-size: 3.5rem;
    }
  }

  .logo:last-child {
    color: var(--secondary-color);
  }

  .app-image {
    width: 90px;
    height: auto;
  }

  .app-title {
    display: flex;
    gap: 1rem;
    flex-direction: row;
    align-items: flex-end;
    justify-content: center;
    margin-bottom: 2.5rem;

    @media (max-width: 512px) {
      align-items: center;
    }
  }
</style>
