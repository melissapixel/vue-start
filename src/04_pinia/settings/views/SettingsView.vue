<script setup>
  import BaseButton from '../components/ui/BaseButton.vue';
  import BaseRadioGroup from '../components/ui/BaseRadioGroup.vue';
  import BaseSelect from '../components/ui/BaseSelect.vue';
  import BaseSwitch from '../components/ui/BaseSwitch.vue';

  import { languages } from '../data/languages.js';
  import { themes } from '../data/themes.js';
  import { fonts } from '../data/fonts.js';

</script>

<template>
  <div class="block">
    <header>
      <h1 class="block__title">⚙️ Настройки приложения</h1>
    </header>
    <main>
      <BaseSelect title="🎨 Тема оформления" name="themes" :arrayOfValues="themes" />
      <BaseSelect title="🌍 Язык интерфейса" name="languages" :arrayOfValues="languages" />
      <BaseRadioGroup title="🔤 Размер шрифта" name="fonts" :arrayOfValues="fonts" />
      <BaseSwitch title="🔔 Push-уведомления "/>
    </main>
    <footer>
      <BaseButton label="[ Сбросить настройки по умолчанию ]"/>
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