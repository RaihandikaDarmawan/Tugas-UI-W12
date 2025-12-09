<template>
  <div class="trash-container">
    <h1 class="trash-title">Sampah</h1>

    <!-- Daftar item di Trash -->
    <ul class="trash-list">
      <li v-for="(todo) in trashTodos" :key="todo.id" class="trash-item">
        <span>{{ todo.text }}</span>
        <div class="action-buttons">
          <button @click="restoreTodo(todo.id)" class="btn restore-btn">Pulihkan</button>
          <button @click="deleteTodo(todo.id)" class="btn delete-btn">Hapus Permanen</button>
        </div>
      </li>
    </ul>

    <!-- Tombol untuk mengosongkan sampah -->
    <button @click="clearTrash" class="clear-trash-btn">Kosongkan Sampah</button>
  </div>
</template>

<script>
import { useTodos } from '@/stores/todos'; // Import store todos
import { nextTick } from 'vue'; // Import nextTick untuk memastikan update UI setelah perubahan state

export default {
  name: 'TrashBin',
  setup() {
    const { trashTodos, restoreFromTrash, permanentDelete, clearTrash } = useTodos();

    const restoreTodo = (id) => {
      restoreFromTrash(id); // Memulihkan todo dari trash
    };

    const deleteTodo = (id) => {
      permanentDelete(id); // Menghapus todo dari trash secara permanen
    };

    // Pastikan clearTrash dipanggil dengan benar dan UI diupdate
    const emptyTrash = () => {
      clearTrash(); // Mengosongkan trash
      nextTick(() => {
        // Memastikan UI diupdate setelah state berubah
        console.log('Sampah telah dikosongkan:', trashTodos);
      });
    };

    return {
      trashTodos,  // Pastikan ini reaktif
      restoreTodo,
      deleteTodo,
      clearTrash: emptyTrash, // Memastikan clearTrash di-mapping dengan benar
    };
  },
};
</script>

<style scoped>
/* Styling untuk halaman trash */
.trash-container {
  padding: 20px;
  background-color: #f8f8f8;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;
}

.trash-title {
  text-align: center;
  font-size: 2rem;
  color: #2ecc71; /* Warna hijau */
  margin-bottom: 20px;
}

.trash-list {
  list-style-type: none;
  padding: 0;
}

.trash-item {
  background-color: #fff;
  border: 1px solid #ddd;
  padding: 15px;
  margin: 10px 0;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 16px;
  font-size: 0.9rem;
  border-radius: 5px;
  cursor: pointer;
  border: none;
}

.restore-btn {
  background-color: #3498db;
  color: white;
}

.restore-btn:hover {
  background-color: #2980b9;
}

.delete-btn {
  background-color: #e74c3c;
  color: white;
}

.delete-btn:hover {
  background-color: #c0392b;
}

.clear-trash-btn {
  background-color: #e67e22;
  color: white;
  font-size: 1rem;
  padding: 12px;
  border-radius: 5px;
  border: none;
  width: 100%;
  cursor: pointer;
  margin-top: 20px;
}

.clear-trash-btn:hover {
  background-color: #d35400;
}
</style>
