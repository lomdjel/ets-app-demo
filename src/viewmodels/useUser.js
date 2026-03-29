import { ref } from 'vue'
import { UserService } from '../services/user.service.js'

/**
 * ViewModel pour la gestion des utilisateurs
 * Gère l'état réactif et la logique de présentation liée aux utilisateurs
 */
export function useUser() {
  // État réactif
  const loading = ref(false)
  const error = ref(null)

  /**
   * Crée un utilisateur dans Hasura
   * @param {string} email - Email de l'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise<User>} - Instance User créée
   */
  const createUser = async (email, password) => {
    loading.value = true
    error.value = null

    try {
      const user = await UserService.create(email, password)
      return user
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors de la création de l\'utilisateur'
      console.error('Erreur dans useUser:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Récupère tous les utilisateurs
   * @param {Object} options - Options de requête
   * @returns {Promise<Array<User>>} - Tableau d'instances User
   */
  const fetchUsers = async (options = {}) => {
    loading.value = true
    error.value = null

    try {
      const users = await UserService.getAll(options)
      return users
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors du chargement des utilisateurs'
      console.error('Erreur dans useUser:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Réinitialise l'erreur
   */
  const clearError = () => {
    error.value = null
  }

  /**
   * Réinitialise tout l'état
   */
  const reset = () => {
    loading.value = false
    error.value = null
  }

  return {
    // État
    loading,
    error,
    
    // Méthodes
    createUser,
    fetchUsers,
    clearError,
    reset
  }
}
