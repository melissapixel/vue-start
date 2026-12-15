<script setup>
  const props = defineProps(['task'])
</script>

<template>
  <li class="card">
    <div class="card-body">
      <h4 class="card-title">{{ task.title }}</h4>
      <p class="card-text">{{ task.description }}</p>
      <div class="data">
        <p :class="`priority priority--${task.priority}`">{{ task.priority }}</p>
        <p>{{ task.deadline }}</p>
      </div>
    </div>
  </li>
</template>

<style scoped>
.card {
  width: 320px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden; /* Clips the image to match the rounded corners */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  font-family: system-ui, -apple-system, sans-serif;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.12);
}
.card-body {
  padding: 20px 20px 0px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.card-title {
  margin: 0 0 8px 0;
  font-size: 1.25rem;
  color: #111827;
}
.card-text {
  margin: 0 0 20px 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: #4b5563;
  flex-grow: 1; /* Pushes the button to the bottom if cards vary in height */
}
.data {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .priority {
    padding: 5px 12px;
  }
  .priority--low {
    background: #c7fdb0;
    border-radius: 10px;
  }
  .priority--medium {
    background: #fdddb0;
    border-radius: 10px;
  }
  .priority--high {
    background: #fdb0b0;
    border-radius: 10px;
  }
}
</style>