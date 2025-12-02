import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Planta {
    id: ID!
    name: String!
    operaciones: [Operacion!]!
  }

  type Operacion {
    id: ID!
    name: String!
    planta: Planta!
    costos: [CostoIndirecto!]!
  }

  type Volumen {
    id: ID!
    name: String!
    volumenKg: Int
  }

  type CostoIndirecto {
    id: ID!
    costo: Float!
    moneda: String!
    volumen: Volumen!
  }

  type Query {
    plantas: [Planta!]!
    costosPorPlanta(name: String!): Planta
  }

type Mutation {
  addPlanta(name: String!): Planta
  addOperacion(name: String!, plantaId: ID!): Operacion
  addCosto(costo: Float!, moneda: String!, volumenId: ID!, operacionId: ID!): CostoIndirecto
  upsertCosto(costo: Float!, moneda: String, volumenId: ID!, operacionId: ID!): CostoIndirecto
}

`;
