import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  // Add below codes

  state: () => ({
    nextId: 0,
    todos: [],
    trash:[], //array untuk menyimpan todos yang dihapus (sampah)
  }),

   getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    },
    trashTodos: (state) => {
      return state.trash;
    }
  },


      actions: {
    storeTodo(payload) {
      this.todos.push({ id: this.nextId++, text: payload.text, isCompleted: false })
    },

      // --- Add below codes ---
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { ...this.todos[index], text: payload.text, isCompleted: payload.isCompleted }
      }
    },
    // --- Add below codes ---
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id);
      if (index > -1) {
        const removedTodo = this.todos.splice(index, 1)[0];  // Menghapus item dari todos
        this.trash.push(removedTodo);  // Menambahkan item yang dihapus ke trash
        console.log("Todo dipindahkan ke trash:", removedTodo);
        console.log("Todos setelah remove:", this.todos);
        console.log("Trash setelah move:", this.trash);
      }
    },
    // Menghapus todo secara permanen dari sampah
        permanentDelete(id) {
      const index = this.trash.findIndex(item => item.id == id);
      if (index !== -1) {
        this.trash.splice(index, 1);  // Menghapus item secara permanen dari trash
      }
    },
    restoreFromTrash(id) {
      const index = this.trash.findIndex(item => item.id == id);
      if (index !== -1) {
        const restoredTodo = this.trash.splice(index, 1)[0];  // Mengambil item dari trash
        this.todos.push(restoredTodo);  // Menambahkan kembali item ke todos
      }
    },

    clearTrash() {
  this.trash.splice(0, this.trash.length);  // Mengosongkan semua item dari trash dengan cara reaktif
  console.log('Trash telah dikosongkan:', this.trash);
}
  },
  },

)

