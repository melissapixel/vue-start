<script setup>
  import { useCurrentTime } from './composables/useCurrentTime';
  const { time } = useCurrentTime()
</script>

<template>
  <div class="container">
            <div style="display: flex; align-items: center; margin-bottom: 20px;">
                <span style="font-size: 32px; margin-right: 12px;">🎯</span>
                <h2 style="margin: 0; color: #2d3748; font-size: 28px; font-weight: 700;">Задание 9: useCurrentTime</h2>
            </div>
            
            <div style="background: #f7fafc; border-left: 4px solid #667eea; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 0; color: #4a5568; font-size: 16px; line-height: 1.6;">
                    <strong style="color: #2d3748;">Суть:</strong> Композабл, который возвращает текущее время и обновляет его каждую секунду.
                </p>
            </div>

            <h3 style="color: #2d3748; font-size: 20px; margin-bottom: 16px; font-weight: 600;">ТЗ на composable <code style="background: #edf2f7; padding: 2px 8px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">useCurrentTime()</code>:</h3>
            <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #4a5568; line-height: 1.8;">
                <li style="margin-bottom: 8px;">При вызове создает <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">ref</code> с текущим временем (объект <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">Date</code> или отформатированная строка — на твой выбор)</li>
                <li style="margin-bottom: 8px;">Запускает <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">setInterval</code>, который каждую секунду обновляет значение</li>
                <li style="margin-bottom: 8px;">При размонтировании — <strong style="color: #e53e3e;">обязательно</strong> очищает интервал через <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">onUnmounted</code></li>
                <li style="margin-bottom: 8px;">Возвращает:
                    <ul style="margin-top: 8px; padding-left: 20px;">
                        <li><code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">time</code> — реактивный ref с текущим временем</li>
                    </ul>
                </li>
            </ul>

            <h3 style="color: #2d3748; font-size: 20px; margin-bottom: 16px; font-weight: 600;">ТЗ на компонент-родитель <code style="background: #edf2f7; padding: 2px 8px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">ParentClock.vue</code>:</h3>
            <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #4a5568; line-height: 1.8;">
                <li style="margin-bottom: 8px;">Использует <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">useCurrentTime()</code></li>
                <li style="margin-bottom: 8px;">Показывает время в шаблоне (должно тикать в реальном времени)</li>
                <li style="margin-bottom: 8px;">Опционально: форматирует время в читаемый вид (часы:минуты:секунды)</li>
            </ul>

            <div style="background: #fffaf0; border-left: 4px solid #f6ad55; padding: 16px; border-radius: 8px;">
                <p style="margin: 0; color: #744210; font-size: 15px; line-height: 1.6;">
                    <strong>💡 Подсказка:</strong>
                </p>
                <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #744210; line-height: 1.8;">
                    <li>ID интервала храни в обычной переменной (не реактивной — зачем она в шаблоне?)</li>
                    <li>Обработчик для <code style="background: #feebc8; padding: 2px 6px; border-radius: 4px; font-family: 'Courier New', monospace;">setInterval</code> тоже сохрани в переменную — пригодится для <code style="background: #feebc8; padding: 2px 6px; border-radius: 4px; font-family: 'Courier New', monospace;">clearInterval</code></li>
                    <li>Первый раз время установи сразу, не жди первой секунды</li>
                </ul>
            </div>
  </div>
  <div class="container">
    <p>{{ time }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>