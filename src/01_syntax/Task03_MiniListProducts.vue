<script setup>
  import { ref } from 'vue'

  const items = ref(["Apples", "Bananas", "Bread", "Milk", "Eggs", "Cheese", "Chicken", "Rice"]);
  const newItem = ref("");

  function addItem() {
    if (newItem.value.trim() === "") {
      return;
    }
    items.value.push(newItem.value);
    newItem.value = "";
  }
</script>

<template>
  <div>
      <input id="item" name="item" type="text" placeholder="New item" v-model="newItem">
      <button type="button" @click="addItem">Add</button>

      <ul>
        <li v-for="item in items">{{ item }}</li>
      </ul>
  </div>
</template>


<style scoped>

</style>