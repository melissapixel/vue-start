<script setup>
  const props = defineProps({
    icon: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'primary'
    },
    disabled: {
      type: Boolean,
      default: false
    }
  })
</script>

<template>

  <button 
    :class="[`btn--color`]"
    :disabled="disabled"
  >
    <span>{{ icon }}</span>
    <span>{{ label }}</span>
  </button>

</template>

<style scoped>
  .btn--color {
    background: v-bind(color);
  }
</style>