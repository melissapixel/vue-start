<script setup>
  import Badge from "../components/badge.vue"
</script>

<template>
  <div class="container">
    <h2>📝 Задание 27: Базовые пропсы (required + default)</h2>

    <p><strong>Файл:</strong> <code>src/syntax/Task05_Badge.vue</code></p>

    <p><strong>Задача:</strong><br>
    Создай компонент бейджа (значка), который принимает пропсы:</p>

    <ul>
      <li><code>text</code> (String, <strong>required</strong>) — текст бейджа</li>
      <li><code>variant</code> (String, default: <code>'info'</code>) — вариант бейджа: <code>'info'</code>, <code>'success'</code>, <code>'warning'</code>, <code>'error'</code></li>
      <li><code>size</code> (String, default: <code>'medium'</code>) — размер: <code>'small'</code>, <code>'medium'</code>, <code>'large'</code></li>
    </ul>

    <p><strong>Требования:</strong></p>

    <ol>
      <li>Объяви пропсы через <code>defineProps</code> с объектным синтаксисом</li>
      <li>Укажи типы, <code>required</code> и <code>default</code> значения</li>
      <li>
        В шаблоне выведи бейдж с классами, зависящими от пропсов:
        <pre><code>&lt;span class="badge" :class="[`badge--${variant}`, `badge--${size}`]"&gt;
      { text }
    &lt;/span&gt;</code></pre>
      </li>
    </ol>

    <p><strong>В <code>App.vue</code> протестируй:</strong></p>

    <pre><code>&lt;Task05_Badge text="Новый" variant="success" size="small" /&gt;
    &lt;Task05_Badge text="Важно" variant="error" /&gt;
    &lt;Task05_Badge text="Обычный" /&gt;</code></pre>
  </div>
  <div class="container">
    <Badge text="Bage" size="large"/>
    <Badge text="Info" variant="success" size="small"/>
  </div>
</template>

<style scoped>

</style>