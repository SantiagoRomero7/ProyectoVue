import apiClient from './api'
import { API_ENDPOINTS } from '../config/api'

export const reportsService = {
  // Obtener reporte agrupado
  async getGrouped(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.grouped, { params })
    return response.data
  },

  // Exportar reporte agrupado a Excel
  async exportGroupedExcel(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.groupedExcel, {
      params,
      responseType: 'blob'
    })
    return response.data
  },

  // Exportar reporte agrupado a PDF
  async exportGroupedPdf(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.groupedPdf, {
      params,
      responseType: 'blob'
    })
    return response.data
  },

  // Obtener reporte detallado
  async getDetailed(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.detailed, { params })
    return response.data
  },

  // Exportar reporte detallado a Excel
  async exportDetailedExcel(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.detailedExcel, {
      params,
      responseType: 'blob'
    })
    return response.data
  },

  // Exportar reporte detallado a PDF
  async exportDetailedPdf(params) {
    const response = await apiClient.get(API_ENDPOINTS.reports.detailedPdf, {
      params,
      responseType: 'blob'
    })
    return response.data
  },

  // Función auxiliar para descargar archivos
  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }
}



