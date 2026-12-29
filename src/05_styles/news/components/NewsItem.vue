<script setup>
  const props = defineProps(['item'])
</script>

<template>
  <li>
    <el-card shadow="hover">
      <template #header>
        <span>{{ item.title }}</span>
      </template>
      
      <p>{{ item.desc }}</p>
    </el-card>
  </li>
</template>