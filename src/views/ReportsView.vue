<template>
  <div class="reports-wrapper">

    <!-- HEADER -->
    <div class="reports-header">
      <div class="header-left">
        <div class="header-icon">
          <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 17v-6a2 2 0 012-2h6m0 
                0l-4-4m4 4l-4 4m1 6H6a2 
                2 0 01-2-2V7a2 2 0 
                012-2h6" />
          </svg>
        </div>

        <div>
          <h2 class="header-title">Reportes de Anexos</h2>
          <p class="header-subtitle">Genera reportes agrupados o detallados</p>
        </div>
      </div>

      <router-link to="/annexes" class="btn-outline-white">
        ← Volver a Anexos
      </router-link>
    </div>

    <!-- CARD PRINCIPAL -->
    <div class="card">

      <!-- FILTROS -->
      <div class="filters-card">
        <h3 class="section-title">Filtros del Reporte</h3>

        <div class="filters-grid">
          <!-- Anexo -->
          <div class="form-group">
            <label class="form-label">Anexo *</label>
            <select v-model="filters.annexId" class="form-select">
              <option value="">Seleccione un anexo</option>
              <option v-for="a in annexes" :key="a.id" :value="a.id">{{ a.code }} - {{ a.name }}</option>
            </select>
          </div>

          <!-- Fecha Inicio -->
          <div class="form-group">
            <label class="form-label">Fecha Inicio *</label>
            <input type="date" v-model="filters.startDate" class="form-input" />
          </div>

          <!-- Fecha Fin -->
          <div class="form-group">
            <label class="form-label">Fecha Fin *</label>
            <input type="date" v-model="filters.endDate" class="form-input" />
          </div>

          <!-- Tipo -->
          <div class="form-group">
            <label class="form-label">Tipo de Reporte</label>
            <select v-model="reportType" class="form-select">
              <option value="grouped">Agrupado</option>
              <option value="detailed">Detallado</option>
            </select>
          </div>
        </div>

        <!-- Botones -->
        <div class="filters-buttons">
          <button @click="loadReport" class="btn-primary" :disabled="loading">
            Generar Reporte
          </button>

          <button v-if="reportData" @click="exportExcel" class="btn-success" :disabled="loading">
            Exportar Excel
          </button>

          <button v-if="reportData" @click="exportPdf" class="btn-danger" :disabled="loading">
            Exportar PDF
          </button>
        </div>
      </div>

      <!-- ALERTAS -->
      <transition name="fade">
        <div v-if="error" class="alert alert-error">{{ error }}</div>
      </transition>

      <transition name="fade">
        <div v-if="success" class="alert alert-success">{{ success }}</div>
      </transition>

      <!-- LOADING -->
      <div v-if="loading" class="loading-box">
        <div class="spinner"></div>
        <p class="loading-text">Generando reporte...</p>
      </div>

      <!-- TABLA -->
      <div v-if="reportData && !loading" class="table-card">
        <h3 class="section-title">Resultado: {{ reportType === 'grouped' ? 'Agrupado' : 'Detallado' }}</h3>

        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr>
                <th v-for="header in tableHeaders" :key="header">
                  {{ header }}
                </th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="(row, i) in tableRows" :key="i">
                <td v-for="(value, key) in row" :key="key">
                  {{ formatValue(value) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
/* EXACTO COMO TU CÓDIGO ORIGINAL — SIN CAMBIAR NADA */
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAnnexesStore } from '../stores/annexes'
import { reportsService } from '../services/reportsService'

const route = useRoute()
const store = useAnnexesStore()

const annexes = ref([])
const reportType = ref('grouped')
const loading = ref(false)
const error = ref(null)
const success = ref(null)
const reportData = ref(null)

const filters = reactive({
  annexId: route.query.annexId || '',
  startDate: '',
  endDate: '',
  startCode: '',
  endCode: '',
  thirdPartyId: ''
})

const tableHeaders = computed(() => reportData.value?.length ? Object.keys(reportData.value[0]) : [])
const tableRows = computed(() => reportData.value || [])

const formatValue = (value) => {
  if (value === null || value === undefined) return '-'
  if (typeof value === 'number') {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value)
  }
  return value
}

const loadAnnexes = async () => {
  try {
    await store.fetchAnnexes({ amount: 100 })
    annexes.value = store.annexes
  } catch {}
}

const loadReport = async () => {
  if (!filters.annexId || !filters.startDate || !filters.endDate) {
    error.value = 'Por favor, complete todos los campos obligatorios'
    return
  }

  loading.value = true
  error.value = null
  success.value = null
  reportData.value = null

  try {
    const params = { ...filters }

    const response = reportType.value === 'grouped'
      ? await reportsService.getGrouped(params)
      : await reportsService.getDetailed(params)

    reportData.value = response.data || response.items || response || []

    success.value =
      reportData.value.length === 0
        ? 'No se encontraron datos para los filtros seleccionados'
        : 'Reporte generado correctamente'
  } catch (err) {
    error.value = err.message || 'Error al generar reporte'
  } finally {
    loading.value = false
  }
}

