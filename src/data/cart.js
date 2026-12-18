import { reactive } from 'vue'

const cart = reactive([
  { id: 1, name: 'Хлеб', price: 50, quantity: 2 },
  { id: 2, name: 'Молоко', price: 80, quantity: 1 },
  { id: 3, name: 'Сыр', price: 300, quantity: 1 },
  { id: 4, name: 'Яйца (10 шт.)', price: 110, quantity: 1 },
  { id: 5, name: 'Масло сливочное', price: 180, quantity: 1 },
  { id: 6, name: 'Куриное филе (1 кг)', price: 350, quantity: 2 },
  { id: 7, name: 'Картофель (1 кг)', price: 45, quantity: 3 },
  { id: 8, name: 'Помидоры (1 кг)', price: 220, quantity: 1 },
  { id: 9, name: 'Огурцы (1 кг)', price: 160, quantity: 1 },
  { id: 10, name: 'Яблоки (1 кг)', price: 130, quantity: 2 },
  { id: 11, name: 'Гречка', price: 90, quantity: 1 },
  { id: 12, name: 'Макароны', price: 75, quantity: 2 },
  { id: 13, name: 'Кофе молотый', price: 450, quantity: 1 },
  { id: 14, name: 'Чай черный', price: 150, quantity: 1 },
  { id: 15, name: 'Шоколад горький', price: 120, quantity: 3 }
]);

export { cart }