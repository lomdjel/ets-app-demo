
import { apolloClient } from '../config/apollo.js'
import { GET_ERPS } from '../graphql/erp/queries/getErps.js'
import { GET_ERP_BY_ID } from '../graphql/erp/queries/getErpById.js'
import { Erp } from '../models/Erp.js'
import { Cellule } from '../models/Cellule.js'

/**
 * Service pour les opérations ERP
 * Gère tous les appels GraphQL liés aux ERP
 */
export class ErpService {
  /**
   * Récupère tous les ERP
   * @param {Object} options - Options de requête (fetchPolicy, etc.)
   * @returns {Promise<Array<Erp>>} - Tableau d'instances Erp
   */
  static async getAll(options = {}) {
    try {
      const result = await apolloClient.query({
        query: GET_ERPS,
        fetchPolicy: options.fetchPolicy || 'network-only',
        ...options
      })

      if (result.data && result.data.erp) {
        // Transformer les données brutes en modèles Erp
        return Erp.fromGraphQLArray(result.data.erp)
      }

      return []
    } catch (error) {
      console.error('Erreur lors de la récupération des ERP:', error)
      throw new Error(error.message || 'Une erreur est survenue lors du chargement des ERP')
    }
  }

  /**
   * Récupère un ERP par son ID avec ses cellules
   * @param {number|string} id - ID de l'ERP
   * @param {Object} options - Options de requête
   * @returns {Promise<{erp: Erp, cellules: Array<Cellule>}|null>} - Objet avec ERP et cellules, ou null
   */
  static async getById(id, options = {}) {
    try {
      const result = await apolloClient.query({
        query: GET_ERP_BY_ID,
        variables: { id: parseInt(id) },
        fetchPolicy: options.fetchPolicy || 'network-only',
        ...options
      })

      if (result.data && result.data.erp_by_pk) {
        const erpData = result.data.erp_by_pk
        const erp = Erp.fromGraphQL(erpData)
        const cellules = Cellule.fromGraphQLArray(erpData.cellules || [])
        
        return {
          erp,
          cellules
        }
      }

      return null
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'ERP:', error)
      throw new Error(error.message || 'Une erreur est survenue lors du chargement de l\'ERP')
    }
  }

  /**
   * Crée un nouvel ERP
   * @param {Object} data - Données de l'ERP à créer
   * @returns {Promise<Erp>} - Instance Erp créée
   */
  static async create(data) {
    try {
      // TODO: Créer la mutation GraphQL createErp
      // const result = await apolloClient.mutate({
      //   mutation: CREATE_ERP,
      //   variables: { data }
      // })
      // return Erp.fromGraphQL(result.data.insert_erp_one)
      
      throw new Error('Méthode create() non implémentée')
    } catch (error) {
      console.error('Erreur lors de la création de l\'ERP:', error)
      throw new Error(error.message || 'Une erreur est survenue lors de la création de l\'ERP')
    }
  }

  /**
   * Met à jour un ERP
   * @param {number|string} id - ID de l'ERP
   * @param {Object} data - Données à mettre à jour
   * @returns {Promise<Erp>} - Instance Erp mise à jour
   */
  static async update(id, data) {
    try {
      // TODO: Créer la mutation GraphQL updateErp
      // const result = await apolloClient.mutate({
      //   mutation: UPDATE_ERP,
      //   variables: { id, data }
      // })
      // return Erp.fromGraphQL(result.data.update_erp_by_pk)
      
      throw new Error('Méthode update() non implémentée')
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'ERP:', error)
      throw new Error(error.message || 'Une erreur est survenue lors de la mise à jour de l\'ERP')
    }
  }

  /**
   * Supprime un ERP
   * @param {number|string} id - ID de l'ERP
   * @returns {Promise<boolean>} - True si supprimé avec succès
   */
  static async delete(id) {
    try {
      // TODO: Créer la mutation GraphQL deleteErp
      // const result = await apolloClient.mutate({
      //   mutation: DELETE_ERP,
      //   variables: { id }
      // })
      // return result.data.delete_erp_by_pk !== null
      
      throw new Error('Méthode delete() non implémentée')
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'ERP:', error)
      throw new Error(error.message || 'Une erreur est survenue lors de la suppression de l\'ERP')
    }
  }
}

