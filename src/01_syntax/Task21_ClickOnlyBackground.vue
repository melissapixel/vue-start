<script setup>
  import { ref } from 'vue'

  const isShowModal = ref(true)

  function closeModal() {
    isShowModal.value = false
  }
</script>

<template>
  <div class="container">
    <h2>🎯 Задание 21: Клик только по фону</h2>
    
    <p><strong>Легенда:</strong> Делаем модальное окно. Когда пользователь кликает на сам фон (затемнение), модалка должна закрываться. Но если он кликает внутри модалки (на контент, кнопки и т.д.) — закрывать НЕ нужно.</p>
    
    <h3>Задача:</h3>
    <ol>
      <li>Создай <code>div.overlay</code> (фон) с обработчиком <code>@click</code>, который выводит: "Закрываем модалку"</li>
      <li>Внутри — <code>div.modal</code> (сама модалка) с каким-то контентом (кнопка, текст)</li>
      <li>Клик по <code>.modal</code> или её детям НЕ должен триггерить закрытие</li>
      <li>Клик по <code>.overlay</code> (но не по <code>.modal</code>) — должен закрывать</li>
    </ol>
    
    <p><strong>Какой модификатор использовать:</strong> <code>.self</code></p>
    
    <h3>Ожидаемое поведение:</h3>
    <ul>
      <li>Клик по фону (вне модалки) → "Закрываем модалку"</li>
      <li>Клик по модалке → тишина</li>
    </ul>
  </div>
  <div class="container">

    <div v-if="isShowModal" class="overflow" @click.self="closeModal">
      <div class="modal">
        <h4>Lorem</h4>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum molestias earum, repellat sequi atque ipsa voluptatem vero expedita, ipsum exercitationem, molestiae rerum reprehenderit ex culpa. Sapiente necessitatibus cum sequi rerum.
        Ipsa itaque rem laborum eius. Sed reiciendis nobis nulla optio itaque asperiores in, aut, iusto dolorum eos quia? Amet sed corrupti pariatur, odio delectus ratione voluptatum nemo quisquam recusandae laudantium.
        Voluptas sint possimus adipisci in dolor voluptates placeat iusto corporis voluptatibus nihil cum non fugiat sapiente, doloremque est officia laborum sit error similique magni odit itaque aliquid maiores. Veritatis, nobis.</p>
      </div>
    </div>

  </div>
</template>

<style scoped>
  .overflow {
    display: flex;
    justify-content: center;
    background: rgba(0,0,0,0.5);
    padding: 10px;
    width: 100%;
    height: 100%;

    .modal {
      background: #c1c1c1;
      padding: 30px;
      max-width: 300px;

      h4 {
        text-align: center;
      }
    }
  }
</style>