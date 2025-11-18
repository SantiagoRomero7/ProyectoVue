<template>
  <div class="form-wrapper">
    <!-- HEADER -->
    <div class="form-header">
      <div class="form-header-left">
        <div class="form-header-icon">
          <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="white">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 
                 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 
                 0 01-2 2z" />
          </svg>
        </div>

        <div>
          <h2 class="form-title">
            {{ isEdit ? "Editar Anexo" : "Crear Nuevo Anexo" }}
          </h2>
          <p class="form-subtitle">
            {{ isEdit ? "Modifica la información del anexo" : "Ingresa los datos para crear un nuevo anexo" }}
          </p>
        </div>
      </div>

      <router-link to="/annexes" class="btn-back">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver
      </router-link>
    </div>

    <!-- CARD -->
    <div class="form-card">
      <form @submit.prevent="handleSubmit">
        <!-- ALERTAS -->
        <transition name="fade">
          <div v-if="error" class="alert alert-error">
            {{ error }}
          </div>
        </transition>

        <transition name="fade">
          <div v-if="success" class="alert alert-success">
            {{ success }}
          </div>
        </transition>

        <!-- CAMPOS -->
        <div class="form-fields">
          <div class="form-group">
            <label class="label">Código *</label>
            <input
              v-model="form.code"
              type="text"
              class="input"
              placeholder="Ej: 001"
              required
            />
          </div>

          <div class="form-group">
            <label class="label">Nombre *</label>
            <input
              v-model="form.name"
              type="text"
              class="input"
              placeholder="Ej: IVA GENERADO"
              required
            />
          </div>
        </div>

        <!-- LÍNEAS -->
        <div class="form-section" style="margin-top:1.5rem;">
          <div class="section-header">
            <div>
              <h3 class="section-title">Líneas (Cuentas)</h3>
              <p class="section-subtitle">Añade las cuentas y porcentajes asociados al anexo</p>
            </div>
            <div>
              <button type="button" class="btn-primary" @click="addLine">Agregar línea</button>
            </div>
          </div>

          <div v-if="lines.length === 0" class="empty-sub">No hay líneas agregadas</div>

          <div v-for="(line, idx) in lines" :key="idx" style="display:flex;gap:0.6rem;margin-top:0.8rem;align-items:center;">
            <select v-model="line.code" class="input" style="flex:3">
              <option value="">-- Seleccionar cuenta --</option>
              <option v-for="acc in accounts" :key="acc.code" :value="acc.code">{{ acc.code }} - {{ acc.name }}</option>
            </select>

            <input v-model.number="line.percentage" type="number" min="0" max="100" class="input" style="flex:1" placeholder="%" />

            <button type="button" @click="removeLine(idx)" class="btn-secondary">Eliminar</button>
          </div>
        </div>

        <!-- ACCIONES -->
        <div class="actions">
          <button type="submit" class="btn-primary" :disabled="loading">
            <span v-if="loading">Guardando...</span>
            <span v-else>
              {{ isEdit ? "Actualizar Anexo" : "Crear Anexo" }}
            </span>
          </button>

          <router-link to="/annexes" class="btn-secondary">
            Cancelar
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAnnexesStore } from "../stores/annexes";
import { accountsService } from "../services/accountsService";
import { annexesService } from "../services/annexesService";

const route = useRoute();
const router = useRouter();
const store = useAnnexesStore();

const isEdit = ref(!!route.params.id);
const loading = ref(false);
const error = ref(null);
const success = ref(null);

const form = reactive({
  code: "",
  name: "",
});

// Lines (accounts) management
const lines = ref([]) // each: { code, percentage }
const accounts = ref([]) // available accounts to pick from

const loadAccounts = async () => {
  try {
    const res = await accountsService.chartOfAccounts()
    // res expected shape { data: [...] }
    accounts.value = res?.data || res || []
  } catch (err) {
    // non-fatal
    console.error('Error cargando cuentas', err)
  }
}

