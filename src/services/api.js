import axios from 'axios'
import { API_CONFIG } from '../config/api'

// Crear instancia de axios
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para agregar parámetros comunes
apiClient.interceptors.request.use((config) => {
  // Siempre agregar companyId
  if (config.params) {
    config.params.companyId = config.params.companyId || API_CONFIG.companyId
  } else {
    config.params = {
      companyId: API_CONFIG.companyId
    }
  }
  
  // Solo agregar fiscalYear si la URL lo requiere
  // Endpoints que NO necesitan fiscalYear: create, list, get, update, delete
  // Endpoints que SÍ necesitan fiscalYear: setAccounts, reports, accounts
  const url = config.url || ''
  const needsFiscalYear = 
    url.includes('/accounts/') || 
    url.includes('/reports/') || 
    url.includes('/accounts/set')
  
  if (needsFiscalYear && !config.params.fiscalYear) {
    config.params.fiscalYear = API_CONFIG.fiscalYear
  }
  
  return config
})

// Interceptor para manejar errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      console.error('Error de API:', error.response.data)
      
      // Extraer mensaje de error de la respuesta
      let errorMessage = 'Error en la petición'
      const responseData = error.response.data
      
      if (responseData?.message) {
        errorMessage = responseData.message
      } else if (responseData?.error) {
        errorMessage = responseData.error
      } else if (Array.isArray(responseData?.response) && responseData.response.length > 0) {
        // Si hay un array de errores, tomar el primero
        const firstError = responseData.response[0]
        errorMessage = firstError.message || firstError.error || JSON.stringify(firstError)
      } else if (typeof responseData === 'string') {
        errorMessage = responseData
      }
      
      return Promise.reject({
        message: errorMessage,
        status: error.response.status,
        data: error.response.data
      })
    } else if (error.request) {
      // La petición se hizo pero no se recibió respuesta
      console.error('Error de red:', error.request)
      return Promise.reject({
        message: 'Error de conexión. Por favor, verifica tu conexión a internet.',
        status: 0
      })
    } else {
      // Algo pasó al configurar la petición
      console.error('Error:', error.message)
      return Promise.reject({
        message: error.message || 'Error desconocido',
        status: 0
      })
    }
  }
)

export default apiClient




