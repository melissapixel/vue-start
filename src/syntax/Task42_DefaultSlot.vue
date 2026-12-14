<script setup>
  import BaseButton from '@/components/BaseButton.vue';
</script>

<template>
  <div class="container">
    <div style="background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #42b883; margin-top: 0; border-bottom: 2px solid #42b883; padding-bottom: 10px;">📝 Задание 42. Дефолтный слот + fallback</h2>
        
        <p style="color: #555; line-height: 1.6; margin-bottom: 16px;">
            <strong style="color: #333;">Контекст:</strong> Ты делаешь UI-библиотеку для своей команды. Первый компонент — универсальная кнопка-обёртка <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">BaseButton</code>.
        </p>
        
        <h3 style="color: #333; margin-top: 20px;">ТЗ:</h3>
        <ul style="color: #555; line-height: 1.8; padding-left: 20px;">
            <li>Создай компонент <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">BaseButton.vue</code></li>
            <li>Внутри — обычный <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;button&gt;</code> с классом <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">btn</code></li>
            <li>Контент кнопки должен вставляться через <strong>дефолтный слот</strong></li>
            <li>Если родитель не передал контент, покажи текст "Нажми меня" как <strong>fallback</strong></li>
            <li>В родителе используй компонент дважды:
                <ul style="margin-top: 8px;">
                    <li>Один раз с контентом (например, "Отправить")</li>
                    <li>Один раз <strong>без</strong> контента, чтобы сработал fallback</li>
                </ul>
            </li>
        </ul>
        
        <p style="background: #e8f5e9; padding: 12px; border-left: 4px solid #4caf50; margin-top: 20px; border-radius: 4px;">
            <strong>Цель:</strong> Закрепить базовый синтаксис <code style="background: #c8e6c9; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;slot&gt;</code> и fallback-контент.
        </p>
    </div>
  </div>
  <div class="container">
    <BaseButton>Click</BaseButton>
    <BaseButton></BaseButton>
  </div>

</template>

<style scoped>

</style>