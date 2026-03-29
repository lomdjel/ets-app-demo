import { gql } from '@apollo/client/core'

/**
 * Mutation GraphQL pour créer un utilisateur dans Hasura
 * @returns {DocumentNode} - Mutation GraphQL
 */
export const CREATE_USER = gql`
  mutation CreateUser($email: String!, $password: String!) {
    insert_user_one(object: { email: $email, password: $password }) {
      id
      email
      created_at
    }
  }
`
