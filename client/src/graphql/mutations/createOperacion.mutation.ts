import { gql } from "@apollo/client";

export const CREATE_OPERACION = gql`
mutation CreateOperacion($name: String!, $plantaId: ID!) {
  addOperacion(name: $name, plantaId: $plantaId) {
    id
    name
  }
}
`
