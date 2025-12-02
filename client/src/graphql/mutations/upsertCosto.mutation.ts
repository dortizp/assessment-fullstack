import { gql } from "@apollo/client";

export const UPSERT_COSTO = gql`
  mutation UpsertCosto(
    $operacionId: ID!
    $volumenId: ID!
    $costo: Float!
    $moneda: String
  ) {
    upsertCosto(
      operacionId: $operacionId
      volumenId: $volumenId
      costo: $costo
      moneda: $moneda
    ) {
      id
      costo
      moneda
      volumen {
        id
        name
        volumenKg
      }
      operacion {
        id
        name
      }
    }
  }
`;
