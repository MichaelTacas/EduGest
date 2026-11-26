
# EduGest - Sistema de Gestión Académica

## 1. Descripción del proyecto

EduGest es una aplicación web SPA desarrollada para gestionar los
procesos académicos de una institución educativa.

El sistema permite administrar usuarios, cursos, secciones,
asignaciones docentes, matrículas y calificaciones, mediante
un sistema de autenticación JWT y control de acceso por roles.

## 2. Curso

Desarrollo de Interfaces 3 - IDAT

## 3. Tecnologías utilizadas

### Frontend

- Angular 20
- TypeScript
- Bootstrap
- HTML5 y CSS3
- RxJS
- Angular Router
- Angular Forms

### Backend

- Java 21
- Spring Boot 3.5.0
- Spring Security
- Spring Data JPA
- Hibernate
- Maven
- JWT
- Swagger / OpenAPI

### Base de datos

- MySQL 8.0.46

### Herramientas de desarrollo

- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Git y GitHub

## 4. Funcionalidades

### Administrador

- Gestión de usuarios.
- Gestión de cursos.
- Gestión de secciones.
- Asignación de docentes a cursos y secciones.
- Gestión de matrículas.
- Activación y desactivación de registros.
- Eliminación controlada de registros.
- Búsqueda y filtros.

### Profesor

- Consulta de estudiantes asignados.
- Registro y actualización de calificaciones.
- Registro de hasta tres notas por matrícula.
- Cálculo automático de promedios.
- Impresión de reportes académicos.

### Estudiante

- Consulta de cursos matriculados.
- Consulta de calificaciones.
- Visualización de promedios.
- Impresión de reportes académicos.

## 5. Arquitectura del sistema

El proyecto utiliza una arquitectura por capas:

Frontend Angular
    |
API REST
    |
Controladores
    |
Servicios y validadores
    |
Repositorios
    |
Base de datos MySQL

Esta arquitectura facilita la separación de responsabilidades,
el mantenimiento y la reutilización de código.

## 6. Estructura del proyecto

    EduGest/
    ├── database/
    ├── docs/
    ├── edugest-backend/
    ├── edugest-frontend/
    ├── .gitignore
    └── README.md

## 7. Características de Angular

- Componentes standalone.
- Enrutamiento mediante Angular Router.
- Lazy Loading mediante loadComponent y loadChildren.
- Separación de rutas administrativas y académicas.
- Formularios reactivos y formularios basados en plantillas.
- FormArray para el registro dinámico de notas.
- Servicios HTTP reutilizables.
- Interfaces y clases genéricas de TypeScript.
- Pipe personalizado rolNombre.
- Directivas personalizadas appRequired y appPromedio.

## 8. Seguridad y autenticación

El sistema utiliza JWT para autenticar a los usuarios.

### Guards

- AuthGuard: protege las rutas privadas.
- LoginGuard: evita acceder al login con una sesión activa.
- RoleGuard: restringe las rutas según el rol del usuario.

### HTTP Interceptor

- Incorpora automáticamente el token Bearer en las
  solicitudes protegidas de la API.
- Gestiona respuestas HTTP 401 y 403.
- Redirige al login cuando la sesión deja de ser válida.
- Redirige a la página de acceso denegado cuando corresponde.

El backend verifica la autenticidad del token y los permisos
del usuario mediante Spring Security.

## 9. Requisitos de instalación

- Java JDK 21.
- Maven o IntelliJ IDEA con soporte Maven.
- Node.js compatible con Angular 20.
- npm.
- MySQL 8.
- Git.

## 10. Configuración de la base de datos

Crear la base de datos en MySQL:

    CREATE DATABASE IF NOT EXISTS edugest
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

Configurar las siguientes variables de entorno para el backend:

    DB_USER=root
    DB_PASSWORD=TU_CONTRASEÑA
    JWT_SECRET=TU_CLAVE_SECRETA_SEGURA

La clave JWT debe tener al menos 32 bytes y no debe
publicarse en el repositorio.

Hibernate gestiona la actualización del esquema de la base
de datos durante el desarrollo.

## 11. Ejecución del backend

Abrir la carpeta edugest-backend en IntelliJ IDEA.

Configurar las variables de entorno y ejecutar la clase:

    EduGestApplication.java

También puede ejecutarse mediante Maven:

    mvn spring-boot:run

Servidor backend:

    http://localhost:8080

Documentación Swagger:

    http://localhost:8080/swagger-ui/index.html

## 12. Ejecución del frontend

Abrir una terminal en la carpeta edugest-frontend.

Instalar las dependencias:

    npm ci

Ejecutar la aplicación:

    npm start

Acceder desde el navegador:

    http://localhost:4200

## 13. Usuarios de demostración

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | admin@edugest.test | Demo1234! |
| Profesor | profesor@edugest.test | Demo1234! |
| Estudiante | estudiante@edugest.test | Demo1234! |

Estas credenciales son exclusivamente para el entorno
de demostración local.

## 14. Endpoints principales

| Método | Endpoint | Descripción |
| --- | --- | --- |
| POST | /api/auth/login | Autenticación |
| GET | /api/usuarios | Listar usuarios |
| POST | /api/usuarios | Registrar usuario |
| PUT | /api/usuarios/{id} | Actualizar usuario |
| DELETE | /api/usuarios/{id} | Eliminar usuario |
| GET | /api/cursos | Listar cursos |
| POST | /api/cursos | Registrar curso |
| PUT | /api/cursos/{id} | Actualizar curso |
| DELETE | /api/cursos/{id} | Eliminar curso |
| GET | /api/secciones | Listar secciones |
| GET | /api/asignaciones | Listar asignaciones |
| GET | /api/matriculas | Listar matrículas |
| GET | /api/academico/profesor | Portal del profesor |
| GET | /api/academico/estudiante | Portal del estudiante |
| PUT | /api/academico/profesor/{id}/notas | Guardar notas |

## 15. Buenas prácticas de desarrollo

- Programación orientada a objetos.
- Principios SOLID.
- Separación de responsabilidades.
- Inyección de dependencias.
- Encapsulamiento.
- Reutilización de servicios.
- Validaciones frontend y backend.
- Manejo centralizado de errores.
- Control de acceso por roles.
- Bajo acoplamiento y alta cohesión.

## 16. Compilación

### Backend

    mvn clean package

### Frontend

    npx tsc --noEmit -p tsconfig.json
    npm run build

## 17. Pruebas funcionales

Durante el desarrollo se realizaron pruebas de:

- Autenticación de usuarios.
- Restricción de acceso por roles.
- Registro y actualización de usuarios.
- Registro y actualización de cursos.
- Validación de registros duplicados.
- Activación y desactivación de registros.
- Gestión de secciones y asignaciones.
- Registro de matrículas.
- Registro y actualización de calificaciones.
- Cálculo de promedios.
- Impresión de reportes.
- Navegación hacia páginas de acceso denegado y error 404.

Las evidencias se presentan en el informe final del proyecto.

## 18. Integrantes

- Integrante 1: [Nombre completo]
- Integrante 2: [Nombre completo]
- Integrante 3: [Nombre completo]

## 19. Institución

IDAT - Desarrollo de Sistemas Front-end y Back-end

Proyecto académico - 2026
