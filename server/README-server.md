## Server — instalación y configuración

1. Copiar env y ajustar:
   - cp .env.example .env
   - Editar DATABASE_URL en .env

2. Levantar DB (desde la raíz del proyecto):
   - docker-compose up -d

3. Instalar dependencias y generar client Prisma:
   - npm install
   - npm run prisma:generate

4. Migraciones y seed:
   - npm run prisma:migrate
   - npm run prisma:seed

5. Ejecutar servidor:
   - npm run dev