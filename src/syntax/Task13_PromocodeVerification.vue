<script setup>
  import { watch, reactive } from 'vue'

  const formData = reactive({
    promoCode: '',
    status: 'idle'        // 'checking', 'success', 'error'
  })

  watch(
    () => formData.promoCode, () => {             // источник для watch

      if (formData.promoCode.length !== 6) {
        formData.status = 'idle'
        return
      }

      formData.status = 'checking'

      setTimeout(() => {
        if (formData.promoCode !== 'VUE3IS') {
          formData.status = 'error'
          return
        }

        formData.status = 'success'

      }, 1000)


    }
  )

</script>

<template>
  <div class="container">
        <h1>📝 Задача 13: "Проверка промокода"</h1>
        <p><span class="badge">reactive</span> <span class="badge">watch</span></p>

        <h2>ТЗ: Создай компонент ввода промокода</h2>
        <ol>
            <li>Создай объект состояния формы через <code>reactive</code>: <code>{ promoCode: '', status: 'idle' }</code> (статусы: <code>'idle'</code>, <code>'checking'</code>, <code>'success'</code>, <code>'error'</code>).</li>
            <li>Сделай текстовое поле (<code>&lt;input&gt;</code>), привязанное через <code>v-model</code> к <code>promoCode</code>.</li>
            <li>Настрой <code>watch</code>, который следит <strong>только за полем <code>promoCode</code></strong>.</li>
            <li>Логика вотчера:
                <ul>
                    <li>Если длина промокода становится равна 6 символам — меняем <code>status</code> на <code>'checking'</code>.</li>
                    <li>Через 1 секунду (используй <code>setTimeout</code>) проверяем: если промокод равен <code>'VUE3IS'</code> — меняем статус на <code>'success'</code>, иначе на <code>'error'</code>.</li>
                    <li>Если длина становится меньше 6 — возвращаем в <code>'idle'</code>.</li>
                </ul>
            </li>
            <li>Выведи текст статуса на экран (например, "Проверяем...", "Промокод принят!", "Неверный код").</li>
        </ol>

        <div class="result-box">
            <h2>🎯 Результат со стороны юзера</h2>
            <p>Пользователь вводит промокод. Пока он печатает и в коде меньше 6 символов, <strong>никаких лишних сообщений на экране нет</strong>.</p>
            <p>Как только он вводит ровно 6 символов, <strong>появляется спиннер или текст "Проверяем промокод..."</strong>.</p>
            <p>Ровно через 1 секунду текст <strong>меняется на "Промокод активирован!"</strong> (если он угадал слово <code>VUE3IS</code>) или <strong>"Неверный промокод"</strong> (если ввел что-то другое).</p>
        </div>
  </div>
  <div class="container">
    <input type="text" v-model="formData.promoCode" placeholder="Eneter promocode">

    <p>Status:{{ formData.status }}</p>
    <span>PS right promocode is VUE3IS</span>
  </div>
</template>

<style lang="scss" scoped>

</style>