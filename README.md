# 📌 alt-reservas-api

API REST para la gestión de **reservas de salas**, desarrollada con:

- **Node.js v24.1.0**
- **NestJS**
- **Prisma ORM**
- **PostgreSQL**
- **JWT (autenticación)**
- **Nodemailer (notificaciones por correo)**

---

## 🚀 Requisitos previos

- [Node.js **v24.1.0**](https://nodejs.org/en/download/current)  
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)  
- **PostgreSQL** instalado y corriendo  

---

## ⚙️ Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-org/alt-reservas-api.git
   cd alt-reservas-api
    ```
2.	Instalar dependencias:
    ```bash
    npm install
    ```
3.	Crear un archivo **.env** en la raíz del proyecto con las siguientes variables globales:
    ```bash
    # 🗄️ Base de datos
    DATABASE_URL="postgresql://{{usuario}}:{{password}}@localhost:{{PORT}}/altimea"

    # 🌐 Ruta de Frontend
    FRONTEND_URL={{RUTA_FRONTEND}}
    
    # 🔑 JWT
    JWT_SECRET={{JWT_SECRET}}
    
    # 📧 Correo
    MAIL_USER={{MAIL}}
    MAIL_PASS={{CODE_DEFINE_MAIL}}```


---

## ▶️ Ejecución

- Modo desarrollo
    ```bash
    npm run start:dev
    ```
- Modo producción
    ```bash
    npm run build
    npm run start:prod
    ```
- Ejecutar tests
    ```bash
    npm run test
    ```


---

## 📚 Endpoints principales a probar
🔐 Autenticación
- POST /api/auth/register → Registro de usuario
    ```bash
    POST /api/auth/register HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Content-Length: 88

    {
    "name": string,
    "email": string,
    "password": string
    }
    ```
- POST /api/auth/login → Login de usuario
    ```bash
    POST /api/auth/login HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Content-Length: 57

    {
    "email": string,
    "password": string
    }
    ```
- POST /api/auth/forgot-password → Recuperar contraseña
    ```bash
    POST /api/auth/forgot-password HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Content-Length: 41

    {
    "email": string
    }
    ```
  
- POST /auth/reset-password → Resetear contraseña con token
    ```bash
    POST /api/auth/reset-password HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Content-Length: 62

    {
    "token": string,
    "newPassword": string
    }
    ```

- GET /api/auth/me → Obtener usuario por 
    ```bash
    GET /api/auth/me HTTP/1.1
    Host: {{HOST}}
    Authorization: Bearer {{TOKEN}}
    ```

👤 Usuarios
- GET /users → Listar usuarios
    ```bash
    GET /api/users HTTP/1.1
    Host: {{HOST}}
    Authorization: Bearer {{TOKEN}}
    ```
🏢 Salas
- GET /rooms → Listar salas
    ```bash
    GET /api/room/list-rooms HTTP/1.1
    Host: {{HOST}}
    Authorization: Bearer {{TOKEN}}
    ```
- POST /rooms → Crear sala
    ```bash
    POST /api/room/create-room HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Authorization: Bearer {{TOKEN}}
    Content-Length: 18

    {"name": string}
    ```
- PATCH /rooms/:id → Actualizar sala
    ```bash
    ```
- DELETE /rooms/:id → Eliminar sala
    ```bash
    ```

📅 Reservas
- GET /reservations → Listar reservas (por fecha o rango)
    ```bash
    ```
- POST /api/room/create-reservation → Crear nueva reserva
    ```bash
    POST /api/room/create-reservation HTTP/1.1
    Host: {{HOST}}
    Content-Type: application/json
    Authorization: Bearer {{TOKEN}}
    Content-Length: 59

    {"userId": number, "roomId": number, "date": DATE(yyyy-mm-dd), "hour": number}
    ```
- GET /api/room/list-reservations?date-first={{yyyy-mm-dd}}&date-end={{yyyy-mm-dd}} → Listar Reservas de Salas
    ```bash
    GET /api/room/list-reservations?date-first=2025-9-29&date-end=2025-10-5 HTTP/1.1
    Host: {{HOST}}
    Authorization: Bearer {{TOKEN}}
    ```
- GET /api/room/available-room?date={{yyyy-mm-dd}}&hour={{number}} → Sala Disponible en cierta Hora
    ```bash
    GET /api/room/available-room?date=2025-09-30&hour=10 HTTP/1.1
    Host: {{HOST}}
    Authorization: Bearer {{TOKEN}}
    ```


---

## 🛠️ Prisma ORM con PostgreSQL
Este proyecto usa Prisma ORM como capa de acceso a la base de datos.

- Inicializar Prisma
    ```bash
    npx prisma init    
    ```
    Esto genera un directorio prisma/ con el archivo schema.prisma.
- Generar cliente Prisma
    ```bash
    npx prisma generate   
    ```
- Crear y aplicar migraciones
    ```bash
    npx prisma migrate dev --name init   
    ```
- Ver la base de datos en navegador
    ```bash
    npx prisma studio   
    ```
