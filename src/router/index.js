
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../config/firebase.js'
import { onAuthStateChanged } from 'firebase/auth'
import { UserService } from '../services/user.service.js'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Signup from '../views/Signup.vue'
import ErpDetail from '../views/ErpDetail.vue'
import CelluleDetail from '../views/CelluleDetail.vue'
import AdminDashboard from '../views/admin/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/signup',
    name: 'Signup',
    component: Signup
  },
  {
    path: '/erp/:id',
    name: 'ErpDetail',
    component: ErpDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/erp/:erpId/cellule/:celluleId',
    name: 'CelluleDetail',
    component: CelluleDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Garde de navigation pour protéger les routes nécessitant une authentification
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  // Fonction pour effectuer la vérification et la redirection
  const checkAndRedirect = async (currentUser) => {
    try {
      // Si la route nécessite une authentification et l'utilisateur n'est pas connecté
      if (requiresAuth && !currentUser) {
        next('/login')
        return
      }

      // Vérifier si la route nécessite le rôle admin
      const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin)
      if (requiresAdmin && currentUser) {
        try {
          // Vérifier le rôle de l'utilisateur depuis Hasura
          const isAdmin = await UserService.isAdmin(currentUser.email)
          if (!isAdmin) {
            // Rediriger vers la page d'accueil si l'utilisateur n'est pas admin
            next('/')
            return
          }
        } catch (err) {
          console.error('Erreur lors de la vérification du rôle admin:', err)
          // En cas d'erreur, rediriger vers la page d'accueil par sécurité
          next('/')
          return
        }
      }

      // Si l'utilisateur est connecté et essaie d'accéder à login ou signup, rediriger selon son rôle
      if ((to.path === '/login' || to.path === '/signup') && currentUser) {
        try {
          // Vérifier si l'utilisateur est admin
          const isAdmin = await UserService.isAdmin(currentUser.email)
          if (isAdmin) {
            next('/admin')
          } else {
            next('/')
          }
        } catch (err) {
          // En cas d'erreur, rediriger vers la page d'accueil
          console.error('Erreur lors de la vérification du rôle pour redirection:', err)
          next('/')
        }
        return
      }

      // Sinon, permettre l'accès
      next()
    } catch (error) {
      console.warn('Erreur dans le garde de route:', error)
      // En cas d'erreur, permettre l'accès à la page de login si c'est la destination
      if (to.path === '/login' || to.path === '/signup') {
        next()
      } else if (requiresAuth) {
        next('/login')
      } else {
        next()
      }
    }
  }

  // Vérifier si Firebase Auth est disponible
  if (!auth || typeof auth.onAuthStateChanged !== 'function') {
    // Si Firebase n'est pas configuré, permettre l'accès aux pages publiques
    checkAndRedirect(null)
    return
  }

  // Utiliser onAuthStateChanged pour obtenir l'état actuel de l'authentification
  // Cette fonction est appelée immédiatement avec l'état actuel, puis à chaque changement
  // On se désabonne après la première vérification pour éviter les appels multiples
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    unsubscribe() // Se désabonner après la première vérification
    checkAndRedirect(user)
  })
})

export default router

