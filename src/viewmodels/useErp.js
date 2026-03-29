import { ref, computed } from 'vue'
import { ErpService } from '../services/erp.service.js'

/**
 * ViewModel pour la gestion des ERP
 * Gère l'état réactif et la logique de présentation liée aux ERP
 */
export function useErp() {
  // État réactif
  const erps = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searchTerm = ref('')

  /**
   * Charge tous les ERP depuis le service
   */
  const fetchErps = async (options = {}) => {
    loading.value = true
    error.value = null

    try {
      erps.value = await ErpService.getAll(options)
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors du chargement des ERP'
      console.error('Erreur dans useErp:', err)
      erps.value = []
    } finally {
      loading.value = false
    }
  }

  /**
   * Charge un ERP par son ID
   * @param {number|string} id - ID de l'ERP
   * @returns {Promise<Erp|null>} - Instance Erp ou null
   */
  const fetchErpById = async (id) => {
    loading.value = true
    error.value = null

    try {
      const erp = await ErpService.getById(id)
      return erp
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors du chargement de l\'ERP'
      console.error('Erreur dans useErp:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * ERP filtrés selon le terme de recherche
   */
  const filteredErps = computed(() => {
    if (!searchTerm.value) {
      return erps.value
    }

    const term = searchTerm.value.toLowerCase()
    return erps.value.filter(erp => 
      erp.name.toLowerCase().includes(term) ||
      erp.fullAddress.toLowerCase().includes(term) ||
      erp.typeFormatted.toLowerCase().includes(term) ||
      erp.libelle?.toLowerCase().includes(term) ||
      erp.city?.toLowerCase().includes(term)
    )
  })

  /**
   * Réinitialise le terme de recherche
   */
  const clearSearch = () => {
    searchTerm.value = ''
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
    erps.value = []
    loading.value = false
    error.value = null
    searchTerm.value = ''
  }

  return {
    // État
    erps,
    loading,
    error,
    searchTerm,
    
    // Computed
    filteredErps,
    
    // Méthodes
    fetchErps,
    fetchErpById,
    clearSearch,
    clearError,
    reset
  }
}
