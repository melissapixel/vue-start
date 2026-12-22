<script setup>
  import Task01 from './02_reactivity/Task01_RandomBehavior.vue';
  import Task02 from './02_reactivity/Task02_UserProfile.vue';
  import Task03 from './02_reactivity/Task03_ThemeToggle.vue';
  import Task04 from './02_reactivity/Task04_SmartFormattingHelper.vue';
  import Task05 from './02_reactivity/Task05_EditingListItem.vue';
  import Task06 from './02_reactivity/Task06_UseReactiveValue.vue';
  import Task07 from './02_reactivity/Task07_OrderPlacement.vue';
  import Task08 from './02_reactivity/Task08_Counter.vue';
  import Task09 from './02_reactivity/Task09_CurrentTime.vue';
  import Task10 from './02_reactivity/Task10_OnlineStatus.vue';
  import Task11 from './02_reactivity/Task11_Search.vue';
  import Task12 from './02_reactivity/Task12_WindowSize.vue';
  import Task13 from './02_reactivity/Task13_ClickOutside.vue';
  import Task14 from './02_reactivity/Task14_ToDoList.vue';
  import Task15 from './02_reactivity/Task15_Tabs.vue';
  import Task16 from './02_reactivity/Task16_Accordion.vue';
  import Task17 from './02_reactivity/Task17_ModalDialog.vue';
</script>

<template>
  <main>
    <section>
      <Task01/>
    </section>
    <section>
      <Task02/>
    </section>
    <section>
      <Task03/>
    </section>
    <section>
      <Task04/>
    </section>
    <section>
      <Task05/>
    </section>
    <section>
      <Task06/>
    </section>
    <section>
      <Task07/>
    </section>
    <section>
      <Task08/>
    </section>
    <section>
      <Task09/>
    </section>
    <section>
      <Task10/>
    </section>
    <section>
      <Task11/>
    </section>
    <section>
      <Task12/>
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