<script setup>
  import { ref } from 'vue'
  const hobbies = ref(["Reading", "Hiking", "Photography", "Gaming", "Cooking"]);
  const newHobby = ref("");

  function addHobby() {
    if (!newHobby.value) {
      return;
    }
    hobbies.value.push(newHobby.value);
    newHobby.value = '';
  }
</script>

<template>
  <div class="container">
    <h2><span class="emoji">🟡</span> Задание 6: Простой список хобби</h2>
    
    <div class="goal">
        <h3>🎯 Цель:</h3>
        <p>Отработать <code>v-for</code> с простым массивом, <code>v-model</code> и <code>@click</code>.</p>
    </div>
    
    <h3>Что нужно сделать:</h3>
    <p>Создай компонент. Переменные:</p>
    <ul>
        <li><code>hobbies</code> — массив строк, например <code>['Чтение', 'Игры']</code></li>
        <li><code>newHobby</code> — пустая строка</li>
    </ul>
    
    <h3>В шаблоне:</h3>
    <ul>
        <li>Инпут, связанный через <code>v-model</code> с <code>newHobby</code>. Плейсхолдер: "Новое хобби".</li>
        <li>Кнопка "Добавить". При клике она добавляет значение <code>newHobby</code> в массив <code>hobbies</code> (методом <code>.push()</code>) и очищает <code>newHobby</code> (присваиваем <code>''</code>).</li>
        <li>Список <code></code> с элементами <code></code>, которые рендерятся через <code>v-for="hobby in hobbies" :key="hobby"</code>. Внутри <code>&lt;li&gt;</code> — просто текст хобби.</li>
        <li>Под списком выведи;Всего хобби: { .length }ode>.</li>
    </ul>
    
    <div class="result">
        <h3><span class="emoji">🎯</span> Желаемый результат:</h3>
        <ul>
            <li>На странице инпут и кнопка. Под ними — список из двух пунктов: "Чтение" и "Игры".</li>
            <li>Под списком — текст "Всего хобби: 2".</li>
            <li>Пишешь в инпут "Плавание", жмёшь "Добавить" → в списке появляется третий пункт "Плавание", инпут очищается, счётчик меняется на "Всего хобби: 3".</li>
        </ul>
    </div>
    
    <div class="hint">
        <h3><span class="emoji">💡</span> Подсказка:</h3>
        <p><code>key</code> можно взять прямо из значения хобби, потому что они у нас строки и уникальны.</p>
    </div>
  </div>
  <div class="container">
    <input type="text" placeholder="Новое хобби" v-model.trim="newHobby">
    <button @click="addHobby">Add hobby</button>

    <ul>
      <li v-for="hobby in hobbies" :key="hobby">
        {{ hobby }}
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>