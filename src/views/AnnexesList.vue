<template>
  <div class="annexes-list-wrapper">

    <!-- HEADER -->
    <div class="list-header">
      <div class="header-left">
        <div class="header-icon">
          <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="white">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 
                 2 0 012-2h5.586a1 1 0 01.707.293l5.414 
                 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
        </div>

        <div>
          <h2 class="header-title">Gestión de Anexos</h2>
          <p class="header-subtitle">Listado general de anexos configurados</p>
        </div>
      </div>

      <router-link to="/annexes/create" class="btn-primary header-new-btn">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="white">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 4v16m8-8H4"/>
        </svg>
        Nuevo Anexo
      </router-link>
    </div>

    <!-- CARD -->
    <div class="list-card">

      <!-- SEARCH -->
      <div class="search-area">
        <div class="search-wrapper">
          <svg class="search-icon" fill="none" viewBox="0 0 24 24" stroke="#9ca3af">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 
              11-14 0 7 7 0 0114 0z"/>
          </svg>

          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="Buscar anexos por código o nombre..."
            @input="handleSearch"
          />
        </div>
      </div>

      <!-- ALERTA ERROR -->
      <transition name="fade">
        <div v-if="store.error" class="alert alert-error">{{ store.error }}</div>
      </transition>

      <!-- LOADING -->
      <div v-if="store.loading" class="loading-box">
        <div class="spinner"></div>
      </div>

      <!-- EMPTY -->
      <div v-else-if="store.annexes.length === 0" class="empty-box">
        <p class="empty-title">No hay anexos disponibles</p>
        <p class="empty-sub">Crea uno nuevo para comenzar</p>
      </div>

      <!-- TABLE -->
      <div v-else class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Líneas</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="annex in store.annexes" :key="annex.id">
              <td>{{ annex.code }}</td>
              <td>{{ annex.name }}</td>
              <td>{{ annex.linesCount ?? annex.accounts?.length ?? '-' }}</td>

              <td>
                <div class="actions-row">

                  <!-- Reportes -->
                  <router-link
                    :to="`/reports?annexId=${annex.id}`"
                    class="btn-table success"
                  >
                    Reportes
                  </router-link>

                  <!-- Editar -->
                  <router-link
                    :to="`/annexes/edit/${annex.id}`"
                    class="btn-table secondary"
                  >
                    Editar
                  </router-link>

                  <!-- Eliminar -->
                  <button
                    @click="handleDelete(annex.id, annex.name)"
                    class="btn-table danger"
                  >
                    Eliminar
                  </button>

                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- PAGINATION -->
      <div
        v-if="store.pagination.total > store.pagination.amount"
        class="pagination"
      >
        <p class="pagination-info">
          Mostrando
          {{ (store.pagination.page - 1) * store.pagination.amount + 1 }} -
          {{ Math.min(store.pagination.page * store.pagination.amount, store.pagination.total) }}
          de {{ store.pagination.total }}
        </p>

        <div class="pagination-buttons">
          <button
            @click="changePage(store.pagination.page - 1)"
            :disabled="store.pagination.page === 1"
            class="btn-outline"
          >
            Anterior
          </button>

          <button
            @click="changePage(store.pagination.page + 1)"
            :disabled="store.pagination.page * store.pagination.amount >= store.pagination.total"
            class="btn-outline"
          >
            Siguiente
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useAnnexesStore } from "../stores/annexes";
import { useRouter } from "vue-router";

const store = useAnnexesStore();
const router = useRouter();

const searchQuery = ref("");
let searchTimeout = null;

const handleSearch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(loadAnnexes, 500);
};

const loadAnnexes = async () => {
  const params = {};
  if (searchQuery.value) params.search = searchQuery.value;

  try {
    await store.fetchAnnexes(params);
  } catch (err) {
    console.error(err);
  }
};

const changePage = async (page) => {
  store.setPage(page);
  await loadAnnexes();
};

const handleDelete = async (id, name) => {
  if (confirm(`¿Estás seguro de eliminar el anexo "${name}"?`)) {
    try {
      await store.deleteAnnex(id);
      alert("Anexo eliminado correctamente");
    } catch (error) {
      alert("Error al eliminar: " + error.message);
    }
  }
};

onMounted(() => loadAnnexes());
watch(() => store.pagination.page, loadAnnexes);
</script>


<style scoped>
/* PAGE WRAPPER */
.annexes-list-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  animation: fadeUp 0.4s ease;
}

/* HEADER */
.list-header {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  padding: 1.8rem;
  border-radius: 1.3rem;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 10px 25px rgba(59,130,246,0.35);
  margin-bottom: 2rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-icon {
  background: rgba(255,255,255,0.25);
  padding: 1rem;
  border-radius: 1rem;
  backdrop-filter: blur(6px);
}

.header-title {
  font-size: 1.9rem;
  font-weight: 700;
  margin: 0;
}

.header-subtitle {
  opacity: 0.9;
  margin-top: 0.25rem;
}

.header-new-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1.4rem;
  font-weight: 600;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #10b981, #059669);
  text-decoration: none;
  transition: 0.25s;
}

.header-new-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(16,185,129,0.3);
}

/* CARD */
.list-card {
  background: white;
  padding: 2rem;
  border-radius: 1.3rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

/* SEARCH */
.search-area {
  margin-bottom: 1.8rem;
}

.search-wrapper {
  display: flex;
  align-items: center;
  background: #f3f4f6;
  padding: 0.75rem 1rem;
  border-radius: 0.9rem;
  border: 2px solid #e5e7eb;
  transition: 0.25s;
}

.search-wrapper:focus-within {
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
}

.search-icon {
  width: 1.4rem;
  margin-right: 0.8rem;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 0.95rem;
  outline: none;
}

/* ALERTS */
.alert {
  padding: 1rem;
  border-radius: 0.75rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.alert-error {
  background: #fee2e2;
  border: 1px solid #f87171;
  color: #991b1b;
}

/* EMPTY */
.empty-box {
  text-align: center;
  padding: 3rem;
}

.empty-title {
  font-size: 1.3rem;
  font-weight: 700;
}

.empty-sub {
  color: #6b7280;
}

/* TABLE */
.table-wrapper {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table thead {
  background: #f3f4f6;
}

.table th {
  padding: 1rem;
  text-align: left;
  font-size: 0.9rem;
  font-weight: 700;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
}

.table td {
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.table tr:hover td {
  background: #f9fafb;
}

/* ACTION BUTTONS */
.actions-row {
  display: flex;
  gap: 0.5rem;
}

.btn-table {
  padding: 0.45rem 0.9rem;
  font-size: 0.75rem;
  border-radius: 0.6rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.btn-table.success {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.btn-table.secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn-table.danger {
  background: #fee2e2;
  color: #dc2626;
}

.btn-table:hover {
  transform: translateY(-2px);
}

/* PAGINATION */
.pagination {
  margin-top: 1.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination-info {
  color: #6b7280;
}

.pagination-buttons {
  display: flex;
  gap: 0.6rem;
}

.btn-outline {
  padding: 0.6rem 1rem;
  border: 2px solid #d1d5db;
  border-radius: 0.7rem;
  background: white;
  cursor: pointer;
  transition: 0.25s;
}

.btn-outline:hover {
  background: #f3f4f6;
}

/* LOADING */
.loading-box {
  text-align: center;
  padding: 2rem;
}

.spinner {
  width: 2rem;
  height: 2rem;
  border: 3px solid #dbeafe;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* ANIMATIONS */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
