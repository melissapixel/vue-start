<script setup>
  import { ref } from 'vue'

  import { products } from "../data/products"
  import Card from "../components/Card.vue"

  const cartArray = ref([])
  const favoriteArray = ref([])

  function addToFavorite(product) {
    favoriteArray.value.push(product)
  }
  function addToCart(product) {
    cartArray.value.push(product)
  }
</script>

<template>
  <div class="container">
    <h2>🎯 Задание 31: Несколько событий в одном компоненте</h2>
    
    <div class="section">
        <div class="section-title">Суть:</div>
        <p>Один ребенок может «кричать» по-разному. Родитель решает, на какие крики реагировать.</p>
    </div>
    
    <div class="section">
        <div class="section-title">Контекст:</div>
        <p>Делаем компонент <code>Card.vue</code> — карточку товара. У неё есть две кнопки: «В корзину» и «В избранное». Это <strong>два разных действия</strong>, значит — <strong>два разных события</strong>.</p>
    </div>
    
    <div class="section">
        <div class="section-title">Что нужно сделать:</div>
        <ol>
            <li>Создай ребенка <code>Card.vue</code> с двумя кнопками</li>
            <li>Объяви <strong>два события</strong>: <code>add-to-cart</code> и <code>add-to-favorite</code></li>
            <li>При клике на «В корзину» — отправляй <code>add-to-cart</code> с названием товара</li>
            <li>При клике на «В избранное» — отправляй <code>add-to-favorite</code> с названием товара</li>
            <li>В родителе слушай оба события. При добавлении в корзину — выводи "Товар X в корзине!", при добавлении в избранное — "Товар X в избранном!"</li>
        </ol>
    </div>
    
    <div class="goal">
        <div class="goal-title">💡 Цель:</div>
        <p>Понять, что один компонент может отправлять <strong>разные типы событий</strong>, и родитель может реагировать на них по-разному.</p>
    </div>
  </div>
  <div class="container">
    <div class="cards">
      <Card
        v-for="product in products"
        :name="product.name"
        :price="product.price"
        @add-to-favorite="addToFavorite"
        @add-to-cart="addToCart"
      />
    </div>

    <p>Items in cart: {{ cartArray }}</p>
    <p>Items in favorites: {{ favoriteArray }}</p>
  </div>
</template>

<style scoped>
  .cards {
    display: flex;
  }
</style>