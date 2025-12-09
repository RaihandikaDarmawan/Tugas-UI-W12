<template>
  <div>
    <h3>To-Do ⏳</h3>

    <ul>
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id">
        <span>{{ pendingTodo.text }}</span>
        <button @click="destroyTodo(pendingTodo.id)">Remove</button>
      </li>
    </ul>

    <form @submit.prevent="storeTodo(todo)">
      <input v-model="todo.text" type="text" name="text" />
      <button :disabled="!todo.text" type="submit">Add</button>
    </form>

    <ul>
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id">
        <button @click="updateTodo({ ...pendingTodo, isCompleted: true })">
          Done
        </button>
      </li>
    </ul>
  </div>
</template>

<script>
import { useTodos } from '@/stores/todos';
import { mapState, mapActions } from 'pinia';

export default {
  computed: {
    ...mapState(useTodos, ['pendingTodos']),
  },

  data: () => ({
    todo: {
      text: null,
      isCompleted: false,
    },
  }),

  methods: {
    ...mapActions(useTodos, ['storeTodo', 'updateTodo', 'destroyTodo']),
  },
};


</script>
