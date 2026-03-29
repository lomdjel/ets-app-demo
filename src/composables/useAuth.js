import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '../config/firebase.js'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth'

/**
 * Composable pour gérer l'authentification Firebase
 * Centralise toute la logique d'authentification
 */
export function useAuth() {
  const router = useRouter()
  const loading = ref(false)
  const error = ref(null)
  const user = ref(null)
  let unsubscribeAuth = null

  /**
   * Vérifie si Firebase Auth est disponible
   */
  const isAuthAvailable = () => {
    return auth && typeof auth.currentUser !== 'undefined'
  }

  /**
   * Réinitialise l'état d'erreur
   */
  const clearError = () => {
    error.value = null
  }

  /**
   * Connexion d'un utilisateur existant
   * @param {string} email - Email de l'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise<Object>} - UserCredential de Firebase
   */
  const login = async (email, password) => {
    loading.value = true
    error.value = null

    try {
      if (!isAuthAvailable()) {
        throw new Error('Firebase n\'est pas configuré. Veuillez configurer vos variables d\'environnement dans un fichier .env')
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      return userCredential
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors de la connexion'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Création d'un nouveau compte utilisateur
   * @param {string} email - Email de l'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise<Object>} - UserCredential de Firebase
   */
  const signup = async (email, password) => {
    loading.value = true
    error.value = null

    try {
      if (!isAuthAvailable()) {
        throw new Error('Firebase n\'est pas configuré. Veuillez configurer vos variables d\'environnement dans un fichier .env')
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      return userCredential
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors de la création du compte'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Déconnexion de l'utilisateur
   */
  const logout = async () => {
    loading.value = true
    error.value = null

    try {
      if (isAuthAvailable() && typeof auth.signOut === 'function') {
        await firebaseSignOut(auth)
      }
      router.push('/login')
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors de la déconnexion'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Obtient l'utilisateur actuellement connecté
   * @returns {Object|null} - User Firebase ou null
   */
  const getCurrentUser = () => {
    return auth?.currentUser || null
  }

  /**
   * Initialise l'écoute des changements d'état d'authentification
   * À appeler dans onMounted du composant
   */
  const initAuthState = () => {
    if (isAuthAvailable() && typeof auth.onAuthStateChanged === 'function') {
      unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
        user.value = currentUser
      })
    } else {
      console.warn('Firebase Auth n\'est pas disponible')
      user.value = null
    }
  }

  /**
   * Nettoie l'écoute des changements d'état
   * À appeler dans onUnmounted du composant
   */
  const cleanupAuthState = () => {
    if (unsubscribeAuth && typeof unsubscribeAuth === 'function') {
      unsubscribeAuth()
      unsubscribeAuth = null
    }
  }

  return {
    loading,
    error,
    user,
    login,
    signup,
    logout,
    getCurrentUser,
    isAuthAvailable,
    clearError,
    initAuthState,
    cleanupAuthState
  }
}
