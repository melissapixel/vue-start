<script setup>
  import { reactive, toRaw } from 'vue'

  const props = defineProps(['taskObj', 'mode'])  
  const emit = defineEmits(['add-task', 'edit-task'])

  const task = toRaw(props.taskObj)

  const form = reactive({
    title: task.title || '',
    description: task.description || '',
    status: task.status || 'todo',
    priority: task.priority || 'low',
  })

  function addTask() {
    const taskData = {
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
    }
    emit('add-task', taskData)
    resetForm()
  }

  function editTask() {
    const taskData = {
      id: task.id || '',
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
    }
    emit('edit-task', taskData)
    resetForm()
  }

  function resetForm() {
    form.title = ''
    form.description = ''
    form.status = 'todo'
    form.priority = 'low'
  }
</script>

<template>
  <form @submit.prevent="props.mode === 'create' ? addTask() : editTask()">
    <div class="form-group">
      <label for="title">Title</label>
      <input v-model.trim="form.title" name="title" type="text" placeholder="Title of Task"/>
    </div>
    
    <div class="form-group">
      <label for="description">Description</label>
      <textarea v-model.trim="form.description" name="description" placeholder="Description of Task"/>
    </div>

    <div class="form-group">
      <label for="status-select">Choose a status:</label>
      <select v-model="form.status" name="status" id="status-select">
        <option value="todo">To Do</option>
        <option value="deferred">Deferred</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>

    <div class="form-group">
      <label for="priority-select">Choose a priority:</label>
      <select v-model="form.priority" name="priority" id="priority-select">
        <option value="low">Low</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
      </select>
    </div>

    <div class="form-group">
      <button type="submit">{{ props.mode === "create" ? "Create" : "Edit" }}</button>
    </div>
  
  </form>
</template>

<style scoped>
  form {
  display: grid;
  gap: 1.25rem;
  width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  .form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  label {
    font-weight: 600;
    font-size: 0.9rem;
    color: #334155;
  }
input, textarea, select {
  padding: 0.65rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background-color: #f8fafc;
  color: #0f172a;
  transition: border-color 0.2s, box-shadow 0.2s;
}
input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: #2563eb;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}
  button[type="submit"] {
    padding: 0.75rem 1.25rem;
    background-color: #2563eb;
    color: #ffffff;
    font-weight: 600;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  button[type="submit"]:hover {
    background-color: #1d4ed8;
  }

}

</style>