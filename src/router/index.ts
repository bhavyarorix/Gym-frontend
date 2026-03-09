import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/auth/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    // {
    //   path: '/register',
    //   name: 'register',
    //   component: () => import('@/views/auth/RegisterView.vue'),
    //   meta: { requiresGuest: true }
    // },
    // {
    //   path: '/member',
    //   component: () => import('@/layouts/MemberLayout.vue'),
    //   meta: { requiresAuth: true, role: 'MEMBER' },
    //   children: [
    //     {
    //       path: 'dashboard',
    //       name: 'member-dashboard',
    //       component: () => import('@/views/member/DashboardView.vue')
    //     },
    //     {
    //       path: 'profile',
    //       name: 'member-profile',
    //       component: () => import('@/views/member/ProfileView.vue')
    //     },
    //     {
    //       path: 'attendance',
    //       name: 'member-attendance',
    //       component: () => import('@/views/member/AttendanceView.vue')
    //     },
    //     {
    //       path: 'payments',
    //       name: 'member-payments',
    //       component: () => import('@/views/member/PaymentsView.vue')
    //     }
    //   ]
    // },
    // {
    //   path: '/trainer',
    //   component: () => import('@/layouts/TrainerLayout.vue'),
    //   meta: { requiresAuth: true, role: 'TRAINER' },
    //   children: [
    //     {
    //       path: 'dashboard',
    //       name: 'trainer-dashboard',
    //       component: () => import('@/views/trainer/DashboardView.vue')
    //     },
    //     {
    //       path: 'members',
    //       name: 'trainer-members',
    //       component: () => import('@/views/trainer/MembersView.vue')
    //     },
    //     {
    //       path: 'sessions',
    //       name: 'trainer-sessions',
    //       component: () => import('@/views/trainer/SessionsView.vue')
    //     }
    //   ]
    // },
    // {
    //   path: '/admin',
    //   component: () => import('@/layouts/AdminLayout.vue'),
    //   meta: { requiresAuth: true, role: 'ADMIN' },
    //   children: [
    //     {
    //       path: 'dashboard',
    //       name: 'admin-dashboard',
    //       component: () => import('@/views/admin/DashboardView.vue')
    //     },
    //     {
    //       path: 'users',
    //       name: 'admin-users',
    //       component: () => import('@/views/admin/UsersView.vue')
    //     },
    //     {
    //       path: 'memberships',
    //       name: 'admin-memberships',
    //       component: () => import('@/views/admin/MembershipsView.vue')
    //     },
    //     {
    //       path: 'reports',
    //       name: 'admin-reports',
    //       component: () => import('@/views/admin/ReportsView.vue')
    //     }
    //   ]
    // },
    // {
    //   path: '/:pathMatch(.*)*',
    //   name: 'not-found',
    //   component: () => import('@/views/error/404View.vue')
    // }
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest)
  const requiredRole = to.meta.role as string | undefined

  // Check if token is valid
  if (authStore.token) {
    authStore.checkAuth()
  }

  if (requiresAuth && !authStore.isAuthenticated) {
    // Redirect to login if not authenticated
    next('/login')
  } else if (requiresGuest && authStore.isAuthenticated) {
    // Redirect to role-appropriate dashboard if already logged in
    const role = authStore.userRole
    if (role === 'ADMIN') next('/admin/dashboard')
    else if (role === 'TRAINER') next('/trainer/dashboard')
    else next('/member/dashboard')
  } else if (requiredRole && authStore.userRole !== requiredRole) {
    // Redirect if role doesn't match
    next('/login')
  } else {
    next()
  }
})

export default router