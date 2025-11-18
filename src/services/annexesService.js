import apiClient from './api'
import { API_ENDPOINTS } from '../config/api'

export const annexesService = {
  // Listar anexos
  async list(params = {}) {
    const response = await apiClient.get(API_ENDPOINTS.annexes.list, { params })
    return response.data
  },

  // Obtener un anexo específico
  async get(id) {
    const response = await apiClient.get(API_ENDPOINTS.annexes.get(id))
    return response.data
  },

  // Crear anexo
  async create(data) {
    const response = await apiClient.post(API_ENDPOINTS.annexes.create, data)
    return response.data
  },

  // Actualizar anexo
  async update(id, data) {
    const response = await apiClient.put(API_ENDPOINTS.annexes.update(id), data)
    return response.data
  },

  // Eliminar anexo
  async delete(id) {
    const response = await apiClient.delete(API_ENDPOINTS.annexes.delete(id))
    return response.data
  },

  // Asignar cuentas a un anexo
  async setAccounts(data) {
    const response = await apiClient.post(API_ENDPOINTS.annexes.setAccounts, data)
    return response.data
  }
}



