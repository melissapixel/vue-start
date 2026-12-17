<script setup>
  import { ref } from 'vue'

  const username = ref('')  // пустая строка по умолчанию
  const status = ref('online')  // или любое начальное значение
  const fontSize = ref(24);
</script>

<template>
  <div class="container">
    <h3>🟣 Задание 4: Карточка статуса и динамические стили</h3>

    <p><strong>Цель:</strong> Отработать <code>:class</code> (объектный синтаксис), <code>:style</code> и модификаторы <code>v-model</code>.</p>

    <p><strong>Что нужно сделать:</strong></p>

    <p>Создай компонент. У тебя есть реактивные переменные:</p>
    <ul>
      <li><code>username</code> (строка)</li>
      <li><code>status</code> (строка, может быть <code>'online'</code>, <code>'offline'</code> или <code>'busy'</code>)</li>
      <li><code>fontSize</code> (число, например, <code>16</code>)</li>
    </ul>

    <p><strong>В шаблоне:</strong></p>

    <ol>
      <li>
        Инпут для ввода имени, но с модификатором <code>.trim</code> 
        (чтобы убирать пробелы по краям) и плейсхолдером "Введите имя".
      </li>
      <li>
        Три радио-кнопки (или просто кнопки) для выбора статуса 
        (<code>online</code>, <code>offline</code>, <code>busy</code>). 
        Они должны менять переменную <code>status</code> через <code>v-model</code>.
      </li>
      <li>
        Блок <code>&lt;div&gt;</code> с классом <code>card</code>, 
        внутри которого выводится имя и статус.
        <ul>
          <li>
            <strong>Задача со стилями:</strong>
            <ul>
              <li>
                Привяжи <code>:style</code>, чтобы размер шрифта внутри карточки 
                брался из переменной <code>fontSize</code> (в пикселях).
              </li>
              <li>
                Привяжи <code>:class</code> (используй объектный синтаксис, 
                например <code>{ 'is-online': ... }</code>), чтобы карточка получала класс 
                <code>is-online</code>, если статус 'online', <code>is-offline</code>, 
                если 'offline', и <code>is-busy</code>, если 'busy'. 
                <em>(В CSS просто задай этим классам разные цвета фона или рамки, 
                чтобы видеть разницу).</em>
              </li>
            </ul>
          </li>
        </ul>
      </li>
    </ol>

    <p>💡 <em>Подсказка:</em> Объектный синтаксис <code>:class</code> выглядит так: 
    <code>:class="{ 'имя-класса': условие }"</code>.</p>
  </div>
  <div class="container">

    <input type="text" id="username" name="username" placeholder="username" v-model.trim="username">

    <select id="status" name="status" v-model="status">
      <option value="online">🟢 Online</option>
      <option value="offline">⚪ Offline</option>
      <option value="busy">🔴 Busy</option>
    </select>

    <div class="card" :style="{ fontSize: fontSize + 'px' }"
      :class="{
        'is-online': status === 'online',
        'is-offline': status === 'offline',
        'is-busy': status === 'busy'
      }">
      <p>{{ username }}</p>
      <p>{{ status }}</p>
    </div>

  </div>
</template>

<style scoped>
  .is-online {
    background: green;
  }
  .is-busy {
    background: red;
  }
</style>