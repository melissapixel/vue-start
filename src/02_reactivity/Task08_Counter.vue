<script setup>
  import { useCounter } from './composables/useCounter';

  const { count, increment, decrement, reset } = useCounter(0, 1)
</script>

<template>
  <div class="container">
    <h2 style="margin-top: 0; color: #4f46e5; font-size: 24px; border-bottom: 2px solid #eef2ff; padding-bottom: 10px;">
      🎯 Задание 8: <code style="background: #eef2ff; padding: 2px 8px; border-radius: 4px; color: #4f46e5;">useCounter</code>
    </h2>

    <p style="font-size: 16px;">
      <strong style="color: #1e293b;">Суть:</strong> Композабл-счетчик с настраиваемым шагом и границами.
    </p>

    <h3 style="color: #1e293b; font-size: 18px; margin-top: 20px;">📋 ТЗ:</h3>
    <ul style="padding-left: 20px;">
      <li style="margin-bottom: 8px;">Создать функцию <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #c026d3;">useCounter(initialValue, step, options)</code></li>
      <li style="margin-bottom: 8px;">
        Параметры:
        <ul style="padding-left: 20px; margin-top: 6px;">
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">initialValue</code> — начальное значение (число)</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">step</code> — шаг изменения (число)</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">options</code> — опциональный объект с <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">{ min, max }</code> (границы, необязательно)</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">
        Возвращать:
        <ul style="padding-left: 20px; margin-top: 6px;">
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">count</code> — реактивный ref с текущим значением</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">increment()</code> — увеличивает на step</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">decrement()</code> — уменьшает на step</li>
          <li><code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">reset()</code> — сбрасывает к initialValue</li>
        </ul>
      </li>
      <li style="margin-bottom: 8px;">Если заданы <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">min</code>/<code style="background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">max</code> — не позволять счетчику выйти за их пределы</li>
    </ul>

    <h3 style="color: #1e293b; font-size: 18px; margin-top: 20px;">💻 Пример использования в компоненте:</h3>
    <pre style="background: #1e293b; color: #e2e8f0; padding: 16px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 13px; line-height: 1.5;"><code>&lt;script setup&gt;
import { useCounter } from '@/composables/useCounter.js'

const { count, increment, decrement, reset } = useCounter(10, 2, { min: 0, max: 100 })
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Счетчик: { count }&lt;/p&gt;
    &lt;button @click="decrement"&gt;-&lt;/button&gt;
    &lt;button @click="reset"&gt;Сброс&lt;/button&gt;
    &lt;button @click="increment"&gt;+&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>

    <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; border-radius: 6px; margin-top: 20px;">
      <strong style="color: #92400e;">💡 Подсказка от сеньора:</strong>
      <span style="color: #78350f;"> В <code style="background: #fde68a; padding: 1px 4px; border-radius: 3px; font-family: 'Courier New', monospace;">increment()</code> и <code style="background: #fde68a; padding: 1px 4px; border-radius: 3px; font-family: 'Courier New', monospace;">decrement()</code> проверяй границы перед изменением. Если <code style="background: #fde68a; padding: 1px 4px; border-radius: 3px; font-family: 'Courier New', monospace;">max</code> задан и <code style="background: #fde68a; padding: 1px 4px; border-radius: 3px; font-family: 'Courier New', monospace;">count + step > max</code>, то не увеличивай (или установи в max).</span>
    </div>
  </div>
  <div class="container">
    <button @click="increment">+</button>
    <p>{{ count }}</p>
    <button @click="decrement">-</button>
    <button @click="reset">Reset</button>
  </div>
</template>

<style lang="scss" scoped>

</style>