<template>
  <div class="completed-container">
    <h3 class="completed-title">Completed ✅</h3>
    <ul class="completed-list">
      <li v-for="completedTodo in completedTodos" :key="completedTodo.id" class="completed-item">
        <span>{{ completedTodo.text }}</span>
        <!-- Jika ingin menambah aksi, bisa ditambahkan di sini -->
      </li>
    </ul>
  </div>
</template>

<script>
import { useTodos } from '@/stores/todos'; // Import store todos
import { mapState } from 'pinia'; // Menggunakan mapState untuk mendapatkan state dari store

export default {
  name: 'CompletedTodos',
  computed: {
    ...mapState(useTodos, ['completedTodos']), // Mengambil todos yang sudah selesai
  },
};
</script>

<style scoped>
/* Kontainer utama untuk halaman Completed */
.completed-container {
  background-color: #f8f8f8;
  padding: 20px;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;
}

/* Judul halaman Completed */
.completed-title {
  text-align: center;
  font-size: 2rem;
  color: #2ecc71; /* Warna hijau cerah */
  margin-bottom: 20px;
}

/* Styling untuk list item completed */
.completed-list {
  list-style-type: none;
  padding: 0;
}

.completed-item {
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin: 10px 0;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Desain untuk teks todo yang sudah selesai */
.completed-item span {
  font-size: 1.2rem;
  color: #7f8c8d; /* Warna abu-abu untuk teks yang sudah selesai */
  text-decoration: line-through; /* Garis tengah pada todo yang selesai */
}

/* Untuk membuat tombol atau aksi di setiap item (misalnya, jika ingin menambah aksi) */
.completed-item button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
}

.completed-item button:hover {
  background-color: #2980b9;
}
</style>
