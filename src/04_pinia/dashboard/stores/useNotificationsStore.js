import { defineStore } from 'pinia'
import { ref, computed } from 'vue'


import { initNotifications } from '../data/initNotifications'

export const useNotificationsStore = defineStore('notifications', () => {
  const notifications = ref(initNotifications) 

  const unreadCount = computed(() => { 
    return notifications.value.filter(msg => !msg.read).length 
  })

  const unreadNotifications = computed(() => {
    return notifications.value.filter(notif => !notif.read)
  })

  function markAllAsRead() {
    notifications.value.forEach(obj => {
      obj.read = true;
    });
  }
  function markAsRead(id) {
    const index = notifications.value.findIndex(obj => obj.id === id);
    if (index !== -1) {
      notifications.value[index].read = 'true'; // update property
    }
  }

  return { notifications, unreadCount, unreadNotifications, markAllAsRead, markAsRead }
})