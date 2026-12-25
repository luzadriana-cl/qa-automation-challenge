# Bug Reports | Demo Web Shop

## BUG-001 | Pérdida de unidades al editar un producto para que coincida con una configuración existente en el carrito

**Description**

Al modificar las características de un producto para que
coincidan con las de otro existente en el carrito, el sistema
conserva únicamente la cantidad del producto editado,
descartando las unidades previamente agregadas.

Esto podría ocasionar que el usuario finalice una compra
con una cantidad inferior a la seleccionada originalmente.

| Campo | Detalle |
|---|---|
| Environment | Demo Web Shop - Windows - Google Chrome |
| Severity | Major |
| Priority | High |
| Related Test Case | TC-CAR-003 |
| Related Test Scenario | CAR-54 |

**Preconditions**

- Usuario autenticado.
- Carrito de compras vacío.
- Producto Build your own cheap computer disponible.

**Test Data**

| Característica | Configuración A | Configuración B |
|---|---|---|
| Processor | Medium | Fast |
| RAM | 2 GB | 8 GB |
| HDD | 320 GB | 400 GB |
| Software | Ninguno | Image Viewer, Office Suite y Other Office Suite |
| Cantidad | 2 | 1 |
| Precio unitario | 815.00 | 1205.00 |

**Steps to Reproduce**

1. Acceder a la publicación de Build your own cheap computer.
2. Agregar dos unidades con la configuración A.
3. Agregar una unidad con la configuración B.
4. Ingresar a Shopping cart.
5. Seleccionar Edit sobre el producto con la configuración B.
6. Modificar sus características para que coincidan con la configuración A.
7. Mantener la cantidad en una unidad y presionar Update.
8. Ingresar nuevamente a Shopping cart.

**Actual Result**

El carrito conserva únicamente una unidad con la configuración A,
descartando las dos unidades preexistentes.

- Cantidad total: 1.
- Subtotal: 815.00.

**Expected Result**

La modificación de las características del producto debería
conservar las tres unidades originalmente seleccionadas,
independientemente de cómo se agrupen las líneas del carrito.

- Cantidad total: 3.
- Subtotal: 2445.00.

**Evidence**

![Reproducción del defecto](evidence/BUG-001/cart-quantity-loss.gif)

---

## BUG-002 | Error interno durante el registro con nombres y apellidos de 255 caracteres a pesar de la creación exitosa de la cuenta

**Description**

Al completar los campos First name y Last name con 255
caracteres cada uno y enviar el formulario de registro,
la aplicación muestra una página de error interno.
Sin embargo, al regresar a la Homepage, el usuario
se encuentra autenticado con el email utilizado.

El mensaje de error podría llevar al usuario a interpretar
que el registro no se completó y realizar nuevos intentos
de creación de la cuenta.

| Campo | Detalle |
|---|---|
| Environment | Demo Web Shop - Windows - Google Chrome |
| Severity | Major |
| Priority | High |
| Related Test Scenario | REG-23 |

**Preconditions**

- Usuario sin sesión iniciada.
- Disponer de un email que no se encuentre registrado.

**Test Data**

| Campo | Valor |
|---|---|
| First name | Cadena alfabética de 255 caracteres |
| Last name | Cadena alfabética de 255 caracteres |
| Email | Email único con formato válido |
| Password | Test1234 |
| Confirm password | Test1234 |

**Steps to Reproduce**

1. Acceder a https://demowebshop.tricentis.com/register.
2. Completar First name con una cadena de 255 caracteres.
3. Completar Last name con una cadena de 255 caracteres.
4. Ingresar un email válido no registrado.
5. Completar Password y Confirm password con valores válidos coincidentes.
6. Presionar Register.
7. Verificar la respuesta de la aplicación.
8. Acceder directamente a la Homepage desde la URL.
9. Verificar el estado de la sesión y el email disponible en el header.

**Actual Result**

La aplicación muestra una página de error interno con el mensaje:

> We're sorry, an internal error occurred.

Al acceder a la Homepage, se visualiza el email utilizado
durante el registro y la opción Log out, indicando que
la sesión se encuentra activa.

**Expected Result**

La aplicación debería procesar el registro de manera consistente.

- Si la longitud ingresada está permitida, la cuenta debería
  crearse correctamente y mostrarse el mensaje de confirmación.
- Si la longitud supera el límite permitido, debería mostrarse
  un mensaje de validación y evitarse la creación de la cuenta.

En ambos casos, la operación debería completarse sin generar
una página de error interno.

**Evidence**

![Reproducción del error de registro](evidence/BUG-002/registration-internal-error.gif)

---

## Hallazgos adicionales durante las pruebas exploratorias

Durante las pruebas exploratorias se identificaron otros comportamientos que podrían representar defectos funcionales, inconsistencias de usabilidad o limitaciones de configuración del ambiente.

Se documentan como hallazgos adicionales debido a que no se dispone de especificaciones funcionales que permitan confirmar todos los comportamientos esperados.

| ID | Hallazgo | Clasificación |
|---|---|---|
| OBS-01 | Al ingresar una cantidad negativa en el carrito y presionar Update shopping cart, el producto se elimina sin mostrar ningún mensaje de validación o advertencia. | Posible defecto funcional |
| OBS-02 | Al acceder a la ficha de un producto mediante la opción Edit del carrito, ingresar una cantidad negativa y presionar Update por primera vez, el sistema muestra un mensaje de éxito indicando que el producto fue agregado al carrito. Al repetir la operación, se muestra el mensaje de validación "Quantity should be positive". | Inconsistencia de validación |
| OBS-03 | Al editar un producto desde el carrito, el sistema muestra el mensaje "The product has been added to your shopping cart", incluso cuando no se realizaron modificaciones ni se agregaron nuevas unidades. | Inconsistencia de UX |
| OBS-04 | Se identificó un producto sin stock (Genuine Leather Handbag with Cell Phone Holder & Many Pockets) que presenta el botón Add to cart, mientras que otros productos sin disponibilidad no muestran dicha opción. | Posible inconsistencia funcional |
| OBS-05 | El estimador de costos de envío devuelve importes de 0.00 para todos los métodos de envío y destinos probados. | Posible limitación de configuración |
| OBS-06 | El estimador de envío permite ingresar un código postal compuesto únicamente por letras para Estados Unidos y devuelve opciones de envío sin mostrar un mensaje de validación. | Posible defecto de validación |
| OBS-07 | El estimador de envío permite consultar las opciones de envío sin seleccionar un país, aunque el campo se encuentra identificado como obligatorio. | Posible defecto de validación |
| OBS-08 | El modal de términos y condiciones accesible desde el carrito contiene texto de ejemplo pendiente de personalización. | Contenido pendiente de configuración |
| OBS-09 | El botón Add to cart presenta diferentes comportamientos según el producto seleccionado. En algunos casos agrega el producto directamente al carrito y en otros redirecciona a la ficha del producto, sin anticipar al usuario que debe completar una configuración adicional. Este comportamiento podría estar relacionado con atributos obligatorios del producto. | Inconsistencia de UX |