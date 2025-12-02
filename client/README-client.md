## Cliente — instalación y configuración

1. Entrar a la carpeta del cliente:
   - cd client

2. Configurar variables de entorno (si existe):
   - cp .env.example .env
   - Editar VITE_GRAPHQL_URL en `.env` (ej.: VITE_GRAPHQL_URL=http://localhost:4000)

3. Instalar dependencias:
   - npm install

4. Ejecutar en desarrollo:
   - npm run dev

5. Build (opcional):
   - npm run build
   - npm run preview
