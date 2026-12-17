<script setup>
  import Task1 from './01_syntax/Task01_CardUser.vue'
  import Task2 from './01_syntax/Task02_Counter.vue'
  import Task3 from './01_syntax/Task03_MiniListProducts.vue'
  import Task4 from './01_syntax/Task04_DynamicStyles.vue'
  import Task5 from './01_syntax/Task05_ShowDesc.vue'
  import Task6 from './01_syntax/Task06_MiniListHobbies.vue'
  import Task7 from './01_syntax/Task07_Greeting.vue'
  import Task8 from './01_syntax/Task08_CoffeeCalculator.vue'
  import Task9 from './01_syntax/Task09_UserProfile.vue'
  import Task10 from './01_syntax/Task10_ShoppingCart.vue'
  import Task11 from './01_syntax/Task11_CounterHistory.vue'
  import Task12 from './01_syntax/Task12_AutosaveToLocalStorage.vue'
  import Task13 from './01_syntax/Task13_PromocodeVerification.vue'
  import Task14 from './01_syntax/Task14_ComponentLifetimeStopwatch.vue'
  import Task15 from './01_syntax/Task15_WindowWidthTracker.vue'
  import Task16 from './01_syntax/Task16_ChatWithAutoScroll.vue'
  import Task17 from './01_syntax/Task17_FormWithoutPageReload.vue'
  import Task18 from './01_syntax/Task18_FavoriteButton.vue'
  import Task19 from './01_syntax/Task19_KeyboardShortcuts.vue'
  import Task20 from './01_syntax/Task20_OnetimeBonus.vue'
  import Task21 from './01_syntax/Task21_ClickOnlyBackground.vue'
  import Task22 from './01_syntax/Task22_ComboModifiers.vue'
  import Task23 from './01_syntax/Task23_FormUserProfile.vue'
  import Task24 from './01_syntax/Task24_ShoppingCart.vue'
  import Task25 from './01_syntax/Task25_GameSettings.vue'
  import Task26 from './01_syntax/Task26_TemperatureConverter.vue'
  import Task27 from './01_syntax/Task27_Badge.vue'
  import Task28 from './01_syntax/Task28_IconButton.vue'
  import Task29 from './01_syntax/Task29_NotificationButton.vue'
  import Task30 from './01_syntax/Task30_ColorPicker.vue'
  import Task31 from './01_syntax/Task31_ProductList.vue'
  import Task32 from './01_syntax/Task32_Counter.vue'
  import Task33 from './01_syntax/Task33_ModalWindow.vue'
  import Task34 from './01_syntax/Task34_StarRating.vue'
  import Task35 from './01_syntax/Task35_WrapperComponent.vue'
  import Task36 from './01_syntax/Task36_CustomInput.vue'
  import Task37 from './01_syntax/Task37_VModelInput.vue'
  import Task38 from './01_syntax/Task38_NamedInput.vue'
  import Task39 from './01_syntax/Task39_UserCard.vue'
  import Task40 from './01_syntax/Task40_ToggleSwitch.vue'
  import Task41 from './01_syntax/Task41_RadioGroup.vue'
  import Task42 from './01_syntax/Task42_DefaultSlot.vue'
  import Task43 from './01_syntax/Task43_NamedSlots.vue'
  import Task44 from './01_syntax/Task44_ScopedSlots.vue'
  import Task45 from './01_syntax/Task45_SmartSearch.vue'
  import TaskflowApp from './01_syntax/taskflow/TaskflowApp.vue'
</script>
<template>
  <main>
    <h1>My Vue learning assignments.</h1>
    
    <section>
      <h2>Задание 1: Карточка пользователя</h2>
      <Task1 />
    </section>

    <section>
      <h2>Задание 2: Cчётчик c секpeтным cообщением</h2>
      <Task2 />
    </section>

    <section>
      <h2>Задание 3: Мини-список покупок</h2>
      <Task3 />
    </section>

    <section>
      <Task4 />
    </section>
    
    <section>
      <Task5 />
    </section>

    <section>
      <Task6 />
    </section>

    <section>
      <Task7 />
    </section>

    <section>
      <Task8 />
    </section>

    <section>
      <Task9 />
    </section>

    <section>
      <Task10 />
    </section>

    <section>
      <Task11 />
    </section>

    <section>
      <Task12 />
    </section>

    <section>
      <Task13/>
    </section>

    <section>
      <Task14/>
    </section>

    <section>
      <Task15/>
    </section>

    <section>
      <Task16/>
    </section>

    <section>
      <Task17/>
    </section>

    <section>
      <Task18/>
    </section>

    <section>
      <Task19/>
    </section>

    <section>
      <Task20/>
    </section>
  
    <section>
      <Task21/>
    </section>

    <section>
      <Task22/>
    </section>

    <section>
      <Task23/>
    </section>

    <section>
      <Task24/>
    </section>

    <section>
      <Task25/>
    </section>

    <section>
      <Task26/>
    </section>

    <section>
      <Task27/>
    </section>

    <section>
      <Task28/>
    </section>

    <section>
      <Task29/>
    </section>

    <section>
      <Task30/>
    </section>

    <section>
      <Task31/>
    </section>

    <section>
      <Task32/>
    </section>

    <section>
      <Task33/>
    </section>

    <section>
      <Task34/>
    </section>

    <section>
      <Task35/>
    </section>

    <section>
      <Task36/>
    </section>

    <section>
      <Task37/>
    </section>

    <section>
      <Task38/>
    </section>

    <section>
      <Task39/>
    </section>

    <section>
      <Task40/>
    </section>

    <section>
      <Task41/>
    </section>

    <section>
      <Task42/>
    </section>

    <section>
      <Task43/>
    </section>

    <section>
      <Task44/>
    </section>

    <section>
      <Task45/>
    </section>

    <div>
      <TaskflowApp/>
    </div>

  </main>
</template>


<style>
  main {
    font-family: "Helvetica Neue", Arial, sans-serif;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  section {
    display: flex;
    flex-direction: row;
    gap: 20px;

    .container {
      display: flex;
      flex-direction: column;
      flex: 1;
      align-items: center;

      background-color: #ffffff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      border: 1px solid #eaeaea;
    }
  }
  
</style>