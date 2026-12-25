# QA Manual & Automation Challenge

Proyecto de pruebas manuales y automatizadas sobre la aplicación Demo Web Shop.

El proyecto incluye planificación de pruebas, diseño de casos, pruebas exploratorias, reporte de defectos, pruebas de API y automatización de escenarios funcionales utilizando Playwright y TypeScript.

## 1. Aplicación bajo prueba

- **Aplicación:** Demo Web Shop
- **URL:** https://demowebshop.tricentis.com/

### Funcionalidades cubiertas

- Registro de usuarios.
- Inicio de sesión.
- Carrito de compras.

## 2. Tecnologías y herramientas

- Playwright
- TypeScript
- Node.js
- Postman
- Chrome DevTools
- Git

## 3. Estructura del proyecto

| Carpeta / Archivo | Descripción |
|---|---|
| `docs/` | Documentación de pruebas manuales y evidencias. |
| `docs/evidence/` | Evidencias de los defectos y pruebas de API. |
| `pages/` | Page Objects con las acciones de cada página. |
| `api/` | Módulo para realizar solicitudes HTTP. |
| `tests/` | Casos de prueba automatizados. |
| `playwright.config.ts` | Configuración de Playwright. |
| `tsconfig.json` | Configuración de TypeScript. |
| `package.json` | Dependencias del proyecto. |
| `package-lock.json` | Versiones de las dependencias para instalaciones reproducibles. |

## 4. Documentación de pruebas manuales

- [Test Plan](docs/Test-Plan.md)
- [Test Cases](docs/Test-Cases.md)
- [Bug Report](docs/Bug-Report.md)
- [API Testing](docs/API-Testing.md)
- [Evidencias](docs/evidence/)

## 5. Requisitos previos

- Node.js con npm instalado.
- Git.
- Conexión a Internet.

## 6. Instalación

Clonar el repositorio:

```bash
git clone https://github.com/luzadriana-cl/qa-automation-challenge.git
```

Ingresar al directorio del proyecto:

```bash
cd qa-automation-challenge
```

Instalar las dependencias:

```bash
npm ci
```

Instalar el navegador Chromium:

```bash
npx playwright install chromium
```

## 7. Ejecución de las pruebas

### Ejecutar la suite completa

```bash
npx playwright test
```

La ejecución incluye seis pruebas funcionales de interfaz, una prueba de API y una prueba con falla intencional.

El resultado esperado es de 7 pruebas aprobadas y 1 falla intencional.

### Ejecutar todas las pruebas excluyendo la falla intencional

```bash
npx playwright test --grep-invert "@demo"
```

Resultado esperado: 7 pruebas aprobadas.

### Ejecutar las pruebas con el navegador visible

```bash
npx playwright test --headed
```

### Ejecutar las pruebas por funcionalidad

**Registro**

```bash
npx playwright test tests/register.spec.ts
```

**Login**

```bash
npx playwright test tests/login.spec.ts
```

**Carrito de compras**

```bash
npx playwright test tests/cart.spec.ts
```

**API**

```bash
npx playwright test tests/api.spec.ts
```

**Falla intencional**

```bash
npx playwright test tests/intentional-failure.spec.ts
```

> En Windows PowerShell, si la política de ejecución impide utilizar npm o npx, se pueden utilizar npm.cmd y npx.cmd respectivamente.

## 8. Casos automatizados

| ID | Funcionalidad | Escenario |
|---|---|---|
| AUT-REG-01 | Registro | Registro exitoso con datos válidos. |
| AUT-REG-02 | Registro | Registro con un email existente. |
| AUT-LOG-01 | Login | Inicio de sesión con credenciales válidas. |
| AUT-LOG-02 | Login | Inicio de sesión con contraseña incorrecta. |
| AUT-CAR-01 | Carrito | Agregar un producto al carrito. |
| AUT-CAR-02 | Carrito | Eliminar un producto del carrito. |
| API-001 | API | Validar la presencia de la propiedad departments. |
| @demo | Reportería | Falla intencional en la validación de cantidad del carrito. |

## 9. Estrategia de automatización

Se implementó el patrón Page Object Model (POM) para centralizar las acciones de cada página, facilitar la reutilización del código y simplificar su mantenimiento.

Las pruebas se diseñaron para ejecutarse de forma independiente.

Los casos de Registro y Login utilizan emails generados dinámicamente para evitar conflictos con cuentas existentes.

Las pruebas de interfaz se ejecutan en Chromium.

## 10. Falla intencional

Se incluye una prueba con falla controlada para demostrar el funcionamiento de la reportería y la generación automática de evidencias.

El escenario agrega una unidad de un producto al carrito y valida deliberadamente una cantidad incorrecta.

- Cantidad agregada: 1.
- Cantidad esperada intencionalmente: 2.
- Resultado esperado del test: Failed.

Esta prueba está identificada con la etiqueta `@demo` y no representa un defecto real de la aplicación.

## 11. Reportes y evidencias

Playwright genera automáticamente un reporte HTML interactivo después de cada ejecución.

Para visualizar el último reporte:

```bash
npx playwright show-report
```

El reporte permite consultar:

- Estado de cada prueba.
- Tiempo de ejecución.
- Detalle de los errores.
- Capturas de pantalla ante fallos de interfaz.
- Trazas de ejecución ante fallos.

### Directorios generados

| Directorio | Contenido |
|---|---|
| `playwright-report/` | Reporte HTML interactivo. |
| `test-results/` | Evidencias y archivos generados durante la ejecución. |

## 12. Pruebas de API

Se implementó un módulo independiente para realizar solicitudes HTTP mediante Playwright.

**Endpoint**

```http
GET https://www.mercadolibre.com.ar/menu/departments
```

Validaciones realizadas:

- Código de respuesta HTTP 200.
- Respuesta en formato JSON válido.
- Presencia de la propiedad `departments`.

La prueba depende de la disponibilidad del servicio externo.

Los resultados de las ejecuciones realizadas mediante Postman, Chrome y Playwright se encuentran documentados en [API Testing](docs/API-Testing.md).

## 13. Consideraciones

- Las pruebas se ejecutan sobre una aplicación pública y dependen de su disponibilidad.
- Los usuarios generados durante las pruebas permanecen registrados en la aplicación.
- La prueba de API depende de un servicio externo cuyo comportamiento puede variar según el cliente HTTP utilizado.
- La falla intencional puede excluirse mediante la etiqueta `@demo`.

## 14. Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el análisis, la elaboración de la documentación, la implementación de pruebas automatizadas y la resolución de errores.

Las conversaciones utilizadas durante el desarrollo del challenge se encuentran disponibles en [Conversaciones con IA](docs/ai-conversations/).