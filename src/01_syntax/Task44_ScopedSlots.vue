<script setup>
  import AlertList from '@/components/AlertList.vue';
</script>

<template>
  <div class="container">
    <div style="background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #42b883; margin-top: 0; border-bottom: 2px solid #42b883; padding-bottom: 10px;">📝 Задание 44. Scoped slots</h2>
        
        <p style="color: #555; line-height: 1.6; margin-bottom: 16px;">
            <strong style="color: #333;">Контекст:</strong> Делаем компонент <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">AlertList</code>, который принимает массив сообщений и рендерит их. Но мы хотим, чтобы <strong>родитель сам решал</strong>, как выглядит каждое сообщение (иконка, цвет, стиль).
        </p>
        
        <h3 style="color: #333; margin-top: 20px;">ТЗ:</h3>
        <ul style="color: #555; line-height: 1.8; padding-left: 20px;">
            <li>Создай компонент <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">AlertList.vue</code></li>
            <li>Внутри — массив из 3-х сообщений (захардкодь данные):
                <pre style="background: #2d2d2d; color: #f8f8f2; padding: 12px; border-radius: 4px; overflow-x: auto; margin: 12px 0; font-family: 'Courier New', monospace; font-size: 14px;">[
                  { id: 1, type: 'success', text: 'Всё ок' },
                  { id: 2, type: 'warning', text: 'Внимание!' },
                  { id: 3, type: 'error', text: 'Ошибка' }
                ]</pre>
            </li>
            <li>Отрендери их через <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">v-for</code></li>
            <li>Внутри <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">v-for</code> используй <strong>scoped slot</strong>, передавая в него <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">message</code> и <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">index</code></li>
            <li>В родителе используй <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">v-slot="{ message, index }"</code> и отобрази каждое сообщение в своём стиле:
                <ul style="margin-top: 8px;">
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">success</code> → зелёный фон</li>
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">warning</code> → жёлтый фон</li>
                    <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">error</code> → красный фон</li>
                    <li>Выведи также <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">index</code> рядом с текстом</li>
                </ul>
            </li>
        </ul>
        
        <p style="background: #e8f5e9; padding: 12px; border-left: 4px solid #4caf50; margin-top: 20px; border-radius: 4px;">
            <strong>Цель:</strong> Понять, как дочерний компонент передаёт данные родителю через слот, и как родитель использует эти данные для кастомного рендера.
        </p>
    </div>
  </div>
  <div class="container">
    <AlertList v-slot="{ message, index }">
        <p :class="['message', `message--${message.type}`]">{{ index }}.{{ message.text }}</p>
    </AlertList>
  </div>
</template>

<style scoped>
.message {
  padding: 10px 20px;
  border-radius: 5px;
}
.message--success {
  background: #aef6b0;
}
.message--warning {
  background: #e0f6ae;
}
.message--error {
  background: #f6aeae;
}
</style>