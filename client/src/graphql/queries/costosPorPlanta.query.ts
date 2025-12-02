import { gql } from '@apollo/client';

export const GET_COSTOS_POR_PLANTA = gql`
  query GetCostosPorPlanta($name: String!) {
    costosPorPlanta(name: $name) {
      id
      name
      operaciones {
        id
        name
        costos {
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
    }
  }
`;

