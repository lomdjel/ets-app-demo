
/**
 * Modèle ERP
 * Représente un Établissement Recevant du Public avec ses transformations
 */
export class Erp {
  constructor(data = {}) {
    // Champs bruts de la base de données
    this.id = data.id
    this.libelle = data.libelle
    this.address = data.address
    this.code_postal = data.code_postal
    this.city = data.city
    this.nbr_etage = data.nbr_etage
    // nbr_cellule peut venir directement de la table ou être calculé depuis l'agrégat
    this.nbr_cellule = data.nbr_cellule || data.cellules_aggregate?.aggregate?.count || 0
    this.type = data.type
    this.levels = data.levels
    this.conformes = data.conformes
    this.en_retard = data.en_retard
    this.created_at = data.created_at
    this.updated_at = data.updated_at

    // Conserver les champs originaux pour compatibilité
    this._raw = { ...data }
  }

  /**
   * Nom de l'ERP (alias de libelle avec valeur par défaut)
   */
  get name() {
    return this.libelle || this._raw.name || 'ERP sans nom'
  }

  /**
   * Adresse complète formatée
   */
  get fullAddress() {
    if (this.address) {
      const parts = [this.address]
      if (this.code_postal) parts.push(this.code_postal)
      if (this.city) parts.push(this.city)
      return parts.join(', ')
    }
    
    if (this.code_postal && this.city) {
      return `${this.code_postal} ${this.city}`
    }
    
    return 'Adresse non renseignée'
  }

  /**
   * Nombre de niveaux formaté pour l'affichage
   */
  get formattedLevels() {
    const levels = this.nbr_etage || this.levels || 0
    
    if (levels === 0) return 'Non spécifié'
    if (levels === 1) return '1 niveau'
    return `${levels} niveaux`
  }

  /**
   * Nombre total de cellules (alias de nbr_cellule avec valeur par défaut)
   */
  get total_cellules() {
    return this.nbr_cellule || 0
  }

  /**
   * Nombre de cellules conformes (avec valeur par défaut)
   */
  get conformesCount() {
    return this.conformes ?? 0
  }

  /**
   * Nombre de cellules en retard (avec valeur par défaut)
   */
  get enRetardCount() {
    return this.en_retard ?? 0
  }

  /**
   * Type formaté pour l'affichage
   */
  get typeFormatted() {
    return this.type || 'Type non spécifié'
  }

  /**
   * Crée une instance Erp à partir de données GraphQL
   * @param {Object} data - Données brutes depuis GraphQL
   * @returns {Erp} - Instance Erp
   */
  static fromGraphQL(data) {
    return new Erp(data)
  }

  /**
   * Crée un tableau d'instances Erp à partir de données GraphQL
   * @param {Array} dataArray - Tableau de données brutes depuis GraphQL
   * @returns {Array<Erp>} - Tableau d'instances Erp
   */
  static fromGraphQLArray(dataArray) {
    if (!Array.isArray(dataArray)) return []
    return dataArray.map(data => Erp.fromGraphQL(data))
  }

  /**
   * Convertit l'instance en objet simple (pour sérialisation)
   * @returns {Object} - Objet simple
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      libelle: this.libelle,
      fullAddress: this.fullAddress,
      address: this.address,
      code_postal: this.code_postal,
      city: this.city,
      type: this.typeFormatted,
      formattedLevels: this.formattedLevels,
      nbr_etage: this.nbr_etage,
      total_cellules: this.total_cellules,
      conformes: this.conformesCount,
      en_retard: this.enRetardCount,
      created_at: this.created_at,
      updated_at: this.updated_at
    }
  }
}

