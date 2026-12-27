<script setup>
  import { useNotificationsStore } from '../stores/useNotificationsStore';
  const notificationsStore = useNotificationsStore()

  import BaseBadge from './ui/BaseBadge.vue';
</script>

<template>
  <div class="notificationBlock">
    <header>
      <div class="notification__title"><h3>Notification</h3></div>
      <div class="notification__count"><BaseBadge :label="notificationsStore.unreadCount" bgColor="#F2C1FF"/></div>
    </header>
    <main>
      <ul>
        <li v-for="notification in notificationsStore.notifications">
          <p :class="notification.read ? 'text--read' : 'text--unread'" @click="notificationsStore.markAsRead(notification.id)">{{ notification.text }}</p>
        </li>
      </ul>
    </main>
    <footer><button @click="notificationsStore.markAllAsRead">[Read All]</button></footer>
  </div>
</template>

<style scoped>
  .notificationBlock {
    display: flex;
    flex-direction: column;
    flex: 1;

    max-width: 330px;

    header {
      display: flex;
      justify-content: space-between;
    }
    main {
      ul {
        li {
          .text--read {
            color: #808080;
          }
          .text--unread {
            font-weight: 600;
          }
        }
      }
    }
  }
</style>