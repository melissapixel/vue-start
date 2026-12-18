<script setup>
  const discount = defineModel('discount')
</script>

<template>
  <label for="discount">Скидка: </label>
  <input name="discount" v-model="discount" placeholder="discount" />
</template>

<style lang="scss" scoped>

</style>