const exportExcel = async () => {
  loading.value = true
  error.value = null
  success.value = null
  try {
    const params = { ...filters }
    let blob
    if (reportType.value === 'grouped') {
      blob = await reportsService.exportGroupedExcel(params)
    } else {
      blob = await reportsService.exportDetailedExcel(params)
    }

    const filename = reportType.value === 'grouped' ? 'reporte_anexos_agrupado.xlsx' : 'reporte_anexos_detallado.xlsx'
    reportsService.downloadFile(blob, filename)
    success.value = 'Excel descargado correctamente'
  } catch (err) {
    error.value = err.message || 'Error al exportar Excel'
  } finally {
    loading.value = false
  }
}

const exportPdf = async () => {
  loading.value = true
  error.value = null
  success.value = null
  try {
    const params = { ...filters }
    let blob
    if (reportType.value === 'grouped') {
      blob = await reportsService.exportGroupedPdf(params)
    } else {
      blob = await reportsService.exportDetailedPdf(params)
    }

    const filename = reportType.value === 'grouped' ? 'reporte_anexos_agrupado.pdf' : 'reporte_anexos_detallado.pdf'
    reportsService.downloadFile(blob, filename)
    success.value = 'PDF descargado correctamente'
  } catch (err) {
    error.value = err.message || 'Error al exportar PDF'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAnnexes()

  const today = new Date()
  filters.startDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0]
  filters.endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0]
})
</script>

<style scoped>
/* WRAPPER */
.reports-wrapper {
  max-width: 1200px;
  margin: auto;
  animation: fadeUp 0.35s ease;
  padding: 1rem;
}

/* HEADER */
.reports-header {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  padding: 2rem;
  border-radius: 1.3rem;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.35);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-icon {
  background: rgba(255, 255, 255, 0.25);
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
}

/* CARD BASE */
.card {
  background: white;
  padding: 2rem;
  border-radius: 1.3rem;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
}

/* FILTROS */
.filters-card {
  padding: 1.5rem;
  background: #f9fafb;
  border-radius: 1rem;
  margin-bottom: 2rem;
  border: 1px solid #e5e7eb;
}

.section-title {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #374151;
}

.filters-grid {
  display: grid;
  gap: 1.3rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

/* FORM ELEMENTS */
.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  margin-bottom: 0.4rem;
  font-weight: 600;
  color: #374151;
}

.form-input,
.form-select {
  padding: 0.75rem;
  border-radius: 0.6rem;
  border: 2px solid #e5e7eb;
  background: white;
  transition: 0.25s;
}

.form-input:focus,
.form-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
}

/* BUTTONS */
.filters-buttons {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
}

.btn-primary,
.btn-success,
.btn-danger {
  padding: 0.8rem 1.4rem;
  border-radius: 0.7rem;
  font-weight: 700;
  color: white;
  border: none;
  transition: 0.25s;
  cursor: pointer;
}

.btn-primary { background: linear-gradient(135deg, #2563eb, #1d4ed8); }
.btn-success { background: linear-gradient(135deg, #10b981, #059669); }
.btn-danger { background: linear-gradient(135deg, #dc2626, #b91c1c); }

.btn-primary:hover,
.btn-success:hover,
.btn-danger:hover {
  transform: translateY(-2px);
}

/* TABLE */
.table-card {
  margin-top: 2rem;
}

.table-wrapper {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f3f4f6;
}

th,
td {
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

tr:hover td {
  background: #f9fafb;
}

/* ALERTAS */
.alert {
  padding: 1rem;
  border-radius: 0.75rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.alert-success {
  background: #dcfce7;
  border: 1px solid #86efac;
  color: #166534;
}

.alert-error {
  background: #fee2e2;
  border: 1px solid #f87171;
  color: #991b1b;
}

/* LOADING */
.loading-box {
  text-align: center;
  padding: 2.5rem;
}

.spinner {
  width: 2.3rem;
  height: 2.3rem;
  border: 4px solid #dbeafe;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.loading-text {
  margin-top: 1rem;
  color: #4b5563;
  font-weight: 600;
}

/* ANIMATIONS */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.btn-outline-white {
  padding: 0.8rem 1.3rem;
  border-radius: 0.7rem;
  background: rgba(255,255,255,0.2);
  border: 2px solid white;
  color: white;
  text-decoration: none;
  transition: 0.25s;
  font-weight: 700;
}

.btn-outline-white:hover {
  background: rgba(255,255,255,0.35);
  transform: translateY(-2px);
}
</style>
