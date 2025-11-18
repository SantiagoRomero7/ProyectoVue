// Configuración de la API
export const API_CONFIG = {
  // Cambiar esta URL por la URL base de la API cuando esté disponible
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://63fgqq06-8080.use.devtunnels.ms',
  companyId: 'b5727c8f-7c0e-46d0-969c-8d4f6b0e21d7',
  fiscalYear: 2025,
  timeout: 30000
}

export const API_ENDPOINTS = {
  // Anexos
  annexes: {
    list: '/api/v1/accounting/annexes/list',
    create: '/api/v1/accounting/annexes/create',
    get: (id) => `/api/v1/accounting/annexes/specific/${id}`,
    update: (id) => `/api/v1/accounting/annexes/edit/${id}`,
    delete: (id) => `/api/v1/accounting/annexes/delete/${id}`,
    setAccounts: '/api/v1/accounting/annexes/accounts/set'
  },
  // Reportes
  reports: {
    grouped: '/api/v1/accounting/reports/annexes/grouped',
    groupedExcel: '/api/v1/accounting/reports/annexes/grouped/excel',
    groupedPdf: '/api/v1/accounting/reports/annexes/grouped/pdf',
    detailed: '/api/v1/accounting/reports/annexes/detailed',
    detailedExcel: '/api/v1/accounting/reports/annexes/detailed/excel',
    detailedPdf: '/api/v1/accounting/reports/annexes/detailed/pdf'
  },
  // Cuentas
  accounts: {
    chartOfAccounts: '/api/v1/accounting/accounts/chart-of-accounts',
    auxiliaries: '/api/v1/accounting/accounts/auxiliaries'
  }
}



