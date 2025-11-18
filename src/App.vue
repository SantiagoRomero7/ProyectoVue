<template>
  <div id="app" class="app-wrapper">

    <!-- HEADER PRINCIPAL -->
    <header class="main-header">
      <div class="header-content">
        <div class="header-left">
          <div class="header-logo">
            <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="white">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 17v-6a2 2 0 012-2h6m0 
                  0l-4-4m4 4l-4 4m1 6H6a2 
                  2 0 01-2-2V7a2 2 0 
                  012-2h6" />
            </svg>
          </div>

          <div class="header-texts">
            <h1 class="app-title">Prueba Técnica - Optimun Soft</h1>
            <p class="app-subtitle">Gestión de Anexos Contables</p>
          </div>
        </div>
      </div>
    </header>

    <!-- NAVIGATION -->
    <Navigation />

    <!-- CONTENIDO -->
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Navigation from './components/Navigation.vue'
</script>

<style scoped>
/* WRAPPER */
.app-wrapper {
  min-height: 100vh;
  background: #f3f4f6;
  display: flex;
  flex-direction: column;
}

/* HEADER */
.main-header {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  padding: 2.2rem 1.5rem;
  box-shadow: 0 6px 20px rgba(29, 78, 216, 0.35);
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-content {
  max-width: 1400px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-logo {
  background: rgba(255,255,255,0.25);
  padding: 0.9rem;
  border-radius: 0.9rem;
  backdrop-filter: blur(6px);
  box-shadow: 0 4px 10px rgba(255,255,255,0.25);
}

.app-title {
  margin: 0;
  font-size: 1.9rem;
  font-weight: 700;
  color: white;
}

.app-subtitle {
  margin: 0;
  color: rgba(255,255,255,0.85);
  font-size: 1rem;
  font-weight: 500;
}

/* MAIN */
.app-main {
  max-width: 1400px;
  width: 100%;
  margin: 2.5rem auto;
  padding: 0 1.5rem;
  animation: fadeIn 0.3s ease-out;
}

/* ANIMATION */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
