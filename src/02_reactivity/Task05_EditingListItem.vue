<script setup>  
  import { computed } from 'vue'

  import { cart } from "../data/cart"
  import CartItem from "./components/CartItem.vue";

  const totalCost = computed(() => {
    return cart.reduce((acc, el) => acc + el.price * el.quantity, 0);
  });
</script>

<template>
  <div class="container">
    <h2 style="margin: 0 0 18px 0; font-size: 22px; color: #2c3e50;">
      📋 Задание 5. "Редактирование элемента списка"
    </h2>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #3498db;">Контекст</h3>
    <p style="margin: 0 0 16px 0;">
      У нас есть корзина товаров — массив объектов:
    </p>
    <pre style="background: #2d3748; color: #e2e8f0; padding: 14px 18px; border-radius: 8px; font-size: 13px; overflow-x: auto; margin: 0 0 18px 0;"><code>[
  { id: 1, name: 'Хлеб',  price: 50,  quantity: 2 },
  { id: 2, name: 'Молоко', price: 80,  quantity: 1 },
  { id: 3, name: 'Сыр',   price: 300, quantity: 1 }
]</code></pre>
    <p style="margin: 0 0 18px 0;">
      Мы хотим вынести строку товара в отдельный дочерний компонент <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">CartItem.vue</code>, чтобы он умел редактировать <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">quantity</code> (кнопки "+"/"-") и <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code> (input).
    </p>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #e74c3c;">Проблема</h3>
    <p style="margin: 0 0 18px 0;">
      Если просто передать <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">item</code> как prop и деструктуризировать внутри — реактивность на <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">quantity</code> и <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code> сломается. А передавать весь массив в каждый дочерний компонент — бред.
    </p>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #27ae60;">Твоё ТЗ</h3>
    <ol style="margin: 0 0 18px 0; padding-left: 22px;">
      <li style="margin-bottom: 6px;">В родителе сделай <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">reactive</code> массив товаров.</li>
      <li style="margin-bottom: 6px;">В цикле <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">v-for</code> рендер <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">CartItem</code>, передавая в него <strong>только нужные поля</strong> конкретного товара (<code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">name</code>, <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code>, <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">quantity</code>) так, чтобы они оставались реактивными и связанными с оригинальным объектом в массиве.</li>
      <li style="margin-bottom: 6px;">
        В <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">CartItem</code> должны быть:
        <ul style="margin: 6px 0 0 0; padding-left: 20px;">
          <li>Кнопки "+"/"-" для изменения <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">quantity</code> (минимум 1).</li>
          <li>Input для редактирования <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code>.</li>
        </ul>
      </li>
      <li style="margin-bottom: 0;">В родителе выведи <strong>общую сумму корзины</strong> — она должна автоматически пересчитываться при изменении <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">quantity</code> или <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code> в любом товаре.</li>
    </ol>

    <div style="background: #fff8e1; border-left: 3px solid #f39c12; padding: 10px 14px; border-radius: 6px; font-size: 14px;">
      💡 <strong>Подсказка:</strong> тут пригодится утилита, которая работает с <strong>одним</strong> свойством. И подумай, как её применить к элементу массива. 😉
    </div>
  </div>
  <div class="container">
    <div class="cartBlock">
      <div class="cart__header"><h3>🛒 Ваша корзина</h3></div>
      <ul class="cart__body">
        <CartItem v-for="cartItem in cart" 
          :name="cartItem.name"
          v-model:price="cartItem.price"
          v-model:quantity="cartItem.quantity"
        />
      </ul>
      <div class="cart_footer"><p>💰 Итого: {{ totalCost }}</p></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>