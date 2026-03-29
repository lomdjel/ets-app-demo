import { ref, computed } from 'vue'
import { ErpService } from '../services/erp.service.js'
import { CelluleService } from '../services/cellule.service.js'
import { InterventionService } from '../services/intervention.service.js'

/**
 * ViewModel pour la gestion du détail d'un ERP
 * Gère l'état réactif et la logique de présentation pour la page de détail ERP
 */
export function useErpDetail() {
  // État réactif
  const erp = ref(null)
  const cellules = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searchTerm = ref('')
  const activeTab = ref(0)
  const selectedCellule = ref(null)
  const interventions = ref([])
  const loadingInterventions = ref(false)

  /**
   * Charge un ERP par son ID avec ses cellules
   * @param {number|string} id - ID de l'ERP
   */
  const fetchErpDetail = async (id) => {
    loading.value = true
    error.value = null

    try {
      const result = await ErpService.getById(id)
      
      if (result) {
        erp.value = result.erp
        cellules.value = result.cellules
        // Réinitialiser l'onglet actif après le chargement
        activeTab.value = 0
      } else {
        error.value = 'ERP non trouvé'
        erp.value = null
        cellules.value = []
        activeTab.value = 0
      }
    } catch (err) {
      error.value = err.message || 'Une erreur est survenue lors du chargement de l\'ERP'
      console.error('Erreur dans useErpDetail:', err)
      erp.value = null
      cellules.value = []
    } finally {
      loading.value = false
    }
  }

  /**
   * Niveau actif selon l'onglet sélectionné
   */
  const currentNiveau = computed(() => {
    if (niveaux.value.length === 0) return null
    return niveaux.value[activeTab.value] ?? null
  })

  /**
   * Cellules filtrées selon le terme de recherche et le niveau actif
   */
  const filteredCellules = computed(() => {
    console.log(cellules.value)
    let filtered = cellules.value

    // Filtrer par niveau (onglet actif)
    if (currentNiveau.value !== null) {
      filtered = filtered.filter(cellule => cellule.num_etage - 1 === currentNiveau.value)
    }

    // Filtrer par recherche
    if (searchTerm.value) {
      const term = searchTerm.value.toLowerCase()
      filtered = filtered.filter(cellule => 
        cellule.name.toLowerCase().includes(term) ||
        cellule.formattedNiveau.toLowerCase().includes(term) ||
        cellule.statut?.toLowerCase().includes(term)
      )
    }

    return filtered
  })

  /**
   * Liste des niveaux disponibles (pour les onglets)
   */
  const niveaux = computed(() => {
    if (!erp.value) return []
    
    const niveauxSet = new Set()
    cellules.value.forEach(cellule => {
      if (cellule.num_etage !== null && cellule.num_etage !== undefined) {
        niveauxSet.add(cellule.num_etage-1)
      }
    })
    
    // Trier les niveaux
    return Array.from(niveauxSet).sort((a, b) => a - b)
  })

  /**
   * Cellules groupées par niveau
   */
  const cellulesByNiveau = computed(() => {
    const grouped = {}
    cellules.value.forEach(cellule => {
      const niveau = cellule.num_etage - 1 ?? 'unknown'
      if (!grouped[niveau]) {
        grouped[niveau] = []
      }
      grouped[niveau].push(cellule)
    })
    return grouped
  })

  /**
   * Change l'onglet actif
   * @param {number} index - Index de l'onglet
   */
  const setActiveTab = (index) => {
    activeTab.value = index
    selectedCellule.value = null // Réinitialiser la sélection
    interventions.value = [] // Réinitialiser les interventions
  }

  /**
   * Charge les interventions d'une cellule
   * @param {number|string} celluleId - ID de la cellule
   */
  const fetchInterventions = async (celluleId) => {
    if (!celluleId) {
      interventions.value = []
      return
    }

    loadingInterventions.value = true
    try {
      const result = await InterventionService.getByCelluleId(celluleId)
      interventions.value = result
    } catch (err) {
      console.error('Erreur lors du chargement des interventions:', err)
      interventions.value = []
    } finally {
      loadingInterventions.value = false
    }
  }

  /**
   * Sélectionne une cellule et charge ses interventions
   * @param {Cellule} cellule - Instance Cellule à sélectionner
   */
  const selectCellule = (cellule) => {
    selectedCellule.value = cellule
    if (cellule && cellule.id) {
      fetchInterventions(cellule.id)
    } else {
      interventions.value = []
    }
  }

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
    erp.value = null
    cellules.value = []
    loading.value = false
    error.value = null
    searchTerm.value = ''
    activeTab.value = 0
    selectedCellule.value = null
    interventions.value = []
    loadingInterventions.value = false
  }

  return {
    // État
    erp,
    cellules,
    loading,
    error,
    searchTerm,
    activeTab,
    selectedCellule,
    interventions,
    loadingInterventions,
    
    // Computed
    filteredCellules,
    niveaux,
    currentNiveau,
    cellulesByNiveau,
    
    // Méthodes
    fetchErpDetail,
    fetchInterventions,
    setActiveTab,
    selectCellule,
    clearSearch,
    clearError,
    reset
  }
}
