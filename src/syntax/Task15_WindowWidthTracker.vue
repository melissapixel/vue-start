<script setup>
  import { ref, onMounted, onUnmounted } from 'vue'

  const size = ref(window.innerWidth)

  const updateSize = () => {
    size.value = window.innerWidth
  }
  onMounted(() => {
    window.addEventListener('resize', updateSize)
  })
  onUnmounted(() => {
    window.removeEventListener('resize', updateSize)
  })

</script>

<template>
  <div class="container">
    <h2>📝 Задание 15: Трекер ширины окна</h2>

    <h3>Задача:</h3>
    <p>
      Создай компонент, который показывает текущую ширину окна браузера в пикселях.
      Когда пользователь меняет размер окна — число должно обновляться в реальном времени.
    </p>

    <h3>Подсказка:</h3>
    <ul>
      <li>
        Подписка на <code>window.addEventListener('resize', ...)</code> должна быть в каком хуке?
        <em>(Подумай: нужен ли нам реальный DOM / окно браузера?)</em>
      </li>
      <li>
        Не забудь про <code>onUnmounted</code> — удали listener через
        <code>removeEventListener</code>, иначе будут утечки.
      </li>
      <li>
        💡 <strong>Лайфхак:</strong> чтобы функция <code>removeEventListener</code> работала,
        нужно передавать <strong>ту же самую</strong> функцию, что и в
        <code>addEventListener</code>. Сохрани её в переменной.
      </li>
    </ul>

    <h3>🎯 Результат со стороны пользователя:</h3>
    <p>
      Пользователь видит число, например <code>1280px</code>. Когда он тянет за край браузера
      и меняет его размер — число мгновенно обновляется
      (<code>1275px</code>, <code>1100px</code>...). После ухода со страницы приложение
      не начинает тормозить (потому что listener удалён).
    </p>
  </div>
  <div class="container">
    <p>Size: {{ size }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>