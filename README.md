# Prueba Técnica Frontend Junior - Optimun Soft

Aplicación web desarrollada con Vue 3 para la gestión de anexos contables y generación de reportes.

## 📋 Tabla de Contenidos

- [Requisitos Previos](#-requisitos-previos)
- [Instalación Paso a Paso](#-instalación-paso-a-paso)
- [Configuración](#-configuración)
- [Ejecución del Proyecto](#-ejecución-del-proyecto)
- [Cómo Probar la Aplicación](#-cómo-probar-la-aplicación)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Funcionalidades Detalladas](#-funcionalidades-detalladas)
- [Troubleshooting](#-troubleshooting)

## 🔧 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** versión 18 o superior
  - Verificar instalación: `node --version`
  - Descargar desde: https://nodejs.org/
  
- **npm** (viene con Node.js) o **yarn**
  - Verificar instalación: `npm --version`

## 🚀 Instalación Paso a Paso

### Paso 1: Verificar que estás en el directorio correcto

Abre tu terminal (PowerShell, CMD, o Git Bash) y navega a la carpeta del proyecto:

```bash
cd C:\Users\Asus\OneDrive\Desktop\ProyectoVue
```

### Paso 2: Instalar las dependencias

Ejecuta el siguiente comando para instalar todas las dependencias necesarias:

```bash
npm install
```

**¿Qué hace este comando?**
- Lee el archivo `package.json`
- Descarga e instala todas las librerías necesarias (Vue, Router, Pinia, Axios, etc.)
- Crea la carpeta `node_modules` con todas las dependencias

**Tiempo estimado:** 2-5 minutos (depende de tu conexión a internet)

**Si encuentras errores:**
- Asegúrate de tener Node.js instalado correctamente
- Intenta eliminar `node_modules` y `package-lock.json` y vuelve a ejecutar `npm install`
- Si usas Windows, ejecuta la terminal como Administrador

### Paso 3: Configurar la URL de la API

Crea un archivo llamado `.env` en la raíz del proyecto (mismo nivel que `package.json`).

**En Windows (PowerShell):**
```powershell
New-Item -Path .env -ItemType File
```

**O manualmente:**
1. Crea un nuevo archivo de texto
2. Nómbralo `.env` (sin extensión .txt)
3. Agrega el siguiente contenido:

```env
VITE_API_BASE_URL=http://localhost:8080
```

**⚠️ IMPORTANTE:** 
- Reemplaza `https://api.optimunsoft.co` con la URL real de la API que te proporcionaron
- Si no tienes la URL aún, puedes dejar una URL de prueba o comentar esta línea
- El archivo `.env` NO debe subirse a Git (ya está en `.gitignore`)

### Paso 4: Verificar la estructura

Tu proyecto debería verse así:

```
ProyectoVue/
├── node_modules/          (se crea después de npm install)
├── src/
│   ├── components/
│   ├── config/
│   ├── router/
│   ├── services/
│   ├── stores/
│   ├── views/
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── .env                   (lo creaste en el paso 3)
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## ▶️ Ejecución del Proyecto

### Modo Desarrollo

Para ejecutar el proyecto en modo desarrollo (con hot-reload):

```bash
npm run dev
```

Si quieres desarrollar sin una API externa, usa el mock local incluido. En una terminal ejecuta:

```powershell
npm run mock
```

Esto levantará un servidor mock en `http://localhost:8080` que responde a todos los endpoints usados por la app.

**¿Qué deberías ver?**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Pasos siguientes:**
1. Abre tu navegador web (Chrome, Firefox, Edge, etc.)
2. Ve a: `http://localhost:3000`
3. Deberías ver la aplicación funcionando

**Características del modo desarrollo:**
- ✅ Cambios en el código se reflejan automáticamente (hot-reload)
- ✅ Errores se muestran en la consola del navegador
- ✅ No es necesario reiniciar el servidor

**Para detener el servidor:**
- Presiona `Ctrl + C` en la terminal

### Modo Producción (Build)

Para crear una versión optimizada para producción:

```bash
npm run build
```

Esto creará una carpeta `dist/` con los archivos optimizados.

Para previsualizar la build de producción:

```bash
npm run preview
```

## 🧪 Cómo Probar la Aplicación

### 1. Probar la Gestión de Anexos

#### Listar Anexos
1. Al abrir la aplicación, deberías estar en la página de "Anexos"
2. Verás una tabla con los anexos existentes (si hay datos en la API)
3. Si no hay datos, verás el mensaje "No hay anexos disponibles"

#### Buscar Anexos
1. En la barra de búsqueda, escribe parte del nombre o código
2. La búsqueda se ejecuta automáticamente después de 500ms
3. La tabla se actualiza con los resultados filtrados

#### Crear un Nuevo Anexo
1. Haz clic en el botón **"+ Nuevo Anexo"**
2. Completa el formulario:
   - **Código**: Ejemplo: "001"
   - **Nombre**: Ejemplo: "IVA GENERADO"
3. Haz clic en **"Crear"**
4. Si todo está bien, verás un mensaje de éxito y serás redirigido a la lista

**⚠️ Si hay errores:**
- Verifica que la URL de la API esté correcta en el archivo `.env`
- Revisa la consola del navegador (F12) para ver los errores
- Asegúrate de que el servidor de la API esté funcionando

#### Editar un Anexo
1. En la lista de anexos, haz clic en el botón **"Editar"** del anexo que quieres modificar
2. Modifica los campos que necesites
3. Haz clic en **"Actualizar"**
4. Verás un mensaje de éxito y serás redirigido

#### Eliminar un Anexo
1. En la lista, haz clic en el botón **"Eliminar"** (rojo)
2. Confirma la eliminación en el diálogo
3. El anexo será eliminado y la lista se actualizará

### 2. Probar los Reportes

#### Acceder a Reportes
1. Haz clic en **"📊 Reportes"** en el menú de navegación
2. O desde la lista de anexos, haz clic en **"Ver Reportes"** de cualquier anexo

#### Configurar Filtros
1. **Selecciona un Anexo**: Elige de la lista desplegable
2. **Fecha Inicio**: Selecciona la fecha de inicio (por defecto es el primer día del mes actual)
3. **Fecha Fin**: Selecciona la fecha de fin (por defecto es el último día del mes actual)
4. **Tipo de Reporte**: Elige entre "Agrupado" o "Detallado"

#### Generar Reporte
1. Haz clic en **"Generar Reporte"**
2. Espera a que se cargue (verás un spinner)
3. Si hay datos, verás una tabla con los resultados
4. Si no hay datos, verás un mensaje informativo

#### Exportar Reporte
1. Después de generar un reporte, aparecerán los botones de exportación
2. **Exportar Excel**: Descarga un archivo `.xlsx`
3. **Exportar PDF**: Descarga un archivo `.pdf`
4. Los archivos se descargarán automáticamente en tu carpeta de descargas

### 3. Navegación

- **📋 Anexos**: Lista y gestión de anexos
- **📊 Reportes**: Generación y exportación de reportes

## 📦 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   └── Navigation.vue   # Barra de navegación
├── config/              # Configuraciones
│   └── api.js          # Configuración de endpoints y parámetros
├── router/              # Configuración de rutas
│   └── index.js        # Definición de todas las rutas
├── services/            # Servicios para consumir la API
│   ├── api.js          # Cliente HTTP configurado (axios)
│   ├── annexesService.js    # Servicios de anexos
│   └── reportsService.js    # Servicios de reportes
├── stores/              # Stores de Pinia (gestión de estado)
│   └── annexes.js      # Store para manejar el estado de anexos
├── views/               # Vistas principales (páginas)
│   ├── AnnexesList.vue      # Lista de anexos
│   ├── AnnexesForm.vue      # Formulario crear/editar
│   └── ReportsView.vue     # Vista de reportes
├── App.vue              # Componente raíz de la aplicación
├── main.js              # Punto de entrada (inicializa Vue)
└── style.css            # Estilos globales
```

## 🔍 Funcionalidades Detalladas

### Gestión de Anexos

| Funcionalidad | Descripción | Endpoint Utilizado |
|--------------|-------------|-------------------|
| **Listar** | Muestra todos los anexos con paginación | `GET /api/v1/accounting/annexes/list` |
| **Buscar** | Filtra anexos por código o nombre | `GET /api/v1/accounting/annexes/list?search=...` |
| **Crear** | Crea un nuevo anexo | `POST /api/v1/accounting/annexes/create` |
| **Editar** | Actualiza un anexo existente | `PUT /api/v1/accounting/annexes/edit/:id` |
| **Eliminar** | Elimina un anexo | `DELETE /api/v1/accounting/annexes/delete/:id` |
| **Ver Detalle** | Obtiene información de un anexo específico | `GET /api/v1/accounting/annexes/specific/:id` |

### Reportes

| Tipo | Descripción | Endpoint |
|------|---------------|----------|
| **Agrupado** | Muestra datos resumidos/agrupados | `GET /api/v1/accounting/reports/annexes/grouped` |
| **Detallado** | Muestra todas las transacciones | `GET /api/v1/accounting/reports/annexes/detailed` |
| **Excel Agrupado** | Exporta reporte agrupado a Excel | `GET /api/v1/accounting/reports/annexes/grouped/excel` |
| **PDF Agrupado** | Exporta reporte agrupado a PDF | `GET /api/v1/accounting/reports/annexes/grouped/pdf` |
| **Excel Detallado** | Exporta reporte detallado a Excel | `GET /api/v1/accounting/reports/annexes/detailed/excel` |
| **PDF Detallado** | Exporta reporte detallado a PDF | `GET /api/v1/accounting/reports/annexes/detailed/pdf` |

### Parámetros Automáticos

Todas las peticiones incluyen automáticamente:
- `companyId`: `b5727c8f-7c0e-46d0-969c-8d4f6b0e21d7`
- `fiscalYear`: `2025`

Estos se configuran en `src/config/api.js` y se agregan mediante interceptores de axios.

## 🐛 Troubleshooting (Solución de Problemas)

### Problema: "npm: command not found"

**Solución:**
- Instala Node.js desde https://nodejs.org/
- Reinicia tu terminal después de la instalación
- Verifica con `node --version` y `npm --version`

### Problema: "Error: Cannot find module"

**Solución:**
```bash
# Elimina node_modules y package-lock.json
rm -rf node_modules package-lock.json

# En Windows PowerShell:
Remove-Item -Recurse -Force node_modules, package-lock.json

# Vuelve a instalar
npm install
```

### Problema: El servidor no inicia (puerto ocupado)

**Solución:**
- El puerto 3000 está ocupado, cambia el puerto en `vite.config.js`:
```js
server: {
  port: 3001,  // Cambia a otro puerto
  open: true
}
```

### Problema: "Network Error" o errores de CORS

**Solución:**
- Verifica que la URL en `.env` sea correcta
- Asegúrate de que el servidor de la API esté funcionando
- Si la API está en otro dominio, puede necesitar configuración CORS en el backend
- Revisa la consola del navegador (F12) para más detalles del error

### Problema: Los datos no se cargan

**Solución:**
1. Abre las herramientas de desarrollador (F12)
2. Ve a la pestaña "Network" (Red)
3. Recarga la página
4. Busca las peticiones que fallan (aparecen en rojo)
5. Revisa la respuesta del error
6. Verifica que los parámetros `companyId` y `fiscalYear` sean correctos

### Problema: Los estilos no se aplican

**Solución:**
- Asegúrate de que `src/style.css` esté importado en `src/main.js`
- Limpia la caché del navegador (Ctrl + Shift + R)
- Verifica que no haya errores en la consola

### Problema: Las rutas no funcionan (404)

**Solución:**
- Verifica que `vue-router` esté instalado: `npm list vue-router`
- Asegúrate de que el router esté configurado en `src/main.js`
- Revisa `src/router/index.js` para ver las rutas definidas

## 📝 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Crea una versión optimizada para producción en `dist/` |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Ejecuta el linter para verificar errores de código |

## 🔒 Buenas Prácticas Implementadas

1. ✅ **Separación de responsabilidades**: Servicios, stores y componentes separados
2. ✅ **Manejo de errores**: Interceptores de axios para manejo centralizado
3. ✅ **Validación de formularios**: Validación en el cliente antes de enviar
4. ✅ **Loading states**: Indicadores de carga en todas las operaciones asíncronas
5. ✅ **Mensajes de feedback**: Alertas de éxito y error para el usuario
6. ✅ **Código limpio**: Nombres descriptivos, funciones pequeñas, comentarios donde es necesario
7. ✅ **Responsive design**: La interfaz se adapta a diferentes tamaños de pantalla
8. ✅ **Accesibilidad**: Uso de etiquetas semánticas y estructura clara

## 📞 Información de Contacto

Si tienes dudas sobre la prueba técnica:
- **Email**: adrian.araque@optimunsoft.co
- **Teléfono**: +57 3132476190 (8 a.m -> 5 p.m)

## 📅 Fecha de Entrega

**Fecha límite**: Martes 18 de noviembre de 2025 - 11:00 a.m

**Medio de entrega**: Correo electrónico a adrian.araque@optimunsoft.co

---

## 🎯 Resumen Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo .env con la URL de la API
# (crear archivo .env y agregar: VITE_API_BASE_URL=https://tu-api-url.com)

# 3. Ejecutar en desarrollo
npm run mock    # (opcional) inicia el mock server en http://localhost:8080
npm run dev

# 4. Abrir en el navegador
# http://localhost:5173
```

¡Listo! 🚀 Tu aplicación debería estar funcionando.
