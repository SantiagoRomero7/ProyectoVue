import express from 'express'
import cors from 'cors'
import ExcelJS from 'exceljs'
import PDFDocument from 'pdfkit'

const app = express()
app.use(cors())
app.use(express.json())

// In-memory data
let accounts = [
  { code: '110505', name: 'Caja', nature: 'DEBIT' },
  { code: '111005', name: 'Banco', nature: 'DEBIT' },
  { code: '130505', name: 'Clientes', nature: 'DEBIT' },
  { code: '139905', name: 'Otros Cuentas', nature: 'DEBIT' }
]

let annexes = [
  {
    id: '1',
    code: 'A001',
    name: 'Anexo IVA',
    accounts: [ { code: '110505', percentage: 50, name: 'Caja', nature: 'DEBIT' } ]
  },
  {
    id: '2',
    code: 'A002',
    name: 'Anexo Retenciones',
    accounts: [ { code: '111005', percentage: 100, name: 'Banco', nature: 'DEBIT' } ]
  }
]

const PORT = 8080

// Helpers
const paginate = (items, page = 1, amount = 10) => {
  const p = Number(page) || 1
  const a = Number(amount) || 10
  const total = items.length
  const start = (p - 1) * a
  return {
    data: items.slice(start, start + a),
    pagination: { page: p, amount: a, total }
  }
}

// List annexes
app.get('/api/v1/accounting/annexes/list', (req, res) => {
  const { page, amount, search } = req.query
  let items = annexes.map(a => ({ ...a, linesCount: Array.isArray(a.accounts) ? a.accounts.length : 0 }))
  if (search) {
    const q = String(search).toLowerCase()
    items = items.filter(i => (i.code + ' ' + i.name).toLowerCase().includes(q))
  }
  const result = paginate(items, page, amount)
  res.json({ data: result.data, pagination: result.pagination })
})

// Get specific annex
app.get('/api/v1/accounting/annexes/specific/:id', (req, res) => {
  const a = annexes.find(x => x.id === req.params.id)
  if (!a) return res.status(404).json({ message: 'Anexo no encontrado' })
  res.json({ data: a })
})

// Create annex
app.post('/api/v1/accounting/annexes/create', (req, res) => {
  const { code, name } = req.body
  if (!code || !name) return res.status(400).json({ message: 'Código y nombre son requeridos' })
  const id = String(Date.now())
  const newA = { id, code, name, accounts: [] }
  annexes.push(newA)
  res.json({ data: newA })
})

// Update annex
app.put('/api/v1/accounting/annexes/edit/:id', (req, res) => {
  const idx = annexes.findIndex(x => x.id === req.params.id)
  if (idx === -1) return res.status(404).json({ message: 'Anexo no encontrado' })
  const { code, name } = req.body
  if (code !== undefined) annexes[idx].code = code
  if (name !== undefined) annexes[idx].name = name
  res.json({ data: annexes[idx] })
})

// Delete annex
app.delete('/api/v1/accounting/annexes/delete/:id', (req, res) => {
  const idx = annexes.findIndex(x => x.id === req.params.id)
  if (idx === -1) return res.status(404).json({ message: 'Anexo no encontrado' })
  annexes.splice(idx, 1)
  res.json({ message: 'Eliminado' })
})

// Set accounts for an annex
app.post('/api/v1/accounting/annexes/accounts/set', (req, res) => {
  const { annexId, accounts: accs } = req.body
  const a = annexes.find(x => x.id === String(annexId))
  if (!a) return res.status(404).json({ message: 'Anexo no encontrado' })
  // Normalize and enrich with name/nature
  a.accounts = (accs || []).map(it => {
    const found = accounts.find(c => c.code === it.code) || {}
    return { code: it.code, percentage: Number(it.percentage) || 0, name: found.name || '', nature: found.nature || '' }
  })
  res.json({ data: a.accounts })
})

// Chart of accounts
app.get('/api/v1/accounting/accounts/chart-of-accounts', (req, res) => {
  res.json({ data: accounts })
})

