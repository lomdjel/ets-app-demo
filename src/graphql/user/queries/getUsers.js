
import { gql } from '@apollo/client/core'

/**
 * Requête GraphQL pour récupérer tous les utilisateurs
 * @returns {DocumentNode} - Requête GraphQL
 */
export const GET_USERS = gql`
  query GetUsers {
    user {
      id
      email
      civility
      firstname
      lastname
      mobile
      profession
      created_at
    }
  }
`

