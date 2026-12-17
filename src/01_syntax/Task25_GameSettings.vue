<script setup>
  import { reactive } from 'vue'

  const setting = reactive(
    {
      sound: {
        volume: 50,       // число от 0 до 100
        enabled: true     // булево
      },
      graphics: {
        quality: 'medium', // 'low' | 'medium' | 'high'
        fullscreen: false  // булево
      }
    }
  )
</script>

<template>
  <div class="container">
    <h2>🎮 Задание 25: Настройки игры (глубокая реактивность)</h2>
        
        <div class="legend">
            <strong>Легенда:</strong><br>
            У нас есть игровое меню настроек. Настройки — это вложенный объект: есть группа "Звук" (громкость, включён ли звук) и группа "Графика" (качество, полноэкранный режим). Мы хотим менять отдельные вложенные поля, и чтобы Vue это отслеживал.
        </div>
        
        <h3>Что нужно сделать:</h3>
        
        <ol>
            <li>
                Создай реактивный объект <code>settings</code> с помощью <code>reactive()</code>:
                <pre><code>{
                  sound: {
                    volume: 50,       // число от 0 до 100
                    enabled: true     // булево
                  },
                  graphics: {
                    quality: 'medium', // 'low' | 'medium' | 'high'
                    fullscreen: false  // булево
                  }
                }</code></pre>
            </li>
            
            <li>
                В шаблоне:
                <ul>
                    <li>Слайдер (range input) для громкости</li>
                    <li>Чекбокс "Включить звук"</li>
                    <li>Select для качества графики</li>
                    <li>Чекбокс "Полноэкранный режим"</li>
                </ul>
            </li>
            
            <li>
                Добавь кнопку "Сбросить звук", которая устанавливает <code>volume = 50</code> и <code>enabled = true</code> 
                <span class="highlight">(но НЕ переприсваивает весь объект sound!)</span>
            </li>
            
            <li>
                Выведи текущие настройки как JSON
            </li>
        </ol>
        
        <div class="goal">
            <strong>Цель задания:</strong> увидеть главную суперсилу <code>reactive</code> — <strong>глубокую реактивность</strong>. 
            Вложенные объекты автоматически становятся реактивными, и ты можешь менять <code>settings.sound.volume</code> 
            напрямую без всяких танцев с бубном.
        </div>
  </div>
  <div class="container">
    <h3>Setting of play</h3>

    <div class="soundBlock">
      <label for="volume">Volume:</label>
      <input type="range" id="volume" name="volume" min="0" max="100" step="10" v-model="setting.sound.volume">
      <label>
        <input type="checkbox" name="agree" checked="setting.sound.enabled" v-model="setting.sound.enabled">Включить звук
      </label>
    </div>

    <div class="graphicsBlock">
      <label for="quality">Quality:</label>
      <select name="quality" id="quality" v-model="setting.graphics.quality">
        <option value="medium">medium</option>
        <option value="low">low</option>
        <option value="high">high</option>
      </select>
      <label>
        <input type="checkbox" name="fullscreen" checked="setting.graphics.fullscreen" v-model="setting.graphics.fullscreen">Полноэкранный режим  
      </label>
    </div>

    <button @click="setting.sound.volume = 50; setting.sound.enabled=true">🔄 Сбросить звук</button>

    <p>Setting in json: {{ JSON.stringify(setting) }}</p>

  </div>
</template>

<style scoped>
  .soundBlock, .graphicsBlock {
    display: flex;
    flex-direction: column;
  }
</style>