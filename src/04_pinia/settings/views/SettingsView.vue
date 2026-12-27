<script setup>
  import { watch } from 'vue';

  import BaseButton from '../components/ui/BaseButton.vue';
  import BaseRadioGroup from '../components/ui/BaseRadioGroup.vue';
  import BaseSelect from '../components/ui/BaseSelect.vue';
  import BaseSwitch from '../components/ui/BaseSwitch.vue';

  import { languages } from '../data/languages.js';
  import { themes } from '../data/themes.js';
  import { fonts } from '../data/fonts.js';


  import { useSettingsStore } from '../stores/useSettingsStore.js';
  const settingsStore = useSettingsStore()


  watch(
    () => settingsStore.theme,
    (newTheme) => {
      if (newTheme === 'dark') {
        document.body.classList.add('dark')
      } else {
        document.body.classList.remove('dark')
      }
    },
    { immediate: true }
  )

  watch(
    () => settingsStore.fontSize,
    (newSize) => {
      // Удаляем старые классы font-small, font-medium, font-large
      document.body.classList.remove('font-small', 'font-medium', 'font-large')
      // Добавляем новый
      document.body.classList.add(`font-${newSize}`)
    },
    { immediate: true }
  )
  
</script>

<template>
  <div class="block">
    <header>
      <h1 class="block__title">⚙️ Настройки приложения</h1>
    </header>
    <main>
      <BaseSelect title="🎨 Тема оформления" name="themes" :arrayOfValues="themes" v-model="settingsStore.theme" />
      <BaseSelect title="🌍 Язык интерфейса" name="languages" :arrayOfValues="languages" v-model="settingsStore.language" />
      <BaseRadioGroup title="🔤 Размер шрифта" name="fonts" :arrayOfValues="fonts" v-model="settingsStore.fontSize"/>
      <BaseSwitch title="🔔 Push-уведомления " v-model="settingsStore.notificationsEnabled" />
    </main>
    <footer>
      <BaseButton label="[ Сбросить настройки по умолчанию ]" @click="settingsStore.resetToDefaults"/>
    </footer>
  </div>
</template>

<style>
  body.dark {
    background-color: #1a1a1a;
    color: #ffffff;
  }
  body.font-small {
    font-size: 14px;
  }
  body.font-medium {
    font-size: 16px;
  }
  body.font-large {
    font-size: 19px;
  }
  .block {
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 40%;
    main {
      display: flex;
      flex-direction: column;
      gap: 40px;
      margin-bottom: 40px;
    }
  }
</style>