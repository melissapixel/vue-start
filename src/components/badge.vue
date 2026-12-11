<script setup>
  const props = defineProps({
    text: {
      type: String,
      required: true
    },
    variant: {
      type: String,
      default: 'info',
      validator: (value) => ['info', 'success', 'warning', 'error'].includes(value)
    },
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large'].includes(value)
    }
  })
</script>

<template>
  <div class="badge" :class="[`badge--${variant}`, `badge--${size}`]">
    <p>{{ text }}</p>
  </div>
</template>

<style scoped>
  .badge--info, .badge--warning {
    background: #d7e558;
    border: 2px solid #7f8736;
  }
  .badge--success {
    background: #6fe558;
    border: 2px solid #4a8736;
  }
  .badge--error {
    background: #e55858;
    border: 2px solid #873636;
  }

  
  .badge--small {
    padding: 10px;
  }
  .badge--medium {
    padding: 20px;
  }
  .badge--large {
    padding: 30px;
  }
</style>