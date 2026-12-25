<script setup>
import { useTestStore } from './04_pinia/stores/test'

const testStore = useTestStore()
</script>

<template>
  <router-view></router-view>
  <!-- <h1>{{ testStore.message }}</h1> -->
</template>