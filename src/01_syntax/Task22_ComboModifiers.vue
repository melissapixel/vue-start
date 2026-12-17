<script setup>
  import { ref } from 'vue'

  const deletionAttempts = ref(0);

  function deleteAccount() {
    deletionAttempts.value++
    console.log("delete is success", deletionAttempts.value)
  }
</script>

<template>
  <div class="container">
    <h2 class="task-title">🎯 Задание 22: Комбо-модификаторы</h2>

    <div class="section">
      <div class="section-title">📖 Легенда:</div>
      <p>
        Делаем опасную операцию — удаление аккаунта. Чтобы пользователь случайно не нажал, 
        требуем <strong>двойную защиту</strong>:
      </p>
      <ul>
        <li>Кнопка срабатывает только если зажата клавиша <code>Ctrl</code> (или <code>Cmd</code> на Mac)</li>
        <li>И срабатывает <strong>только один раз</strong> (на случай, если пользователь в ярости начнёт кликать)</li>
      </ul>
    </div>

    <div class="section">
      <div class="section-title">📝 Задача:</div>
      <ul>
        <li>Создай кнопку <code>"🗑️ Удалить аккаунт"</code></li>
        <li>
          При клике с зажатым <code>Ctrl</code>/<code>Cmd</code>:
          <ul>
            <li>Выведи в консоль: <code>"Аккаунт удалён"</code></li>
            <li>Увеличь переменную <code>deletionAttempts</code> на 1</li>
          </ul>
        </li>
        <li>При обычном клике (без Ctrl) — ничего не происходит</li>
        <li>После первого успешного удаления — кнопка больше не реагирует (даже с Ctrl)</li>
      </ul>
    </div>

    <div class="section">
      <div class="section-title">🔧 Какие модификаторы использовать:</div>
      <p>
        <code>.ctrl</code> (или <code>.meta</code> для Mac) + <code>.once</code>
      </p>
      <div class="hint">
        💡 <strong>Подсказка:</strong> модификаторы можно комбинировать через точку: 
        <code>@click.ctrl.once</code>
      </div>
    </div>

    <div class="section">
      <div class="section-title">✅ Ожидаемое поведение:</div>
      <div class="expected">
        <ul>
          <li>Клик без Ctrl → тишина</li>
          <li>Ctrl + клик → <code>"Аккаунт удалён"</code>, +1 к <code>attempts</code></li>
          <li>Ещё один Ctrl + клик → тишина (кнопка "сгорела")</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="container">
    <button @click.ctrl.once="deleteAccount">🗑️ Удалить аккаунт</button>
  </div>
</template>

<style lang="scss" scoped>

</style>