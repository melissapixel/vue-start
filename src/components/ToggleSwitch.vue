<script setup>
  const props = defineProps(['modelValue'])
  const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="switch">
    <input type="checkbox" role="switch" :checked="modelValue" @change="emit('update:modelValue', !modelValue)">
    <span class="slider"></span>
  </label>
</template>

<style scoped>
  .switch {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    user-select: none;
  }

  /* Скрываем стандартный чекбокс, но оставляем его доступным */
  .switch input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
  }

  /* Трек ползунка */
  .slider {
    position: relative;
    width: 48px;
    height: 26px;
    background-color: #cbd5e1;
    border-radius: 999px;
    transition: background-color 0.25s ease;
  }

  /* Сам ползунок */
  .slider::before {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    background-color: #ffffff;
    border-radius: 50%;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    transition: transform 0.25s ease;
  }

  /* Активное состояние */
  .switch input:checked + .slider {
    background-color: #2563eb;
  }

  .switch input:checked + .slider::before {
    transform: translateX(22px);
  }

  /* Фокус с клавиатуры */
  .switch input:focus-visible + .slider {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }

  /* Отключённое состояние */
  .switch input:disabled + .slider {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>