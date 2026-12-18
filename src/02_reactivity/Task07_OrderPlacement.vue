<script setup>
  import { reactive, computed } from 'vue'

  import AddressForm from './components/AddressForm.vue';
  import DiscountBadge from './components/DiscountBadge.vue';

  const order = reactive({
    customer: {
      name: 'Анна',
      address: {
        city: 'Питер',
        street: 'Невский',
        building: 28
      }
    },
    items: [
      { title: 'Ноутбук', price: 80000 },
      { title: 'Мышка', price: 1500 }
    ],
    discount: 10
  })

  const subtotal = computed(() => {
    return order.items.reduce((sum, item) => sum + Number(item.price), 0)
  })
  const discountAmount = computed(() => {
    const discountAmount = (subtotal.value * order.discount) / 100
    const total = subtotal.value - discountAmount
    
    return Math.max(0, total).toFixed(2)
  })
</script>

<template>
  <div class="container">
    <h2 style="margin: 0 0 18px 0; font-size: 22px; color: #2c3e50;">
      📋 Задание 7. "Вложенная реактивность + форматтер"
    </h2>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #3498db;">Контекст</h3>
    <p style="margin: 0 0 16px 0;">
      У нас есть сложный реактивный объект заказа:
    </p>
    <pre style="background: #2d3748; color: #e2e8f0; padding: 14px 18px; border-radius: 8px; font-size: 13px; overflow-x: auto; margin: 0 0 18px 0;"><code>{
  customer: {
    name: 'Анна',
    address: {
      city: 'Питер',
      street: 'Невский',
      building: 28
    }
  },
  items: [
    { title: 'Ноутбук', price: 80000 },
    { title: 'Мышка',   price: 1500 }
  ],
  discount: 10
}</code></pre>
    <p style="margin: 0 0 18px 0;">Мы хотим:</p>
    <ul style="margin: 0 0 18px 0; padding-left: 22px;">
      <li style="margin-bottom: 4px;">В одном дочернем компоненте <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">AddressForm.vue</code> редактировать <strong>только</strong> город (<code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">city</code>).</li>
      <li style="margin-bottom: 4px;">В другом <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">DiscountBadge.vue</code> показывать скидку и уметь её менять.</li>
      <li style="margin-bottom: 0;">В родителе считать <strong>итоговую сумму</strong> заказа с учётом скидки.</li>
    </ul>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #e74c3c;">Проблема</h3>
    <p style="margin: 0 0 18px 0;">
      <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">city</code> — это <strong>вложенное</strong> свойство (<code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">order.customer.address.city</code>). Просто <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">toRef(order, 'city')</code> не сработает — такого ключа на верхнем уровне нет. А передавать весь <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">order</code> в дочерние компоненты — плохая практика.
    </p>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #27ae60;">Твоё ТЗ</h3>
    <ol style="margin: 0 0 18px 0; padding-left: 22px;">
      <li style="margin-bottom: 6px;">В родителе создай <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">reactive</code> объект заказа.</li>
      <li style="margin-bottom: 6px;">С помощью комбинации утилит вытащи <strong>реактивный <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code></strong> для <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">city</code> и передай в <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">AddressForm</code>.</li>
      <li style="margin-bottom: 6px;">Аналогично вытащи реактивный <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> для <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">discount</code> и передай в <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">DiscountBadge</code>.</li>
      <li style="margin-bottom: 6px;">В <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">AddressForm</code> — input для города, изменение должно отражаться в родителе.</li>
      <li style="margin-bottom: 6px;">В <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">DiscountBadge</code> — input для скидки (в процентах), изменение должно пересчитывать итог.</li>
      <li style="margin-bottom: 0;">В родителе выведи итоговую сумму: <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">сумма(items) * (1 - discount/100)</code>. Она должна быть реактивной.</li>
    </ol>

    <div style="background: #e8f5e9; border-left: 3px solid #27ae60; padding: 10px 14px; border-radius: 6px; font-size: 14px;">
      🎁 <strong>Бонус-вопрос:</strong> а что если нам нужно будет передать в ещё одну утилиту <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">formatPrice</code> (из задания 3) значение <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">price</code> первого товара? Как это сделать, сохранив реактивность? Подумай, это хорошая проверка понимания.
    </div>
  </div>
  <div class="container">
    <div class="blockOrder">
      <div class="order__header">
        <h3>🛒 Оформление заказа</h3>
      </div>
      <div class="order_body">
        <p>👤 Покупатель: {{ order.customer.name }}</p>
        <h3>📍 Адрес доставки:  </h3>
        <AddressForm 
          :city="order.customer.address.city"
          v-model:street="order.customer.address.street"
          v-model:building="order.customer.address.building" 
        />
      </div>
      <div class="order_data">
        <h3>📦 Товары в заказе: </h3>
        <div v-for="item in order.items"">
          <p>{{ item.title }} -- {{ item.price }} p</p>
        </div>
      </div>
      <div class="order__discount">
        <DiscountBadge 
          v-model:discount="order.discount"
        />
      </div>
      <div class="order_footer">
        <h3>💳 Итого к оплате: {{ discountAmount }}</h3>
      </div>
    </div>

    <p>{{ order }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>