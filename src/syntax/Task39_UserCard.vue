<script setup>
  import { ref } from 'vue'

  import UserCard from "../components/UserCard.vue"

  const name = ref("")
  const age = ref()
</script>

<template>
  <div class="container">
    <div style="margin-bottom: 40px; border-left: 4px solid #6366f1; padding-left: 20px;">
      <h2 style="margin: 0 0 12px 0; color: #6366f1; font-size: 22px;">
        🎯 Задание 39: "Два v-model на одном компоненте"
      </h2>
      <p style="margin: 0 0 12px 0; font-size: 16px;">
        Создай компонент <code style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace;">&lt;UserCard&gt;</code>, у которого <strong>два</strong> поля: имя и возраст.
      </p>

      <div style="background: #f9fafb; border-radius: 8px; padding: 14px 18px; margin: 14px 0;">
        <p style="margin: 0 0 8px 0; font-weight: 600; color: #374151;">Внутри компонента:</p>
        <ul style="margin: 0; padding-left: 20px;">
          <li>Принимает два пропа: <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">name</code> и <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">age</code></li>
          <li>Показывает два инпута</li>
          <li>Эмитит два события: <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">update:name</code> и <code style="background: #e5e7eb; padding: 1px 5px; border-radius: 3px; font-family: monospace;">update:age</code></li>
        </ul>
      </div>

      <p style="margin: 12px 0 6px 0; font-weight: 600;">В родителе:</p>
      <pre style="background: #1f2937; color: #e5e7eb; padding: 14px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px; margin: 0 0 14px 0;"><code>&lt;UserCard v-model:name="userName" v-model:age="userAge" /&gt;
  &lt;p&gt;Имя: { userName }, Возраст: { userAge }&lt;/p&gt;</code></pre>

      <div style="background: #eff6ff; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;"><strong>Что увидишь:</strong> Печатаешь имя — обновляется <code style="font-family: monospace;">userName</code>. Меняешь возраст — обновляется <code style="font-family: monospace;">userAge</code>. Два <code style="font-family: monospace;">v-model</code> на одном компоненте, и они работают независимо.</p>
      </div>

      <div style="background: #fef3c7; border-radius: 8px; padding: 12px 16px; margin: 14px 0;">
        <p style="margin: 0;">💡 <strong>Чему научишься:</strong> <code style="font-family: monospace;">v-model:xxx</code> — это не ограничение, можно сколько угодно таких штук на одном компоненте.</p>
      </div>
    </div>
  </div>
  <div class="container">
    <UserCard v-model:name="name" v-model:age="age"/>
    <p>Name: {{ name }}</p>
    <p>Age: {{ age }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>