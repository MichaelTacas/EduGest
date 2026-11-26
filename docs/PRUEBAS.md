# Guía de pruebas funcionales y evidencias
Ejecutar en orden; anotar resultado real y tomar captura. No se han ejecutado estas pruebas contra MySQL en el entorno de edición.

| ID | Rol / acción | Resultado esperado |
|---|---|---|
| 01 | Sin sesión: abrir /matriculas | Redirección a login |
| 02 | Login con contraseña incorrecta | Error de credenciales |
| 03 | Admin: iniciar sesión | Panel y menú administrativo |
| 04 | Usuarios: crear estudiante de prueba, editar nombre | Datos actualizados |
| 05 | Cursos: crear Desarrollo de Interfaces 3, editar descripción | Curso visible |
| 06 | Secciones: crear DS-301 | Sección visible |
| 07 | Asignaciones: elegir PROFESOR, curso, DS-301 | Asignación guardada |
| 08 | Repetir asignación | Rechazo de duplicado |
| 09 | Matrículas: elegir ESTUDIANTE y asignación | Matrícula con fecha |
| 10 | Repetir matrícula | Rechazo de duplicado |
| 11 | Crear matrícula de prueba adicional, editar y eliminar antes de notas | CRUD funcional |
| 12 | Cerrar sesión y entrar como profesor | Menú Mi portal académico |
| 13 | Editar notas: agregar 12, 16, 20 | Promedio 16 |
| 14 | Intentar cuarta nota y valor 21 | Botón limitado y formulario inválido |
| 15 | Profesor: abrir /usuarios o /matriculas | Acceso denegado |
| 16 | Estudiante: entrar a Mi portal académico | Solo matrículas propias, notas 12/16/20, promedio 16 |
| 17 | Estudiante: intentar PUT /api/academico/profesor/{id}/notas con su JWT | HTTP 403 |
| 18 | Profesor distinto: intentar editar notas de matrícula ajena | HTTP 403 |
| 19 | Portal: Imprimir / Guardar PDF | Vista de impresión sin menú ni acciones; guardar PDF |
| 20 | Cerrar sesión y abrir ruta protegida | Login |
| 21 | DevTools Network: GET protegido | Authorization Bearer presente (ocultar token en captura) |
| 22 | Reducir ventana a tamaño móvil | Menú y tablas utilizables |

## Evidencias para informe
Capturar login, CRUD, selectores de asignación/matrícula, FormArray, promedio, portal estudiante, acceso denegado, Swagger y Network (ocultar token), PDF generado y repositorio GitHub. Añadir explicación de rutas lazy, guards, interceptor, servicios HTTP, componentes, pipe, directiva, DTO y validaciones. Registrar resultado observado de cada prueba, no inventarlo. Publicar el código sin contraseñas, node_modules ni target. El informe académico final con evidencias reales y enlace GitHub se completa después de probar localmente.
