import Acceuil from '@/views/Acceuil.vue'
import ActuBenin from '@/views/ActuBenin.vue'
import ActuInter from '@/views/ActuInter.vue'
import Apropos from '@/views/Apropos.vue'
import Blog from '@/views/Blog.vue'
import Contact from '@/views/Contact.vue'
import Infos from '@/views/Infos.vue'
import Login from '@/views/Login.vue'

import Modal from '@/views/Modal.vue'
import Services from '@/views/Services.vue'
import Sign from '@/views/Sign.vue'

import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/acceuil',
    component: Acceuil,
  },
  {
    path: '/apropos',
    component: Apropos,
  },
  {
    path: '/contact',
    component: Contact,
  },
  {
    path: '/blog',
    component: Blog,
    children: [
      {
        path: '',
        name: 'infos',
        component: Infos
      },
      {
        path: 'actubenin',
        name: 'actubenin',
        component: ActuBenin
      },
      {
        path: 'actuinter',
        name: 'actuinter',
        component: ActuInter
      }
    ]
  },
  {
    path: '/services',
    component: Services,
  },
  {
    path: '/modal/:id',
    name: 'myblog',
    component: Modal,
  },
  {
    path: '/sign',
    component: Sign,
  },
  {
    path: '/',
    name: 'login',
    component: Login
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
