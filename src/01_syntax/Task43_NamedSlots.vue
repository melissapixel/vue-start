<script setup>
  import ProductCard from '@/components/ProductCard.vue';
</script>

<template>
  <div class="container">
    <div style="background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #42b883; margin-top: 0; border-bottom: 2px solid #42b883; padding-bottom: 10px;">📝 Задание 43. Именованные слоты</h2>
        
        <p style="color: #555; line-height: 1.6; margin-bottom: 16px;">
            <strong style="color: #333;">Контекст:</strong> Теперь делаем компонент карточки товара <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ProductCard</code>. У карточки есть три зоны: шапка (название), тело (описание) и подвал (цена + кнопка).
        </p>
        
        <h3 style="color: #333; margin-top: 20px;">ТЗ:</h3>
        <ul style="color: #555; line-height: 1.8; padding-left: 20px;">
            <li>Создай компонент <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ProductCard.vue</code> с тремя <strong>именованными слотами</strong>: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">header</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">body</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">footer</code></li>
            <li>Оберни каждый слот в <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;div&gt;</code> с соответствующим классом (<code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">card-header</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">card-body</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">card-footer</code>)</li>
            <li>В родителе используй компонент и заполни все три слота:
                <ul style="margin-top: 8px;">
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">header</code> → название товара (например, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;h3&gt;Ноутбук&lt;/h3&gt;</code>)</li>
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">body</code> → описание (например, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;p&gt;Мощный и лёгкий&lt;/p&gt;</code>)</li>
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">footer</code> → цена и кнопка (например, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;span&gt;99 990 ₽&lt;/span&gt; &lt;button&gt;Купить&lt;/button&gt;</code>)</li>
                </ul>
            </li>
            <li>Используй синтаксис <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">#header</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">#body</code>, <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">#footer</code></li>
        </ul>
        
        <p style="background: #e8f5e9; padding: 12px; border-left: 4px solid #4caf50; margin-top: 20px; border-radius: 4px;">
            <strong>Цель:</strong> Научиться работать с несколькими слотами и сокращённым синтаксисом <code style="background: #c8e6c9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">#name</code>.
        </p>
    </div>
  </div>
  <div class="container">
    <ProductCard>
      <template #header>
        <h3>Ноутбук</h3>
      </template>
      <template #body>
        <p>Мощный и лёгкий</p>
      </template>
      <template #footer>
        <span>99 990 ₽</span>
        <button>Купить</button>
      </template>
    </ProductCard>
  </div>
</template>

<style scoped>

</style>