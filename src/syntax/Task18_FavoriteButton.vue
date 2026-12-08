<script setup>

  function showModal() { console.log("Open modal!") }

  function addCart() { console.log("add In Favorite!") }

</script>

<template>
  <div class="container">
    <h2>🎯 Задание 18: Стоп, всплытие!</h2>
    
    <div class="section">
        <h3>Легенда:</h3>
        <div class="legend">
            <p>У нас есть карточка товара. При клике на саму карточку открывается модалка с деталями. Но внутри карточки есть кнопка "В избранное ❤️" — она должна добавлять товар в избранное, <strong>НЕ открывая модалку</strong>.</p>
        </div>
    </div>

    <div class="section">
        <h3>Задача:</h3>
        <div class="task">
            <ul>
                <li>Создай <code>div</code> (карточку) с обработчиком <code>@click</code>, который выводит в консоль: <code>"Открываем модалку"</code></li>
                <li>Внутри — кнопку с текстом <code>"❤️ В избранное"</code></li>
                <li>Клик по кнопке должен выводить в консоль: <code>"Добавили в избранное"</code> и <strong>НЕ триггерить</strong> клик на карточке</li>
            </ul>
        </div>
    </div>

    <div class="section">
        <h3>Какой модификатор использовать:</h3>
        <div class="modifier">
            <p><code>.stop</code></p>
        </div>
    </div>

    <div class="section">
        <h3>Ожидаемое поведение:</h3>
        <div class="expected">
            <ul>
                <li>Клик по карточке → только <code>"Открываем модалку"</code></li>
                <li>Клик по кнопке → только <code>"Добавили в избранное"</code> (без <code>"Открываем модалку"</code>)</li>
            </ul>
        </div>
    </div>
  </div>
  <div class="container">
    
    <div class="card" @click="showModal">
      <h3>Lorem</h3>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae impedit laudantium neque iste molestias in facilis dolorum quis, aspernatur sint, harum enim maxime at ducimus a nihil blanditiis illo reiciendis!</p>
      <button @click.stop="addCart">In favorite</button>
    </div>

  </div>
</template>

<style scoped>
  .card {
    background: #d3d2d2;
    max-width: 300px;
    padding: 20px;
    text-align: center;
  }
</style>