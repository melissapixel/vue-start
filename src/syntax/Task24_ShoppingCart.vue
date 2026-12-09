<script setup>
  import { products } from "../data/products"
  import { reactive, computed } from 'vue'

  const cart = reactive([]);


  function addToCart(id) {
    const product = products.find((product) => product.id === id);
    cart.push(product)
    console.log(cart)
  }

  function removeFromCart(index) {
    if (index !== -1) {
      cart.splice(index, 1);
    }
  }

  const totalSum = computed(() => {
    return cart.reduce((sum, item) => sum + item.price, 0)
  })
</script>

<template>
  <div class="container">
    <h2>🛒 Задание 24: Корзина товаров</h2>

    <h3>Легенда:</h3>
    <p>
      Интернет-магазин. Корзина — это массив объектов, где каждый объект — это товар с
      <code>id</code>, <code>name</code> и <code>price</code>. Мы хотим иметь возможность
      добавлять товары в корзину, удалять их по <code>id</code> и видеть общую сумму.
    </p>

    <h3>Что нужно сделать:</h3>
    <ol>
      <li>Создай реактивный массив <code>cart</code> с помощью <code>reactive()</code>. Изначально он пустой.</li>
      <li>Добавь метод <code>addToCart(product)</code>, который добавляет товар в массив.</li>
      <li>
        Добавь метод <code>removeFromCart(id)</code>, который удаляет товар по <code>id</code>
        (используй <code>splice</code> или <code>filter</code> — но помни про ловушки <code>reactive</code>!).
      </li>
      <li>
        Сделай <code>computed</code> свойство <code>totalPrice</code>, которое считает сумму цен всех товаров в корзине.
      </li>
      <li>
        В шаблоне:
        <ol>
          <li>Кнопка "Добавить iPhone" (и ещё пара товаров для теста)</li>
          <li>Список товаров из корзины с кнопкой "Удалить" у каждого</li>
          <li>Отображение <code>totalPrice</code></li>
        </ol>
      </li>
    </ol>

    <blockquote class="goal">
      <strong>Цель задания:</strong> понять, что <code>reactive</code> отлично работает с массивами
      и их методами (<code>push</code>, <code>splice</code>), потому что Vue перехватывает их через Proxy.
    </blockquote>
  </div>
  <div class="container">
    
    <div class="productsBlock">
      <h3>Add product to cart</h3>
      <button v-for="product in products" :key="product.id" @click="addToCart(product.id)">{{ product.name }}</button>
    </div>

    <hr>

    <div class="cartBlock">
      <h3>Ur cart</h3>
      <ul>
        <li v-for="(product, index) in cart">
          <p>{{ product.name }} — {{ product.price }}</p>
          <button @click="removeFromCart(index)">❌</button>
        </li>
      </ul>
      <p>Total sum of cart: {{ totalSum }}</p>
    </div>

  </div>
</template>

<style scoped>
  hr {
    border: none;
    margin: 24px 0;
  }
  .productsBlock {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .cartBlock {
    ul {
      li {
        display: flex;
      }
    }
  }
</style>