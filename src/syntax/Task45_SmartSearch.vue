<script setup>
  import { ref, onMounted } from 'vue'

  const myInputRef = ref(null)
  const isButtonShow = ref(false)

  // Автоматический фокус при монтировании 
  onMounted(() => {
    myInputRef.value.focus() 
  })

  function addReset() {
    if (myInputRef.value.value.length > 0) {
      isButtonShow.value = true
      return
    }
    isButtonShow.value = false
  }

  function doReset() {
    myInputRef.value.value = ""
    myInputRef.value.focus()
  }
</script>

<template>
  <div class="container">
        <div style="background: white; border-radius: 16px; padding: 30px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
            
            <h2 style="margin: 0 0 20px 0; color: #2d3748; font-size: 24px; border-bottom: 3px solid #667eea; padding-bottom: 12px;">
                📝 Задание 45: "Умный поиск"
            </h2>

            <div style="background: #f7fafc; border-left: 4px solid #667eea; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                <strong style="color: #2d3748; display: block; margin-bottom: 8px;">📋 ТЗ:</strong>
                <p style="margin: 0; color: #4a5568; line-height: 1.6;">
                    Создай компонент с полем поиска и кнопкой "Очистить".
                </p>
            </div>

            <div style="margin-bottom: 20px;">
                <strong style="color: #2d3748; display: block; margin-bottom: 12px; font-size: 16px;">
                    👤 Опыт пользователя:
                </strong>
                <ol style="margin: 0; padding-left: 20px; color: #4a5568; line-height: 1.8;">
                    <li>Пользователь открывает страницу — курсор <strong>автоматически</strong> стоит в поле поиска (ему не нужно кликать, чтобы начать печатать).</li>
                    <li>Пользователь вводит текст, появляется кнопка "Очистить" (крестик справа от инпута).</li>
                    <li>Пользователь нажимает "Очистить" — текст стирается, и курсор <strong>снова автоматически</strong> возвращается в поле поиска.</li>
                </ol>
            </div>

            <div style="background: #edf2f7; border-radius: 8px; padding: 16px;">
                <strong style="color: #2d3748; display: block; margin-bottom: 12px; font-size: 16px;">
                    🛠 Что нужно сделать:
                </strong>
                <ul style="margin: 0; padding-left: 20px; color: #4a5568; line-height: 1.8;">
                    <li>Использовать template ref для доступа к DOM-элементу <code style="background: #fff; padding: 2px 6px; border-radius: 4px; font-size: 14px;">&lt;input&gt;</code></li>
                    <li>Автоматический фокус при монтировании компонента (подсказка: lifecycle hook)</li>
                    <li>Автоматический фокус после очистки</li>
                </ul>
            </div>
        </div>
  </div>
  <div class="container">
    <input ref="myInputRef" @input="addReset" type="search" id="site-search" name="q" placeholder="Enter keywords..." />
    <button v-if="isButtonShow" @click="doReset">x</button>
  </div>
</template>

<style lang="scss" scoped>

</style>