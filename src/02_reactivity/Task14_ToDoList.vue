<script setup>
  import { useTodos } from './composables/useTodos.js';
  const { tasks, completedCount, activeCount, addTask, changeStatusTask, deleteTask } = useTodos()

  import TodoInput from './components/TodoInput.vue';
  import TodoItem from './components/TodoItem.vue';
</script>

<template>
  <div class="container">
    <h1 style="color: #42b883; font-size: 28px; margin-top: 0; display: flex; align-items: center; gap: 10px;">
        🎯 Задание 14: Todo List (CRUD с детьми)
    </h1>
    
    <p style="font-size: 18px; font-weight: 500; margin-bottom: 20px;">
        <strong>Суть:</strong> Классический список задач. Родитель управляет логикой через composable, дети рендерят элементы и эмитят действия.
    </p>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">Структура файлов:</h3>
        <pre style="background: #2d2d2d; color: #f8f8f2; padding: 15px; border-radius: 6px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px;"><code>composables/useTodos.js
components/
  ParentTodoList.vue
  TodoInput.vue
  TodoItem.vue</code></pre>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на composable <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useTodos()</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Хранит массив задач: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">[{ id: 1, text: 'Купить хлеб', done: false }, ...]</code></li>
            <li style="margin-bottom: 10px;">Возвращает:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">todos</code> — реактивный ref с массивом</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">addTodo(text)</code> — добавляет задачу с новым id</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">toggleTodo(id)</code> — переключает done</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">removeTodo(id)</code> — удаляет задачу</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">activeCount</code> — computed с количеством невыполненных</li>
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">completedCount</code> — computed с количеством выполненных</li>
                </ul>
            </li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на родителя <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">ParentTodoList.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">useTodos()</code></li>
            <li style="margin-bottom: 10px;">Рендерит:
                <ul style="margin-top: 10px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TodoInput @add="addTodo" /&gt;</code> — передаёт функцию через emit</li>
                    <li style="margin-bottom: 8px;">Список <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;TodoItem v-for="todo in todos" :todo="todo" @toggle="toggleTodo" @remove="removeTodo" /&gt;</code></li>
                    <li style="margin-bottom: 8px;">Футер со счётчиками: "Активных: { activeCount }, Выполнено: { completedCount }"</li>
                </ul>
            </li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">TodoInput.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Имеет локальный ref для текста</li>
            <li style="margin-bottom: 10px;"><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">&lt;input v-model="text"&gt;</code> + кнопка "Добавить"</li>
            <li style="margin-bottom: 10px;">При клике (или Enter) — эмитит add с текстом и очищает поле</li>
            <li style="margin-bottom: 10px;">Если текст пустой — не эмитит</li>
        </ul>
    </div>

    <div style="background: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h3 style="color: #35495e; margin-top: 0;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">TodoItem.vue</code>:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">props: { todo: Object }</code></li>
            <li style="margin-bottom: 10px;">Показывает текст задачи (зачёркнутый, если done)</li>
            <li style="margin-bottom: 10px;">Чекбокс — при клике эмитит toggle с todo.id</li>
            <li style="margin-bottom: 10px;">Кнопка "Удалить" — эмитит remove с todo.id</li>
        </ul>
    </div>

    <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
        <h3 style="color: #856404; margin-top: 0;">💡 Подсказка:</h3>
        <ul style="margin: 15px 0; padding-left: 25px;">
            <li style="margin-bottom: 10px;">В родителе не забудь <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">:key="todo.id"</code> в v-for.</li>
            <li style="margin-bottom: 10px;">В TodoItem для чекбокса: <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">:checked="todo.done"</code> + <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">@change="$emit('toggle', todo.id)"</code>.</li>
            <li style="margin-bottom: 10px;">ID для новых задач можно генерировать через <code style="background: #fff; padding: 2px 6px; border-radius: 3px;">Date.now()</code> или счётчик.</li>
        </ul>
    </div>
  </div>
  <div class="container">
    <div class="todoBlock">
      <header class="todo__header"><h3>📝 Мой список задач </h3></header>
      <main class="todo__body">
        <TodoInput @addTask="addTask"/>
        <ul>
          <TodoItem v-for="task in tasks" :task="task" :key="task.id" @changeStatusTask="changeStatusTask" @deleteTask="deleteTask"/>
        </ul>
      </main>
      <footer class="todo__footer">📊 Активных: {{ activeCount }}  |  ✅ Выполнено: {{ completedCount }} </footer>
    </div>
  </div>
</template>

<style scoped>
  .todoBlock {
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    header, main, footer {
      padding: 20px;
      border-bottom: 1px solid black;

      ul {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    }
  }
</style>