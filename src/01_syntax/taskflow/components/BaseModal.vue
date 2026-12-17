<script setup>
  const props = (['isModalOpen'])
</script>

<template>
  <div class="overlay">
    <div class="modal">
      <header>
        <slot name="header"></slot>
      </header>
      <main>
        <slot name="default"></slot>
      </main>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;   
  background-color: rgba(0, 0, 0, 0.5); 
  z-index: 1000;   

  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: #ffffff;
  padding: 24px;
  border-radius: 8px;
  max-width: 700px;
  width: 100%;

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>