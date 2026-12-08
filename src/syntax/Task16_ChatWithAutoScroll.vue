<script setup>
  import { ref, onMounted, onUpdated } from 'vue'

  const newMessageText = ref('')
  const chat = ref(null)

  const messages = ref([
    { id: 1, user: 'Алексей', text: 'Привет! Как дела?' },
    { id: 2, user: 'Мария', text: 'Привет! Всё отлично, спасибо 😊' },
    { id: 3, user: 'Алексей', text: 'Супер! Ты уже видела новый релиз Vue?' },
    { id: 4, user: 'Мария', text: 'Да! Composition API — это просто огонь 🔥' },

    { id: 5, user: 'Алексей', text: 'Согласен! Особенно в связке с TypeScript' }
  ])


  function addMessage(text) {
    messages.value.push({ user: 'u', text: text})
  }

  onMounted(() => {
    chat.value.scrollTop = chat.value.scrollHeight
  })
  onUpdated(() => {
    chat.value.scrollTop = chat.value.scrollHeight
  })
</script>

<template>
  <div class="container">
    <h2>📝 Задание 16: Чат с автоскроллом</h2>

    <h3>Задача:</h3>
    <p>
        Создай мини-чат. Есть список сообщений и кнопка <strong>«Добавить сообщение»</strong>.
        При нажатии на кнопку новое сообщение добавляется в список, и список
        <strong>автоматически прокручивается вниз</strong> к последнему сообщению.
    </p>

    <div class="hint">
        <h3>💡 Подсказка:</h3>
        <ul>
            <li>
                Это классический кейс для <code>onUpdated</code>! Почему? Потому что после
                добавления сообщения в массив Vue перерисовывает DOM, и только
                <em>после этого</em> мы можем прокрутить контейнер вниз (иначе скроллить некуда —
                нового элемента ещё нет в DOM).
            </li>
            <li>
                Используй <code>ref</code> на контейнере со списком:
                <code>&lt;div ref="chatContainer"&gt;</code>.
            </li>
            <li>
                Внутри <code>onUpdated</code> обращайся к:
                <code>chatContainer.value.scrollTop = chatContainer.value.scrollHeight</code>.
            </li>
            <li>
                Не забудь про <code>onMounted</code> — чтобы при первом рендере
                (если есть начальные сообщения) тоже проскроллить вниз.
            </li>
        </ul>
    </div>

    <div class="result">
        <h3>🎯 Результат со стороны пользователя:</h3>
        <p>
            Пользователь видит список из <strong>3 начальных сообщений</strong> и кнопку
            <strong>«Добавить»</strong>. Нажимает кнопку 5 раз — появляются новые сообщения,
            и чат <em>сам</em> прокручивается вниз, показывая последнее сообщение.
            Пользователю не нужно самому скроллить мышкой — он всегда видит свежее сообщение.
        </p>
    </div>
  </div>
  <div class="container">

     <div class="chat" ref="chat">

        <ul>
          <li v-for="message in messages" class="message">
            <p class="text">{{ message.text }}</p>
            <span class="author">{{ message.user }}</span>
          </li>
        </ul>

        <div class="addMessage">
          <input type="text" v-model="newMessageText" @keyup.enter="addMessage">
          <button @click="addMessage(newMessageText)">Send</button>
        </div>

     </div>

  </div>
</template>

<style scoped>
  .chat {
    background: #dcdcdc;
    width: 220px;
    max-height: 490px;
    overflow: auto;
    border: #aeaeae solid 2px;
    border-radius: 20px;
    padding-right: 5px;

    ul {
      list-style: none;
      text-align: right;
      .message {
        .text {
          background: #b5b5b5;
          border: #aeaeae solid 2px;
          border-radius: 10px;
          /* text-align: left; */
        }
        .author {
          font-size: 14px;
        }
      }
    }

    .addMessage {
      display: flex;
      flex: content;
      padding: 5px;
    }
  }
</style>