<script setup>
  const props = defineProps(['label'])
</script>

<template>
  <button class="btn">{{ label }}</button>
</template>

<style scoped>
.btn {
  padding: 0.65rem 1.25rem;
  font: 600 1rem/1.2 system-ui, sans-serif;
  color: #fff;
  background: #c1c0c1;
  border: 0;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 150ms ease, transform 150ms ease;
}

.btn:hover {
  background: #bdccf6;
}

.btn:active {
  transform: translateY(1px);
}

.btn:focus-visible {
  outline: 2px solid #93c5fd;
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

</style>