// Reports (simple mock)
app.get('/api/v1/accounting/reports/annexes/grouped', (req, res) => {
  const rows = annexes.map(a => ({ code: a.code, name: a.name, total: a.accounts.length }))
  res.json(rows)
})

app.get('/api/v1/accounting/reports/annexes/detailed', (req, res) => {
  const rows = []
  annexes.forEach(a => {
    a.accounts.forEach(acc => {
      rows.push({ annexCode: a.code, annexName: a.name, account: acc.code, accountName: acc.name, percentage: acc.percentage })
    })
  })
  res.json(rows)
})

// Export endpoints - generate real XLSX and PDF files
app.get('/api/v1/accounting/reports/annexes/grouped/excel', async (req, res) => {
  const rows = annexes.map(a => ({ code: a.code, name: a.name, total: a.accounts.length }))
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Anexos Agrupado')
  sheet.addRow(['Código', 'Nombre', 'Total Líneas'])
  rows.forEach(r => sheet.addRow([r.code, r.name, r.total]))
  const buffer = await workbook.xlsx.writeBuffer()
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  res.setHeader('Content-Disposition', 'attachment; filename="reporte_anexos_agrupado.xlsx"')
  res.send(Buffer.from(buffer))
})

app.get('/api/v1/accounting/reports/annexes/grouped/pdf', (req, res) => {
  const rows = annexes.map(a => ({ code: a.code, name: a.name, total: a.accounts.length }))
  const doc = new PDFDocument({ size: 'A4', margin: 40 })
  const chunks = []
  doc.on('data', (chunk) => chunks.push(chunk))
  doc.on('end', () => {
    const result = Buffer.concat(chunks)
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="reporte_anexos_agrupado.pdf"')
    res.send(result)
  })
  doc.fontSize(16).text('Reporte Anexos - Agrupado', { align: 'center' })
  doc.moveDown()
  doc.fontSize(12)
  rows.forEach(r => {
    doc.text(`${r.code} - ${r.name}  |  Total líneas: ${r.total}`)
  })
  doc.end()
})

app.get('/api/v1/accounting/reports/annexes/detailed/excel', async (req, res) => {
  const rows = []
  annexes.forEach(a => {
    a.accounts.forEach(acc => {
      rows.push({ annexCode: a.code, annexName: a.name, account: acc.code, accountName: acc.name, percentage: acc.percentage })
    })
  })
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Anexos Detallado')
  sheet.addRow(['Anexo Código', 'Anexo Nombre', 'Cuenta', 'Nombre Cuenta', 'Porcentaje'])
  rows.forEach(r => sheet.addRow([r.annexCode, r.annexName, r.account, r.accountName, r.percentage]))
  const buffer = await workbook.xlsx.writeBuffer()
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  res.setHeader('Content-Disposition', 'attachment; filename="reporte_anexos_detallado.xlsx"')
  res.send(Buffer.from(buffer))
})

app.get('/api/v1/accounting/reports/annexes/detailed/pdf', (req, res) => {
  const rows = []
  annexes.forEach(a => {
    a.accounts.forEach(acc => {
      rows.push({ annexCode: a.code, annexName: a.name, account: acc.code, accountName: acc.name, percentage: acc.percentage })
    })
  })
  const doc = new PDFDocument({ size: 'A4', margin: 40 })
  const chunks = []
  doc.on('data', (chunk) => chunks.push(chunk))
  doc.on('end', () => {
    const result = Buffer.concat(chunks)
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="reporte_anexos_detallado.pdf"')
    res.send(result)
  })
  doc.fontSize(16).text('Reporte Anexos - Detallado', { align: 'center' })
  doc.moveDown()
  doc.fontSize(12)
  rows.forEach(r => {
    doc.text(`${r.annexCode} - ${r.annexName} | Cuenta: ${r.account} ${r.accountName} | %: ${r.percentage}`)
    doc.moveDown(0.2)
  })
  doc.end()
})

app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`)
})
