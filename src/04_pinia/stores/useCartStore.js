import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { products } from '@/data/products'

export const useCartStore = defineStore('cart', () => {
  const items = ref(products)
  const cart = ref([])

  const totalItems = computed(() => 
    cart.value.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
  );
  const totalSum = computed(() => 
    cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  );
  const isEmpty = computed(() => cart.value.length === 0)

  function addTocart(id) {
    const existingItem = cart.value.find(i => i.id === id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      const item = items.value.find(i => i.id === id);
      if (item) {
        cart.value.push({
          ...item,
          quantity: 1
        });
      }
    }
  }

  function deleteQtyFromCart(id) {
    const item = cart.value.find(i => i.id === id);
    if (item) {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        deleteFromCart(id);
      }
    } 
  }

  function deleteFromCart(id) {
    const index = cart.value.findIndex(item => item.id === id);
    if (index !== -1) {
      cart.value.splice(index, 1);
    }
  }

  function clearCart() {
    cart.value = []
  }

  return { items, cart, isEmpty, addTocart, deleteQtyFromCart, deleteFromCart, clearCart, totalItems, totalSum }
})