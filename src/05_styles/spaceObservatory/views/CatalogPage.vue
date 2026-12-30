<script setup>
  import Header from '../components/Header.vue';

  import { usePlanetsStore } from '../stores/usePlanetsStore';
  const usePlanets = usePlanetsStore()
</script>

<template>
  <Header />

  <RouterLink :to="{ name: 'home' }">Back</RouterLink>

  <ul class="cards">
    <li v-for="planet in usePlanets.filteredPlanets" class="card glass-panel">
      <p class="planet-name">{{ planet.name }}</p>
      <img :src="planet.image" :alt="planet.name">
      <p class="small-text">{{ planet.type }}</p>
      <p>{{ planet.description }}</p>
      <p class="small-text">{{ planet.distance }} млн км</p>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
  .cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;

    .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      min-width: 250px;
      padding: 20px;

      img {
        width: 180px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 20px;
      }
    }
  }
  @media (max-width: 900px) {
    .cards {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 600px) {
    .cards {
      grid-template-columns: 1fr;
    }
  }
</style>