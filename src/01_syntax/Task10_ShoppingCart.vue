<script setup>
  import { reactive, computed } from 'vue'

  const cart = reactive({
    items: [
      { id: 1, name: 'Книга', price: 500, qty: 1 },
      { id: 2, name: 'Чашка', price: 300, qty: 2 }
    ]
  })

  const totalPrice = computed(() => cart.items.reduce((acc, item) => {
                                    const sumItem = item.price * item.qty
                                    acc += sumItem
                                    return acc
                                  }, 0))
  function deleteItem(id) {
    cart.items.splice(cart.items.id, 1);
  }
</script>

<template>
  <div class="container">
    <h2>📝 Задание 10: "Корзина товаров" (reactive + методы)</h2>

    <p><strong>ТЗ:</strong> Создай компонент корзины.</p>

    <ol>
      <li>
        Создай объект через <code>reactive</code>:
        <pre><code class="language-js">const cart = reactive({
      items: [
        { id: 1, name: 'Книга', price: 500, qty: 1 },
        { id: 2, name: 'Чашка', price: 300, qty: 2 }
      ]
    })</code></pre>
      </li>
      <li>Выведи список товаров в цикле <code>v-for</code>.</li>
      <li>Для каждого товара сделай кнопки "+" и "-", которые меняют <code>qty</code>.</li>
      <li>Сделай кнопку "Удалить", которая убирает товар из массива (используй <code>splice</code>).</li>
      <li>Выведи общую сумму корзины (можно через <code>computed</code> или просто в шаблоне).</li>
    </ol>

    <p><strong>🎯 Результат со стороны юзера:</strong></p>

    <blockquote>
      <p>Пользователь видит список товаров с количеством. При клике на "+" или "-" <strong>количество меняется, и общая сумма пересчитывается</strong>. При клике на "Удалить" <strong>товар исчезает из списка, а сумма уменьшается</strong>.</p>
    </blockquote>
  </div>
  <div class="container">

    <ul>

      <li v-for="item in cart.items" :key="item.id">
        <p>{{ item.name }}</p>

        <div>
          <button @click="item.qty++">+</button>
          <p>{{ item.qty }}</p>
          <button @click="item.qty--">-</button>
        </div>

        <button @click="deleteItem(item.id)">Delete</button>
      </li>

    </ul>
    <p>{{ totalPrice }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>