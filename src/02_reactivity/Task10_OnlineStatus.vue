<script setup>
  import { useOnlineStatus } from './composables/useOnlineStatus';
  const status = useOnlineStatus()
</script>

<template>
  <div class="container">
            <div style="display: flex; align-items: center; margin-bottom: 20px;">
                <span style="font-size: 32px; margin-right: 12px;">🎯</span>
                <h2 style="margin: 0; color: #2d3748; font-size: 28px; font-weight: 700;">Задание 10: useOnlineStatus</h2>
            </div>
            
            <div style="background: #f7fafc; border-left: 4px solid #667eea; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 0; color: #4a5568; font-size: 16px; line-height: 1.6;">
                    <strong style="color: #2d3748;">Суть:</strong> Композабл, который отслеживает, есть ли у пользователя интернет.
                </p>
            </div>

            <h3 style="color: #2d3748; font-size: 20px; margin-bottom: 16px; font-weight: 600;">ТЗ на composable <code style="background: #edf2f7; padding: 2px 8px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">useOnlineStatus()</code>:</h3>
            <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #4a5568; line-height: 1.8;">
                <li style="margin-bottom: 8px;">При вызове создает <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">ref</code> с начальным значением <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">navigator.onLine</code></li>
                <li style="margin-bottom: 8px;">Подписывается на события <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">online</code> и <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">offline</code> на <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">window</code></li>
                <li style="margin-bottom: 8px;">При событии <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">online</code> — ставит <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">true</code>, при <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">offline</code> — <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">false</code></li>
                <li style="margin-bottom: 8px;">При размонтировании — <strong style="color: #e53e3e;">отписывается</strong> от обоих событий</li>
                <li style="margin-bottom: 8px;">Возвращает:
                    <ul style="margin-top: 8px; padding-left: 20px;">
                        <li><code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">isOnline</code> — реактивный ref</li>
                    </ul>
                </li>
            </ul>

            <h3 style="color: #2d3748; font-size: 20px; margin-bottom: 16px; font-weight: 600;">ТЗ на компонент-родитель <code style="background: #edf2f7; padding: 2px 8px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">ParentStatus.vue</code>:</h3>
            <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #4a5568; line-height: 1.8;">
                <li style="margin-bottom: 8px;">Использует <code style="background: #edf2f7; padding: 2px 6px; border-radius: 4px; color: #667eea; font-family: 'Courier New', monospace;">useOnlineStatus()</code></li>
                <li style="margin-bottom: 8px;">Показывает статус: "🟢 В сети" или "🔴 Нет связи"</li>
                <li style="margin-bottom: 8px;">Опционально: меняет цвет фона/текста в зависимости от статуса</li>
            </ul>

            <div style="background: #fffaf0; border-left: 4px solid #f6ad55; padding: 16px; border-radius: 8px;">
                <p style="margin: 0; color: #744210; font-size: 15px; line-height: 1.6;">
                    <strong>💡 Подсказка:</strong>
                </p>
                <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #744210; line-height: 1.8;">
                    <li>Здесь два разных события, значит — <strong>два разных обработчика</strong>. Сохрани их в переменные, чтобы потом удалить через <code style="background: #feebc8; padding: 2px 6px; border-radius: 4px; font-family: 'Courier New', monospace;">removeEventListener</code></li>
                    <li><code style="background: #feebc8; padding: 2px 6px; border-radius: 4px; font-family: 'Courier New', monospace;">navigator.onLine</code> — это свойство браузера, оно синхронное, читай его сразу при вызове композабла</li>
                    <li>Чтобы протестить "оффлайн" режим — в DevTools есть вкладка Network → throttle: "Offline"</li>
                </ul>
            </div>
  </div>
  <div class="container">
    <p>U {{ status === true ? "Online" : "Offline" }}</p>
  </div>
</template>

<style lang="scss" scoped>

</style>