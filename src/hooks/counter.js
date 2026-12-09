import { ref } from 'vue'
const count = ref(0);


function increment() {
  count.value++;
}

function decrement() {
  count.value--;
}

function reset() {
  count.value = 0;
}

export { count, increment, decrement, reset }