import { gql } from '@apollo/client/core'

/**
 * Requête GraphQL pour récupérer un ERP par son ID avec ses cellules
 * @returns {DocumentNode} - Requête GraphQL
 */
export const GET_ERP_BY_ID = gql`
  query GetErpById($id: Int!) {
    erp_by_pk(id: $id) {
      id
      address
      city
      code_postal
      created_at
      libelle
      nbr_cellule
      nbr_etage
      updated_at
      cellules {
        id
        libelle
        num_etage
        cycle_intervention
        created_at
        updated_at
        id_erp
        created_by
        status
        #order_by: { created_at: desc }
          #limit: 1
        # Récupérer toutes les interventions triées par date de vérification
        interventions (
          order_by: { date_verification: desc, created_at: desc }
        ) {
          id
          id_type_intervention
          id_user
          id_cellule
          created_at
          date_verification
          type_intervention {
            id
            libelle
            created_at
            id_cycle_intervention
            cycle_intervention {
              id
              libelle
              description
              updated_at
              created_at
            }
          }
        }
      }
    }
  }
`
