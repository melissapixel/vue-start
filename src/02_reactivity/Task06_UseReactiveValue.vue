<script setup>
  import { ref, isRef, reactive } from 'vue'
  import { useReactiveValue } from '../utils/useReactiveValue'

  const value1 = 43
  const value2 = ref("String")
  const value3 = reactive({
    count: 0,
    user: {
      name: 'Mel'
    }
  })
</script>

<template>
  <div class="container">
    <h2 style="margin: 0 0 18px 0; font-size: 22px; color: #2c3e50;">
      📋 Задание 6. "Своя умная утилита useReactiveValue"
    </h2>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #3498db;">Контекст</h3>
    <p style="margin: 0 0 18px 0;">
      Мы пишем свою мини-утилиту (функцию) <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">useReactiveValue(input)</code>. Она должна принимать <strong>что угодно</strong>: <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code>, <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">reactive</code> объект, обычное значение (число/строку) — и <strong>всегда возвращать <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code></strong> с этим значением.
    </p>
    <p style="margin: 0 0 18px 0;">
      <strong>Зачем это нужно в реальности:</strong> представь, ты пишешь composable или компонент, который принимает prop. Пользователь может передать туда и просто число, и <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code>. Тебе нужно унифицировать это, чтобы внутри всегда работать с <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code>.
    </p>

    <h3 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px; color: #27ae60;">Твоё ТЗ</h3>
    <ol style="margin: 0 0 18px 0; padding-left: 22px;">
      <li style="margin-bottom: 6px;">
        Напиши функцию <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">useReactiveValue(input)</code>, которая:
        <ul style="margin: 6px 0 0 0; padding-left: 20px;">
          <li>Если <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">input</code> уже <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> → вернуть его как есть.</li>
          <li>Если <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">input</code> — обычное значение → обернуть в <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> и вернуть.</li>
          <li>(Бонус) Если <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">input</code> — <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">reactive</code> объект → тоже как-то разумно обработать (подумай, что тут логично).</li>
        </ul>
      </li>
      <li style="margin-bottom: 6px;">Используй <strong>только</strong> утилиты из пройденного списка (<code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">isRef</code>, <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">unref</code>, <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> и т.д.) — никаких <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">if (typeof ... === 'object')</code> и прочего.</li>
      <li style="margin-bottom: 6px;">
        Протестируй её в компоненте:
        <ul style="margin: 6px 0 0 0; padding-left: 20px;">
          <li>Передай обычное число → получи <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code>, изменение <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">.value</code> должно обновлять шаблон.</li>
          <li>Передай существующий <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> → функция должна вернуть <strong>тот же самый</strong> <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code> (проверь через <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">===</code>).</li>
        </ul>
      </li>
      <li style="margin-bottom: 0;">Сделай кнопку, которая меняет значение — и убедись, что всё реактивно.</li>
    </ol>

    <div style="background: #fff8e1; border-left: 3px solid #f39c12; padding: 10px 14px; border-radius: 6px; font-size: 14px;">
      💡 <strong>На что обратить внимание:</strong> ключевое тут — не создавать лишний <code style="background: #f4f6f8; padding: 2px 6px; border-radius: 4px; font-size: 14px;">ref</code>, если он уже есть. Иначе потеряешь связь с источником.
    </div>
  </div>
  <div class="container">
    <p>{{ isRef(useReactiveValue(value1)) }}</p>
    <p>{{ isRef(useReactiveValue(value2)) }}</p>
    <p>{{ isRef(useReactiveValue(value3)) }}</p>
  </div>
</template>

<style  scoped>

</style>