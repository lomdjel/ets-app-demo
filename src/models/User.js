
/**
 * Modèle User
 * Représente un utilisateur avec ses transformations
 */
export class User {
  constructor(data = {}) {
    // Champs bruts de la base de données
    this.id = data.id
    this.email = data.email
    this.password = data.password // Ne devrait jamais être exposé en production
    this.civility = data.civility
    this.firstname = data.firstname
    this.lastname = data.lastname
    this.mobile = data.mobile
    this.profession = data.profession
    this.created_at = data.created_at
    this.updated_at = data.updated_at

    // Conserver les champs originaux pour compatibilité
    this._raw = { ...data }
  }

  /**
   * Nom complet de l'utilisateur
   */
  get fullName() {
    const parts = []
    if (this.civility) parts.push(this.civility)
    if (this.firstname) parts.push(this.firstname)
    if (this.lastname) parts.push(this.lastname)
    return parts.length > 0 ? parts.join(' ') : this.email || 'Utilisateur'
  }

  /**
   * Initiales de l'utilisateur
   */
  get initials() {
    if (this.firstname && this.lastname) {
      return `${this.firstname[0]}${this.lastname[0]}`.toUpperCase()
    }
    if (this.email) {
      return this.email[0].toUpperCase()
    }
    return 'U'
  }

  /**
   * Crée une instance User à partir de données GraphQL
   * @param {Object} data - Données brutes depuis GraphQL
   * @returns {User} - Instance User
   */
  static fromGraphQL(data) {
    return new User(data)
  }

  /**
   * Crée un tableau d'instances User à partir de données GraphQL
   * @param {Array} dataArray - Tableau de données brutes depuis GraphQL
   * @returns {Array<User>} - Tableau d'instances User
   */
  static fromGraphQLArray(dataArray) {
    if (!Array.isArray(dataArray)) return []
    return dataArray.map(data => User.fromGraphQL(data))
  }

  /**
   * Convertit l'instance en objet simple (pour sérialisation)
   * @returns {Object} - Objet simple (sans password)
   */
  toJSON() {
    const json = {
      id: this.id,
      email: this.email,
      civility: this.civility,
      firstname: this.firstname,
      lastname: this.lastname,
      fullName: this.fullName,
      mobile: this.mobile,
      profession: this.profession,
      created_at: this.created_at,
      updated_at: this.updated_at
    }
    // Ne jamais inclure le password dans toJSON
    return json
  }
}

