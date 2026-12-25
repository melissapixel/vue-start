<script setup>
  import { useProfileStore } from '../stores/useProfileStore.js';
  const profileStore = useProfileStore();

  import BaseButton from '../components/ui/BaseButton.vue';
  import BaseInput from '../components/ui/BaseInput.vue';

</script>

<template>

  <div class="showData" v-if="!profileStore.isEditing">
    <div class="data">
      <span>Name: {{ profileStore.userData.name ? profileStore.userData.name : "No data" }}</span>
      <span>Email: {{ profileStore.userData.email ? profileStore.userData.email : "No data" }}</span>
      <span>Bio: {{ profileStore.userData.bio ? profileStore.userData.bio : "No data" }}</span>
    </div>
    <BaseButton label="Edit profile" variant="primary" @click="profileStore.openEdit"/>
  </div>

  <div class="editData" v-else-if="profileStore.isEditing">
    <div class="data">
      <div class="data__group">
        <label for="name">name: </label>
        <BaseInput v-model="profileStore.userDataDraft.name" type="text" placeholder="Enter your name" name="name"/>
      </div>
      <div class="data__group">
        <label for="email">email: </label>
        <BaseInput v-model="profileStore.userDataDraft.email" type="email" placeholder="Enter your email" name="email"/>
      </div>
      <div class="data__group">
        <label for="bio">bio: </label>
        <BaseInput v-model="profileStore.userDataDraft.bio" type="text" placeholder="Enter your bio" name="bio"/>
      </div>

      <div class="data__controls">
        <BaseButton label="Save" variant="primary" @click="profileStore.saveUserData"/>
        <BaseButton label="Cancel" variant="primary" @click="profileStore.closeEdit"/>
      </div>
      
    </div>
  </div>

</template>

<style scoped>
  .data {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 200px;
    .data__group {
      display: flex;
      gap: 20px;
    }
    .data__controls {
      display: flex;
      justify-content: space-between;
    }
  }
</style>