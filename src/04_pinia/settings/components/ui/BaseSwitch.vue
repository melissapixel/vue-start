<script setup>
  const props = defineProps(['title'])
  const model = defineModel()
</script>

<template>
  <label class="switch">
    <span class="switch-label">{{ title }}</span>
    <input 
      type="checkbox" 
      role="switch" 
      class="switch-input"
      v-model="model"
    >
    <span class="switch-slider" aria-hidden="true"></span>
  </label>
</template>

<style scoped>
  .switch {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
    user-select: none;
  }

  /* Visually hide the native checkbox without removing it from the accessibility tree */
  .switch-input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
  }

  /* The switch track */
  .switch-slider {
    position: relative;
    display: inline-block;
    width: 44px;
    height: 24px;
    background-color: #ccc;
    border-radius: 999px;
    transition: background-color 0.2s ease;
  }

  /* The switch thumb (circle) */
  .switch-slider::before {
    content: "";
    position: absolute;
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    border-radius: 50%;
    transition: transform 0.2s ease;
  }

  /* Checked state */
  .switch-input:checked + .switch-slider {
    background-color: #42b883;
  }

  .switch-input:checked + .switch-slider::before {
    transform: translateX(20px);
  }

  /* Keyboard focus ring */
  .switch-input:focus-visible + .switch-slider {
    outline: 2px solid #2c3e50;
    outline-offset: 2px;
  }
</style>