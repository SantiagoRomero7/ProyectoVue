import apiClient from './api'
import { API_ENDPOINTS } from '../config/api'

export const accountsService = {
  // Obtener el catálogo completo (con paginado opcional)
  async chartOfAccounts(params = {}) {
    const response = await apiClient.get(API_ENDPOINTS.accounts.chartOfAccounts, { params })
    return response.data
  },

  // Obtener auxiliares u otras cuentas si es necesario
  async auxiliaries(params = {}) {
    const response = await apiClient.get(API_ENDPOINTS.accounts.auxiliaries, { params })
    return response.data
  }
}
