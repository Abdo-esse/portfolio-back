import { gql } from 'apollo-server-express';

export const authTypeDefs = gql`
  type AuthPayload {
    token: String!
    user: User!
  }

  type User {
    id: ID!
    username: String!
  }

  extend type Query {
    me: User
  }

  extend type Mutation {
    login(username: String!, password: String!): AuthPayload!
  }
`;
