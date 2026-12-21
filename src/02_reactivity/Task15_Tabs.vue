<script setup>
    import TabButton from './components/TabButton.vue';
    import TabContent from './components/TabContent.vue';
    
    import { useTabs } from './composables/useTabs.js';

    const tabs = [
    {
        id: 'dashboard',
        label: 'Дашборд',
        icon: '📊',
        description: 'Общая статистика и метрики',
        badge: null,
        disabled: false,
    },
    {
        id: 'users',
        label: 'Пользователи',
        icon: '👥',
        description: 'Управление пользователями системы',
        badge: 12, // например, количество новых
        disabled: false,
    },
    {
        id: 'orders',
        label: 'Заказы',
        icon: '📦',
        description: 'Список всех заказов',
        badge: 3,
        disabled: false,
    },
    {
        id: 'analytics',
        label: 'Аналитика',
        icon: '📈',
        description: 'Графики и отчёты',
        badge: null,
        disabled: false,
    },
    {
        id: 'settings',
        label: 'Настройки',
        icon: '⚙️',
        description: 'Настройки приложения',
        badge: null,
        disabled: true, // этот таб будет недоступен
    },
    ]
    const initialTab = "dashboard"

    const { activeTab, setActiveTab } = useTabs(tabs, initialTab)
</script>

<template>
  <div class="container">
    <h1 style="color: #3498db; font-size: 28px; margin-top: 0; display: flex; align-items: center; gap: 10px;">
        🎯 Задание 15: Tabs (переключение активного таба)
    </h1>
    
    <p style="font-size: 18px; font-weight: 500; margin-bottom: 20px;">
        <strong>Суть:</strong> Компонент вкладок. Родитель хранит активный таб в composable, дети-кнопки переключают, дети-контент показываются.
    </p>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">Структура файлов:</h3>
        <pre style="background: #2d2d2d; color: #f8f8f2; padding: 15px; border-radius: 6px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px;"><code>composables/useTabs.js
components/
  ParentTabs.vue
  TabButton.vue
  TabContent.vue</code></pre>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на composable <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useTabs(tabs, initialTab)</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">tabs</code> — массив объектов <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">{ id: 'home', label: 'Главная' }</code></li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">initialTab</code> — id начального активного таба</li>
                </ul>
            </li>
            <li style="margin-bottom: 10px;">Возвращает:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">activeTab</code> — реактивный ref с id активного таба</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">setTab(id)</code> — функция переключения</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">isActive(id)</code> — функция, возвращает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">true</code>, если таб активен</li>
                </ul>
            </li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на родителя <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">ParentTabs.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useTabs([{ id: 'home', label: 'Главная' }, { id: 'about', label: 'О нас' }, { id: 'contact', label: 'Контакты' }], 'home')</code></li>
            <li style="margin-bottom: 10px;">Рендерит:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;">Список <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TabButton v-for="tab in tabs" :tab="tab" :is-active="isActive(tab.id)" @select="setTab" /&gt;</code></li>
                    <li style="margin-bottom: 8px;">Контент через <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">v-if</code>:
                        <ul style="margin-top: 8px; padding-left: 20px;">
                            <li style="margin-bottom: 5px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TabContent v-if="activeTab === 'home'"&gt;...&lt;/TabContent&gt;</code></li>
                            <li style="margin-bottom: 5px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TabContent v-if="activeTab === 'about'"&gt;...&lt;/TabContent&gt;</code></li>
                            <li style="margin-bottom: 5px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TabContent v-if="activeTab === 'contact'"&gt;...&lt;/TabContent&gt;</code></li>
                        </ul>
                    </li>
                </ul>
            </li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">TabButton.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">props: { tab: Object, isActive: Boolean }</code></li>
            <li style="margin-bottom: 10px;">Рендерит кнопку с <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">tab.label</code></li>
            <li style="margin-bottom: 10px;">Если <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">isActive</code> — добавляет класс <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">active</code> (стилизуешь через CSS)</li>
            <li style="margin-bottom: 10px;">При клике — эмитит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">select</code> с <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">tab.id</code></li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">TabContent.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">props: { title: String }</code> (опционально)</li>
            <li style="margin-bottom: 10px;">Рендерит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;div class="tab-content"&gt;&lt;slot /&gt;&lt;/div&gt;</code></li>
            <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;slot /&gt;</code> для контента (родитель сам кладёт туда текст)</li>
        </ul>
    </div>

    <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
        <h3 style="color: #856404; margin-top: 0;">💡 Подсказка:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">В <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">TabButton</code> для класса: <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">:class="{ active: isActive }"</code>.</li>
            <li style="margin-bottom: 10px;">В родителе массив <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">tabs</code> можно хранить прямо в <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">setup</code> как обычный массив (не реактивный — он не меняется).</li>
            <li style="margin-bottom: 10px;"><code style="background: #fff; padding: 2px 6px; border-radius: 3px;">isActive(tab.id)</code> — это функция, которую ты вызываешь в шаблоне. Vue автоматически пересчитает её, когда изменится <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">activeTab</code>.</li>
        </ul>
    </div>
  </div>
  <div class="container">
    <div class="tabsBlock">
        <TabButton @setActiveTab="setActiveTab" v-for="tab in tabs" :tab="tab" :activeTab="activeTab"/>
    </div>

    <TabContent v-if="activeTab === 'dashboard'"><template #title>dashboard</template></TabContent>
    <TabContent v-if="activeTab === 'users'"><template #title>users</template></TabContent>
    <TabContent v-if="activeTab === 'orders'"><template #title>orders</template></TabContent>
    <TabContent v-if="activeTab === 'analytics'"><template #title>analytics</template></TabContent>
    <TabContent v-if="activeTab === 'settings'"><template #title>settings</template></TabContent>

  </div>
</template>

<style scoped>
    .tabsBlock {
        display: flex;
        flex-direction: row;
        gap: 40px;
    }
</style>