<script setup>
  const props = defineProps(['city'])

  const street = defineModel('street')
  const building = defineModel('building')
</script>

<template>
  <p>Город: {{ props.city }}</p>

  <label for="address">Улица и дом: </label>
  <input name="address" v-model="street" placeholder="street" />
  <input name="address" v-model="building" placeholder="building" />
</template>

<style scoped>

</style>