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
                      [
                        () => settingsStore.theme,
                        () => settingsStore.language,
                        () => settingsStore.fontSize,
                        () => settingsStore.notificationsEnabled
                      ],
                      ([newTheme, newLang, newFontSize, newNotifications], [oldTheme, oldLang, oldFontSize, oldNotifications]) => {
                        console.log('Настройки изменились:', {
                          theme: newTheme,
                          language: newLang,
                          fontSize: newFontSize,
                          notifications: newNotifications
                        });
                        // Ваша логика (например, сохранение в localStorage)
                      }
                    );
  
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

<style  scoped>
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