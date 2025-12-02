import { gql } from "@apollo/client";

export const ADD_COSTO = gql`
  mutation AddCosto($costo: Float!, $moneda: String!, $volumenId: ID!, $operacionId: ID!) {
    addCosto(costo: $costo, moneda: $moneda, volumenId: $volumenId, operacionId: $operacionId) {
      id
      costo
      moneda
      volumen {
        id
        name
        volumenKg
      }
    }
  }
`;
