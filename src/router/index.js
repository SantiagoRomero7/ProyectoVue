import { createRouter, createWebHistory } from 'vue-router'
import AnnexesList from '../views/AnnexesList.vue'
import AnnexesForm from '../views/AnnexesForm.vue'
import ReportsView from '../views/ReportsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/annexes'
  },
  {
    path: '/annexes',
    name: 'annexes-list',
    component: AnnexesList
  },
  {
    path: '/annexes/create',
    name: 'annexes-create',
    component: AnnexesForm
  },
  {
    path: '/annexes/edit/:id',
    name: 'annexes-edit',
    component: AnnexesForm,
    props: true
  },
  {
    path: '/reports',
    name: 'reports',
    component: ReportsView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router



