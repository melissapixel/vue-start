<script setup>
  import { onMounted, onUnmounted } from 'vue'

  const emit = defineEmits(['closeModal'])

  const handleKeydown = (e) => {
    if (e.key === 'Escape') {
      emit('closeModal')
    }
  }
  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })

</script>

<template>
  <div class="backdrop" @click.self="emit('closeModal')">
    <div class="modal">
      <span @click="emit('closeModal')">X</span>
      <p><slot></slot></p>
      <div class="buttons">
        <button @click="emit('closeModal')">[ Save ]</button>
        <button @click="emit('closeModal')">[ Not save ]</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(8px) brightness(75%);
    -webkit-backdrop-filter: blur(8px) brightness(75%);
  }
  .modal {
    background: #fff;
    border-radius: 12px;
    padding: 24px;
    max-width: 480px;
    width: calc(100% - 32px);
    transform: translateY(8px);
    transition: transform 0.2s ease;
    margin: 0 auto;

    display: flex;
    flex-direction: column;

    span {
      align-self: end;
    }

    .buttons {
      display: flex;
      justify-content: space-between;
    }
  }
</style>