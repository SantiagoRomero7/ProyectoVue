import { defineStore } from 'pinia'
import { annexesService } from '../services/annexesService'

export const useAnnexesStore = defineStore('annexes', {
  state: () => ({
    annexes: [],
    currentAnnex: null,
    loading: false,
    error: null,
    pagination: {
      page: 1,
      amount: 10,
      total: 0
    }
  }),

  actions: {
    async fetchAnnexes(params = {}) {
      this.loading = true
      this.error = null
      try {
        const response = await annexesService.list({
          page: this.pagination.page,
          amount: this.pagination.amount,
          ...params
        })
        this.annexes = response.data || response.items || []
        if (response.pagination) {
          this.pagination = { ...this.pagination, ...response.pagination }
        }
        return response
      } catch (error) {
        this.error = error.message || 'Error al cargar los anexos'
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchAnnex(id) {
      this.loading = true
      this.error = null
      try {
        const response = await annexesService.get(id)
        this.currentAnnex = response.data || response
        return response
      } catch (error) {
        this.error = error.message || 'Error al cargar el anexo'
        throw error
      } finally {
        this.loading = false
      }
    },

    async createAnnex(data) {
      this.loading = true
      this.error = null
      try {
        const response = await annexesService.create(data)
        await this.fetchAnnexes()
        return response
      } catch (error) {
        this.error = error.message || 'Error al crear el anexo'
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateAnnex(id, data) {
      this.loading = true
      this.error = null
      try {
        const response = await annexesService.update(id, data)
        await this.fetchAnnexes()
        return response
      } catch (error) {
        this.error = error.message || 'Error al actualizar el anexo'
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteAnnex(id) {
      this.loading = true
      this.error = null
      try {
        const response = await annexesService.delete(id)
        await this.fetchAnnexes()
        return response
      } catch (error) {
        this.error = error.message || 'Error al eliminar el anexo'
        throw error
      } finally {
        this.loading = false
      }
    },

    setPage(page) {
      this.pagination.page = page
    },

    clearError() {
      this.error = null
    }
  }
})



