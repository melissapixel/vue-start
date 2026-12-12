<script setup>
  const props = defineProps(['isOpen'])
  const emit = defineEmits(['toClose'])
</script>

<template>
  <div class="modal" v-if="isOpen">
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, odit perspiciatis accusamus magnam, in quo, molestiae at rerum ex exercitationem consectetur a labore neque eveniet cupiditate architecto placeat provident voluptas?</p>
    <span @click="emit('toClose')">X</span>
  </div>
</template>

<style scoped>
  .modal {
    position: absolute;
    display: flex;
    padding: 10px;
    background-color: rgb(0 0 0 / 0.8);
    color: beige;
  }
</style>