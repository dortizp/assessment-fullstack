# Assessment FullStack Developer

## Contexto
Este proyecto gestiona costos indirectos asociados a operaciones por planta dentro de un sistema de cotización.  
Cada planta puede definir operaciones y costos según rangos de volumen.

## Requerimientos
- Definir operaciones y costos por volumen.
- Guardar configuraciones por planta.
- Exponer datos vía API GraphQL.
- Consumir datos usando React.

## Instrucciones
Las instrucciones de instalación, configuración y ejecución del servidor y del cliente se encuentran en los READMEs específicos:
- /server/README.md — servidor (DB, Prisma, env, ejecución)
- /client/README.md — cliente (Vite, env, ejecución)

Consulta esos archivos para pasos detallados por cada paquete.

## Stack

- Backend (server)
  - Node.js 20.19.6
  - TypeScript 5.9.3
  - Prisma 7.0.1
  - @prisma/client 7.0.1
  - PostgreSQL (pg) 8.16.3
  - Apollo Server 5.2.0
  - GraphQL 16.12.0
  - tsx 4.21.0
  - dotenv 17.2.3

- Frontend (client)
  - React 19.2.0
  - React DOM 19.2.0
  - Apollo Client 4.0.9
  - GraphQL 16.12.0
  - Vite 7.2.4
  - MUI Material 7.3.5

## Notas tecnicas

### Explicacion de relacion entre entidades
Relaciones entre entidades
- Planta - Operacion: Una planta contiene múltiples operaciones. Cada operación pertenece a una única planta.
- Operacion - CostoIndirecto: Cada operación puede tener varios costos indirectos asociados, uno por cada rango de volumen.
- Volumen - CostoIndirecto: Un volumen define un rango de producción y puede estar vinculado a múltiples costos indirectos de distintas operaciones.
- CostoIndirecto: Combina una operación con un volumen específico, definiendo el costo correspondiente en una moneda determinada. La combinación operación-volumen es única, garantizando que no haya duplicados.