const loadAnnex = async () => {
  if (!isEdit.value) return;

  loading.value = true;
  try {
    await store.fetchAnnex(route.params.id);
    if (store.currentAnnex) {
      form.code = store.currentAnnex.code;
      form.name = store.currentAnnex.name;
      // populate lines from currentAnnex.accounts if present
      lines.value = (store.currentAnnex.accounts || []).map(a => ({ code: a.code, percentage: a.percentage }))
    }
  } catch (err) {
    error.value = err.message || "Error al cargar anexo";
  } finally {
    loading.value = false;
  }
};

const addLine = () => {
  lines.value.push({ code: '', percentage: 0 })
}

const removeLine = (index) => {
  lines.value.splice(index, 1)
}

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  success.value = null;

  try {
    let created
    if (isEdit.value) {
      created = await store.updateAnnex(route.params.id, { ...form });
      success.value = "Anexo actualizado correctamente";
    } else {
      created = await store.createAnnex({ ...form });
      success.value = "Anexo creado correctamente";
    }

    // Determine annexId from response or params
    const annexId = isEdit.value ? route.params.id : (created?.data?.id || created?.id)

    // If there are lines, call setAccounts
    if (lines.value.length && annexId) {
      // map to expected shape: { code, percentage }
      const payload = { annexId, accounts: lines.value.map(l => ({ code: l.code, percentage: Number(l.percentage) })) }
      await annexesService.setAccounts(payload)
    }

    // refresh and navigate
    await store.fetchAnnexes()
    setTimeout(() => router.push("/annexes"), 700);
  } catch (err) {
    error.value = err.message || "Error al guardar";
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await loadAccounts()
  await loadAnnex()
});
</script>

<style scoped>
/* WRAPPER */
.form-wrapper {
  max-width: 750px;
  margin: 0 auto;
  padding: 1rem;
  animation: fadeUp 0.4s ease;
}

/* HEADER ------------------- */
.form-header {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  padding: 1.8rem;
  border-radius: 1.3rem;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.35);
  margin-bottom: 2rem;
}

.form-header-left {
  display: flex;
  align-items: center;
  gap: 1.2rem;
}

.form-header-icon {
  background: rgba(255, 255, 255, 0.25);
  padding: 1rem;
  border-radius: 1rem;
  backdrop-filter: blur(6px);
  display: flex;
}

.form-title {
  font-size: 1.9rem;
  font-weight: 700;
}

.form-subtitle {
  opacity: 0.9;
}

/* BOTÓN VOLVER */
.btn-back {
  background: white;
  color: #2563eb;
  padding: 0.7rem 1.3rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  transition: 0.3s;
  text-decoration: none;
}

.btn-back:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(255, 255, 255, 0.4);
}

/* CARD ------------------- */
.form-card {
  background: white;
  padding: 2rem;
  border-radius: 1.3rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.06);
}

/* ALERTAS */
.alert {
  padding: 1rem 1.2rem;
  border-radius: 0.75rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.alert-error {
  background: #fee2e2;
  border: 1px solid #f87171;
  color: #991b1b;
}

.alert-success {
  background: #d1fae5;
  border: 1px solid #34d399;
  color: #065f46;
}

/* CAMPOS ------------------- */
.form-fields {
  display: grid;
  gap: 1.5rem;
}

.label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.4rem;
}

.input {
  width: 100%;
  padding: 0.9rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.8rem;
  background: #f9fafb;
  transition: 0.25s;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
  background: white;
}

/* ACCIONES ------------------- */
.actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  border: none;
  padding: 0.9rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(59,130,246,0.35);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: white;
  border: 2px solid #d1d5db;
  padding: 0.9rem 1.7rem;
  border-radius: 0.75rem;
  color: #374151;
  font-weight: 600;
  transition: 0.25s;
  text-decoration: none;
}

.btn-secondary:hover {
  background: #f3f4f6;
}

/* ANIMACIONES ------------------- */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
</style>
