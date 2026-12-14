<script setup>

</script>

<template>
  <div class="card">
    <div class="header">
      <slot name="header"></slot>
    </div>
    <div class="body">
      <slot name="body"></slot>
    </div>
    <div class="footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<style scoped>
.card {
  text-align: center;
  .footer {
    display: flex;
    flex-direction: column;
  }
}

</style>