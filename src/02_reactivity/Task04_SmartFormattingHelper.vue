<script setup>
  import { ref, unref } from 'vue'

  function formatPrice(price) {
    const formattedPrice = unref(price)
    return `${formattedPrice} $`
  }

  const refPrice = ref(43)
  const simplePrice = 43
</script>

<template>
  <div class="container">
        <h2 style="color: #2c3e50; border-bottom: 3px solid #e74c3c; padding-bottom: 10px; margin-top: 0;">
            📋 Задание 4. "Умный хелпер форматирования"
        </h2>
        
        <div style="background-color: #e8f4f8; padding: 15px; border-left: 4px solid #e74c3c; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #2c3e50;">Контекст:</strong> Мы пишем небольшую утилиту-функцию <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">formatPrice</code> прямо внутри компонента (например, в <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">&lt;script setup&gt;</code>). Эта функция должна уметь принимать <strong>и</strong> обычное число, <strong>и</strong> <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code> с числом. И всегда возвращать отформатированную строку вида <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">"1 234 ₽"</code>.
        </div>

        <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #856404;">Проблема:</strong> Мы хотим, чтобы функция была универсальной — не заставлять вызывающего думать, <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code> у него или нет. Пусть функция сама разбирается.
        </div>

        <div style="margin: 20px 0;">
            <strong style="color: #2c3e50; font-size: 18px;">Твоё ТЗ:</strong>
            <ol style="margin: 15px 0; padding-left: 25px;">
                <li style="margin-bottom: 10px;">Напиши функцию <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">formatPrice(value)</code>, которая:
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        <li style="margin-bottom: 5px;">Принимает либо число, либо <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code> с числом.</li>
                        <li style="margin-bottom: 5px;">С помощью утилиты из пройденных <strong>автоматически</strong> достаёт значение, если это <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code>.</li>
                        <li style="margin-bottom: 5px;">Возвращает строку с отформатированным числом (разделители тысяч + знак "₽").</li>
                    </ul>
                </li>
                <li style="margin-bottom: 10px;">В шаблоне компонента протестируй её в 2 сценариях:
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        <li style="margin-bottom: 5px;">Передай обычное число: <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">formatPrice(1500)</code> → должно вывести <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">"1 500 ₽"</code>.</li>
                        <li style="margin-bottom: 5px;">Создай <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref(2500)</code> и передай его: <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">formatPrice(priceRef)</code> → должно вывести <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">"2 500 ₽"</code>.</li>
                    </ul>
                </li>
                <li style="margin-bottom: 10px;">Сделай кнопку, которая меняет значение <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code>, и убедись, что отформатированное значение в шаблоне тоже обновляется (подсказка: подумай, как правильно "засунуть" вызов функции в шаблон, чтобы она срабатывала реактивно).</li>
            </ol>
        </div>

        <div style="background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #155724;">Бонус-вопрос на засыпку:</strong> в этом задании пригодится ещё одна утилита из списка — та, что проверяет, <code style="background-color: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; color: #e74c3c;">ref</code> ли это. Подумай, где именно, хотя можно и без неё 😉.
        </div>
  </div>
  <div class="container">
    <p>{{ formatPrice(refPrice) }}</p>
    <p>{{ formatPrice(simplePrice) }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>