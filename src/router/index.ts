import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  // 前台路由
  {
    path: '/',
    name: 'home',
    component: () => import('../views/front/home/Index.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/front/login/Login.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/front/login/Login.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/front/profile/Index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/teacher/:id',
    name: 'teacherDetail',
    component: () => import('../views/front/teacher/Detail.vue')
  },
  {
    path: '/apply',
    name: 'apply',
    component: () => import('../views/front/apply/Index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/chat',
    name: 'chat',
    component: () => import('../views/front/chat/Index.vue'),
    meta: { requiresAuth: true }
  },

  // 管理员路由
  {
    path: '/admin',
    redirect: '/admin/system'
  },
  {
    path: '/admin/system',
    name: 'adminSystem',
    component: () => import('../views/admin/system/Index.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/teacher',
    name: 'adminTeacher',
    component: () => import('../views/admin/teacher/Index.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/user',
    name: 'adminUser',
    component: () => import('../views/admin/user/Index.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/message',
    name: 'adminMessage',
    component: () => import('../views/admin/message/Index.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },

  // 404路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：验证登录和管理员权限
router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  const isAdmin = localStorage.getItem('role') === 'admin'

  if (to.meta.requiresAuth && !isLogin) {
    next('/login')
  } else if (to.meta.isAdmin && !isAdmin) {
    next('/')
  } else {
    next()
  }
})

export default router
