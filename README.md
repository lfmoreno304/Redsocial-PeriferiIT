# Red Social – Arquitectura de Microservicios

Proyecto fullstack desarrollado como prueba técnica, utilizando una arquitectura de microservicios con autenticación basada en JWT, frontend desacoplado y despliegue mediante Docker Compose.

---

## Arquitectura

El sistema está compuesto por tres componentes principales:

- **auth-service**: Microservicio de autenticación
- **posts-service**: Microservicio de publicaciones
- **frontend**: Aplicación React que consume los microservicios

Cada microservicio cuenta con su propia base de datos PostgreSQL, garantizando independencia y desacoplamiento.


---

##  auth-service

**Responsabilidades:**
- Autenticación de usuarios
- Validación de credenciales
- Generación de JWT

**Tecnologías:**
- NestJS
- TypeORM
- PostgreSQL
- Passport + JWT

**Endpoints principales:**
- `POST /auth/login`

---

##  posts-service

**Responsabilidades:**
- Crear publicaciones
- Listar publicaciones
- Validar JWT emitido por auth-service

**Características clave:**
- No consulta el servicio de usuarios
- Extrae `userId` y `username` directamente desde el JWT


**Endpoints principales:**
- `GET /posts`
- `POST /posts`

---

## Frontend

**Tecnologías:**
- React + Vite
- TypeScript
- React Context API
- Bootstrap

**Funcionalidades:**
- Login de usuario
- Persistencia del JWT
- Creación y listado de publicaciones
- Manejo de sesión

---

## 🐳 Docker y despliegue

El proyecto utiliza **Docker Compose** para levantar todos los servicios de forma centralizada.

### Levantar el proyecto completo

```bash
docker compose up --build
```

### Detener y limpiar los contenedores
```bash
docker compose down -v
```
### Variables de entorno
```bash
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
JWT_SECRET=

```
