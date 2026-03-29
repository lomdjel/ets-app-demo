import { gql } from '@apollo/client/core'

/**
 * Requête GraphQL pour récupérer tous les ERP
 * @returns {DocumentNode} - Requête GraphQL
 */
export const GET_ERPS = gql`
  query GetErps {
    erp {
      id
      libelle
      address
      nbr_etage
      code_postal
      city
      created_at
      updated_at
      cellules_aggregate {
        aggregate {
          count
        }
      }
    }
  }
`
