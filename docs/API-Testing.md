# API Testing

## 1. Estrategia de pruebas de API

### 1.1 Identificación del servicio

- Identificar la funcionalidad y el objetivo del servicio.
- Revisar la documentación disponible (Swagger, OpenAPI u otras especificaciones).
- En caso de no contar con documentación, identificar las solicitudes HTTP mediante la pestaña Network de las herramientas de desarrollador del navegador.
- Identificar los endpoints involucrados y sus dependencias.

### 1.2 Análisis del endpoint

- Identificar el método HTTP correspondiente (GET, POST, PUT, PATCH, DELETE).
- Identificar los parámetros obligatorios y opcionales.
- Revisar los headers requeridos.
- Identificar el mecanismo de autenticación, si corresponde.
- Analizar la estructura del request y del response.
- Identificar los códigos de estado y mensajes de error esperados.

### 1.3 Diseño de casos de prueba

- Definir los escenarios positivos y negativos.
- Identificar las validaciones de campos obligatorios, formatos y valores límite.
- Definir los datos de prueba necesarios.
- Establecer los resultados esperados según las reglas de negocio y el contrato del servicio.

### 1.4 Preparación del ambiente

- Configurar el ambiente y la URL base del servicio.
- Configurar la solicitud en Postman.
- Incorporar los parámetros, headers, credenciales y body requeridos.
- Verificar la disponibilidad de los datos de prueba.

### 1.5 Ejecución y validación

- Ejecutar la solicitud HTTP.
- Verificar el código de estado obtenido.
- Validar la estructura y el contenido de la respuesta.
- Comprobar los tipos de datos y las propiedades requeridas.
- Verificar el cumplimiento de las reglas de negocio.
- Validar la persistencia de los datos en operaciones que impliquen modificaciones.
- Comparar los resultados obtenidos con los esperados.
- Registrar evidencias y reportar los defectos identificados.

---

## 2. Caso de prueba de API

### TC-API-001 | Validar la presencia de la propiedad departments

**Objetivo**

Verificar que la respuesta del servicio de Mercado Libre
contenga la propiedad departments.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional positiva |
| Método HTTP | GET |
| Herramientas | Postman / Chrome DevTools / Playwright |

**Precondiciones**

- Conexión a Internet disponible.
- Acceso al endpoint proporcionado en la consigna.

**Request**

| Parámetro | Valor |
|---|---|
| Base URL | https://www.mercadolibre.com.ar |
| Endpoint | /menu/departments |
| Method | GET |
| Query Parameters | Ninguno |
| Body | Ninguno |
| Autenticación | Sin credenciales configuradas manualmente |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Configurar una solicitud GET al endpoint https://www.mercadolibre.com.ar/menu/departments. | La solicitud queda configurada con el método y la URL correspondientes. |
| 2 | Ejecutar la solicitud. | El servicio responde con un código HTTP 200 OK. |
| 3 | Inspeccionar el body de la respuesta. | La respuesta contiene la propiedad departments. |

**Resultados obtenidos**

| Herramienta | Status Code | Resultado |
|---|---|---|
| Postman | 403 Forbidden | Acceso rechazado. La respuesta contiene una página de error en formato HTML. |
| Chrome DevTools | 200 OK | Se verifica la presencia de la propiedad departments en la respuesta. |
| Playwright | 200 OK | Se valida automáticamente la presencia de la propiedad departments en la respuesta JSON. |

**Observaciones**

- La solicitud ejecutada desde Postman devolvió un código HTTP 403 Forbidden y una respuesta en formato HTML.
- Desde Google Chrome se obtuvo una respuesta HTTP 200 OK con la propiedad `departments`.
- La ejecución automatizada mediante Playwright también devolvió un código HTTP 200 OK y permitió validar correctamente la presencia de la propiedad `departments`.
- No se dispone de información suficiente para determinar la causa de la diferencia entre las respuestas obtenidas.
- La validación funcional solicitada se completó satisfactoriamente tanto desde el navegador como mediante la prueba automatizada.

**Evidence**

**Postman - HTTP 403 Forbidden**

![Postman response](evidence/API-001/postman-403.png)

**Chrome DevTools - HTTP 200 OK**

![Chrome status](evidence/API-001/chrome-200.png)

**Response Body - departments**

![Response body](evidence/API-001/response-departments.png)