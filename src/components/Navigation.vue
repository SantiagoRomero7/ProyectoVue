<template>
  <nav class="navigation-container">
    <!-- Navigation wrapper con efecto glass -->
    <div class="navigation-content">
      <!-- Logo/Brand -->
      <div class="brand">
        <div class="brand-icon">
          <svg class="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <span class="brand-text">Módulos</span>
      </div>

      <!-- Navigation Links -->
      <div class="nav-links-container">
        <!-- Anexos Link -->
        <router-link
          to="/annexes"
          class="nav-link"
          :class="{ active: $route.path.startsWith('/annexes') }"
        >
          <div class="nav-link-content">
            <div class="nav-link-icon">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span class="nav-link-text">Anexos</span>
            <span class="nav-link-badge" v-if="$route.path.startsWith('/annexes')">Activo</span>
          </div>
          <!-- Active indicator -->
          <div class="active-indicator"></div>
        </router-link>

        <!-- Reportes Link -->
        <router-link
          to="/reports"
          class="nav-link"
          :class="{ active: $route.path === '/reports' }"
        >
          <div class="nav-link-content">
            <div class="nav-link-icon">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span class="nav-link-text">Reportes</span>
            <span class="nav-link-badge" v-if="$route.path === '/reports'">Activo</span>
          </div>
          <!-- Active indicator -->
          <div class="active-indicator"></div>
        </router-link>
      </div>

      <!-- Right side actions (opcional) -->
      <div class="nav-actions">
        <button class="action-btn" title="Búsqueda rápida">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button class="action-btn" title="Notificaciones">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span class="notification-dot"></span>
        </button>
      </div>
    </div>

    <!-- Decorative line con gradiente -->
    <div class="nav-decoration"></div>
  </nav>
</template>

<script setup>
// Componente de navegación mejorado
</script>

<style scoped>
.navigation-container {
  position: sticky;
  top: 64px; /* Altura del header principal */
  z-index: 30;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.98));
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(229, 231, 235, 0.8);
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.navigation-container:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.navigation-content {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
}

/* Brand Section */
.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-right: 2rem;
  border-right: 2px solid #e5e7eb;
}

.brand-icon {
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
  transition: all 0.3s ease;
}

.brand-icon:hover {
  transform: scale(1.05) rotate(5deg);
  box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.4);
}

.brand-icon svg {
  color: white;
}

.brand-text {
  font-weight: 700;
  font-size: 0.875rem;
  color: #1f2937;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Navigation Links Container */
.nav-links-container {
  flex: 1;
  display: flex;
  gap: 0.5rem;
}

/* Navigation Link */
.nav-link {
  position: relative;
  text-decoration: none;
  border-radius: 0.75rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.nav-link-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  position: relative;
  z-index: 1;
}

.nav-link-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border-radius: 0.5rem;
  transition: all 0.3s ease;
  color: #6b7280;
}

.nav-link-text {
  font-weight: 600;
  font-size: 0.95rem;
  color: #4b5563;
  transition: all 0.3s ease;
}

.nav-link-badge {
  padding: 0.25rem 0.625rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border-radius: 9999px;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3);
  animation: pulse-badge 2s ease-in-out infinite;
}

@keyframes pulse-badge {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

/* Active Indicator */
.active-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
  transform: scaleX(0);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 9999px 9999px 0 0;
}

/* Hover States */
.nav-link:hover {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  transform: translateY(-2px);
}

.nav-link:hover .nav-link-icon {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  transform: scale(1.1) rotate(5deg);
}

.nav-link:hover .nav-link-text {
  color: #1d4ed8;
}

/* Active State */
.nav-link.active {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
  box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.2);
}

.nav-link.active .nav-link-icon {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: white;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.4);
}

.nav-link.active .nav-link-text {
  color: #1e40af;
  font-weight: 700;
}

.nav-link.active .active-indicator {
  transform: scaleX(1);
}

/* Navigation Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-left: 1rem;
  border-left: 2px solid #e5e7eb;
}

.action-btn {
  position: relative;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-color: #3b82f6;
  color: #2563eb;
  transform: scale(1.05);
  box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.2);
}

.action-btn:active {
  transform: scale(0.95);
}

.notification-dot {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 0.5rem;
  height: 0.5rem;
  background: #ef4444;
  border: 2px solid white;
  border-radius: 9999px;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.2);
  }
}

/* Decorative Line */
.nav-decoration {
  height: 2px;
  background: linear-gradient(90deg, 
    transparent 0%, 
    #3b82f6 20%, 
    #2563eb 50%, 
    #3b82f6 80%, 
    transparent 100%
  );
  animation: shimmer 3s ease-in-out infinite;
  background-size: 200% 100%;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .navigation-content {
    padding: 0.75rem 1rem;
    gap: 1rem;
  }

  .brand {
    padding-right: 1rem;
  }

  .brand-text {
    display: none;
  }

  .nav-links-container {
    gap: 0.25rem;
  }

  .nav-link-content {
    padding: 0.625rem 1rem;
    gap: 0.5rem;
  }

  .nav-link-text {
    font-size: 0.875rem;
  }

  .nav-link-badge {
    display: none;
  }

  .nav-actions {
    padding-left: 0.5rem;
  }

  .action-btn {
    width: 2.25rem;
    height: 2.25rem;
  }
}

/* Animación de entrada */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.navigation-container {
  animation: slideDown 0.3s ease-out;
}
</style>