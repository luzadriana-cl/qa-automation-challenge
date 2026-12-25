# Plan de pruebas | Demo Web Shop

## 1. Información general

| Campo | Detalle |
| --- | --- |
| Aplicación | [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/) |
| Responsable | Luz Castelluccio |
| Creación / última revisión | 22/12/2026 → 24/12/2026 |
| Estado | Diseño de cobertura completo. Ejecución parcial. |
| Alcance principal | Registro, Login y Carrito de compras |

**Guía de lectura** · [Riesgos](#5-análisis-de-riesgos) · [Registro](#71-registro) · [Login](#72-login-y-recuperación-de-contraseña) · [Carrito](#73-carrito-de-compras) · [Suites](#8-smoke-y-regresión) · [Criterios de salida](#9-criterios-de-entrada-y-salida)

El plan reúne **165 escenarios** distribuidos entre Registro (23), Login (26), recuperación de contraseña (10) y Carrito (106). La sección 7 describe la cobertura prevista. Los resultados de la exploración se identifican por separado.

**Principal hallazgo de la exploración.** Al editar una variante para que coincida con otra que ya está en el carrito, se conserva únicamente la cantidad de la línea editada. Se reprodujo con indumentaria y computadoras configurables. La sección 10 describe el impacto y el criterio propuesto para verificar la corrección.

## 2. Objetivos

- Comprobar que un visitante pueda registrarse, volver a ingresar y acceder a los datos de su propia cuenta.
- Verificar que la tienda conserve los productos, las variantes y las cantidades elegidas al editar el carrito o cambiar de sesión.
- Contrastar los importes de cada línea con los precios y adicionales de la ficha del producto y verificar el subtotal antes de avanzar a Checkout.
- Comprobar que el usuario pueda corregir errores sin perder información ni modificar otros productos por accidente.

## 3. Alcance

### 3.1 Funcionalidades incluidas

| Área | Inicio y fin de la cobertura |
| --- | --- |
| Registro | Desde Register hasta la confirmación del alta, la sesión automática y el regreso a Home. Incluye consulta y edición básica de los datos personales en Customer info. |
| Login | Credenciales, gestión de errores, Remember me, sesión entre pestañas, retorno a la URL solicitada y cierre de sesión. |
| Forgot password | Desde el enlace de Login hasta el mensaje que devuelve la interfaz al enviar la solicitud. |
| Carrito | Incorporación, configuración, edición, eliminación, importes, cupones, Gift Cards, estimación de envío y persistencia. |
| Integración | Carrito de invitado al registrarse o iniciar sesión, separación entre cuentas y paso desde el carrito a Login o Checkout. |
| Usabilidad y accesibilidad | Teclado, foco, etiquetas, zoom y claridad de los mensajes en los flujos incluidos. |

### 3.2 Fuera de alcance

- Carga y validación de Billing Address, direcciones y métodos de envío en Checkout, pagos, confirmación y generación de órdenes. Se verifica el acceso y el regreso al carrito.
- Entrega efectiva de correos, enlaces de recuperación y cambio de contraseña. La URL de cambio de contraseña se utiliza únicamente para comprobar la redirección tras el login.
- Administración de cuentas y catálogo, inventario interno, historial de pedidos, Wishlist y comparación de productos. El catálogo sirve como punto de entrada al carrito.
- Pruebas de carga, auditoría completa de accesibilidad y consultas directas a la base de datos.

La prueba de API de Mercado Libre se documenta y evalúa por separado. Su resultado no determina la disponibilidad de Demo Web Shop.

## 4. Supuestos, dependencias y limitaciones

### 4.1 Criterio para determinar el resultado esperado

La consigna define los flujos y deja abiertas las reglas de negocio. Para establecer los resultados esperados se toman como referencia las restricciones explícitas de la interfaz, la consistencia entre operaciones equivalentes y la conservación de los datos elegidos por el usuario. Cuando varias respuestas del sistema podrían ser válidas, se registra el supuesto y se solicita confirmación funcional.

### 4.2 Dependencias

Se requiere acceso a la demo, cuentas de prueba independientes y productos disponibles. Para comparar variantes se necesitan al menos dos configuraciones del mismo artículo. Los casos con promociones y saldo requieren datos habilitados para ese uso.

### 4.3 Limitaciones y cobertura pendiente

| Condición | Alcance de la comprobación | Qué falta para cerrarla |
| --- | --- | --- |
| Ambiente público compartido | Los datos y precios pueden cambiar. La persistencia se comprueba desde la interfaz. | Registrar el precio, la configuración y el estado inicial en cada corrida. No se dispone de logs internos ni restauración del ambiente. |
| Cupones y Gift Cards | Se probaron códigos inválidos y la conservación del importe. CAR-62 a CAR-64 y CAR-68 a CAR-70 quedaron bloqueados. | Conseguir un cupón vigente y tarjetas con saldo conocido. |
| Precios y volumen | CAR-38 quedó bloqueado por falta de precios con fracción distinta de cero. No se encontró un producto con tramos de precio para CAR-42. | Obtener datos adecuados y confirmar si el catálogo ofrece descuentos por cantidad. |
| Envío | Los métodos consultados devolvieron 0.00 con y sin etiqueta Free shipping. CAR-41 y CAR-102 a CAR-105 tienen cobertura parcial en cuanto a importes. | Contrastar con una tarifa conocida antes de concluir si el cálculo es correcto. |
| Recuperación | La interfaz confirmó la solicitud y no se observó la recepción del correo. | Consultar si el servicio está habilitado en la demo. La confirmación en pantalla solo acredita la respuesta de la interfaz. |
| Remember me | Sin marcar la opción, la sesión persistió al reabrir el navegador probado. | Comparar con la opción marcada y controlar la restauración del navegador antes de evaluar LOG-18, LOG-19 y LOG-26. |

## 5. Análisis de riesgos

El impacto indica qué ocurriría si se materializara el riesgo. La prioridad de cada escenario también considera si existe una alternativa para el usuario y qué otros controles detectan el mismo problema. Sin histórico de incidencias, la evaluación es cualitativa.

| ID | Riesgo potencial y consecuencia | Impacto | Cobertura principal |
| --- | --- | --- | --- |
| R-01 | El alta falla con datos válidos y el visitante no puede crear su cuenta. | Alto | REG-01, REG-02 |
| R-02 | Dos cuentas comparten el mismo email y se pierde la identificación unívoca. | Alto | REG-08, REG-09, REG-22 |
| R-03 | El registro finaliza sin iniciar la sesión esperada. | Alto | REG-14, REG-15 |
| R-04 | La cuenta guarda datos personales distintos de los ingresados. | Alto | REG-18, REG-19 |
| R-05 | Se aceptan datos que incumplen las restricciones del registro. | Medio | REG-05, REG-07, REG-10, REG-11, REG-23 |
| R-06 | Los errores impiden identificar o corregir un campo inválido. | Medio | REG-13, REG-21 |
| R-07 | Un usuario con credenciales válidas no puede ingresar. | Alto | LOG-01, LOG-12 |
| R-08 | Credenciales inválidas permiten acceder a una cuenta. | Alto | LOG-02, LOG-03, LOG-10 |
| R-09 | Los datos personales siguen visibles tras cerrar sesión en un equipo compartido. | Alto | LOG-24, LOG-25 |
| R-10 | Se puede volver a consultar una página privada sin sesión. | Alto | LOG-22, LOG-25 |
| R-11 | Las pestañas conservan estados de sesión contradictorios tras recargar. | Medio | LOG-21 |
| R-12 | El usuario pierde el destino solicitado al autenticarse. | Medio | LOG-23 |
| R-13 | Una persona que olvidó la clave no puede solicitar la recuperación. | Alto | REC-01, REC-02 |
| R-14 | La respuesta revela si una dirección tiene cuenta. | Medio | LOG-02, LOG-03, REC-03, REC-09 |
| R-15 | El botón de compra no refleja la disponibilidad del producto. | Alto | CAR-03, CAR-04, CAR-106 |
| R-16 | Una edición elimina o duplica unidades sin que el usuario lo solicite. | Alto | CAR-30, CAR-54, CAR-56 |
| R-17 | El importe del carrito difiere del valor de los artículos elegidos. | Alto | CAR-34, CAR-35, CAR-41, CAR-47 |
| R-18 | El carrito conserva una configuración diferente de la elegida. | Alto | CAR-46, CAR-48, CAR-51 |
| R-19 | Los productos del invitado se pierden al crear una cuenta o ingresar. | Alto | CAR-79, CAR-81, CAR-82 |
| R-20 | Una cuenta accede al carrito de otra en el mismo navegador. | Alto | CAR-83, CAR-85 |
| R-21 | Un descuento o saldo modifica el importe de forma incorrecta. | Alto | CAR-62, CAR-64, CAR-69 |
| R-22 | El contador o la vista previa muestran una selección desactualizada. | Medio | CAR-10, CAR-11, CAR-39 |
| R-23 | Una cantidad inválida altera la compra o excede el máximo permitido. | Alto | CAR-15, CAR-21, CAR-57 |
| R-24 | La estimación de envío induce a error sobre el costo para el destino. | Medio | CAR-99, CAR-102, CAR-103 |
| R-25 | El usuario no puede continuar la compra pese a cumplir las condiciones. | Alto | CAR-88, CAR-89 |
| R-26 | Se avanza a Checkout sin aceptar los términos. | Alto | CAR-86 |

## 6. Estrategia de pruebas

Se trabaja desde la interfaz, con pruebas de caja negra. La exploración inicial permite identificar restricciones, mensajes y dependencias. A partir de esos resultados se diseñan recorridos repetibles y se eligen los controles que conviene automatizar.

1. **Preparación.** Registrar ambiente, cuenta, contenido inicial del carrito y producto elegido. Conservar una segunda cuenta para las pruebas de aislamiento.
2. **Smoke.** Comprobar que se pueda crear una cuenta, ingresar y actualizar un carrito antes de ampliar la ejecución.
3. **Regresión por riesgo.** Priorizar cambios de sesión, consolidación de variantes e importes. Incluir entradas inválidas y recuperación después del error.
4. **Exploración dirigida.** Variar un dato por vez cuando una operación produce un efecto inesperado. Comparar el estado antes, después y tras recargar.
5. **Cierre.** Registrar resultados, evidencias, bloqueos y riesgos abiertos. Tras una corrección, repetir la reproducción y los recorridos relacionados.

## 7. Cobertura funcional

Cada ID representa un escenario de diseño. Los seis casos manuales detallados se desarrollan por separado. La prioridad **alta** identifica operaciones centrales, acceso y conservación de datos o importes. La **media** cubre variantes, validaciones y recuperación. La **baja** corresponde a detalles secundarios con alternativa disponible.

### 7.1 Registro

**Objetivo.** Comprobar que una cuenta se crea una sola vez, que se inicia la sesión esperada y que los datos guardados coinciden con los ingresados.

**Preparación.** Comenzar sin sesión. Disponer de un email nuevo y de otro ya registrado. Para Customer info, utilizar la cuenta que acaba de completar el alta.

#### Alta y validaciones

| ID | Escenario | Prioridad |
| --- | --- | --- |
| REG-01 | Crear una cuenta completando solo los campos obligatorios. | Alta |
| REG-02 | Registrar una cuenta con todos los campos, incluido Gender. | Media |
| REG-03 | Enviar el formulario vacío y comprobar los campos señalados. | Media |
| REG-04 | Omitir de a uno los campos obligatorios y revisar el mensaje asociado. | Media |
| REG-05 | Ingresar únicamente espacios en First name y Last name. | Media |
| REG-06 | Probar nombres compuestos, acentos, apóstrofes y guiones. | Media |
| REG-07 | Comparar formatos válidos e inválidos de email. | Alta |
| REG-08 | Intentar registrar el email exacto de una cuenta existente. | Alta |
| REG-09 | Repetir el registro cambiando únicamente la capitalización del email. | Alta |
| REG-10 | Validar la longitud mínima de la contraseña (6 caracteres) mediante valores inferiores, iguales y superiores al límite permitido (5, 6 y 7 caracteres). | Alta |
| REG-11 | Enviar contraseñas que difieren en un carácter. | Alta |
| REG-12 | Completar ambos campos de contraseña con seis espacios. | Media |
| REG-13 | Corregir el dato rechazado y reenviar sin perder los demás datos válidos. | Media |

#### Confirmación, perfil y controles transversales

| ID | Escenario | Prioridad |
| --- | --- | --- |
| REG-14 | Comprobar la confirmación de alta exitosa. | Media |
| REG-15 | Verificar el inicio automático de sesión y la identidad en el header. | Alta |
| REG-16 | Usar Continue y comprobar el regreso a Home. | Media |
| REG-17 | Acceder a Customer info desde el email del header. | Media |
| REG-18 | Comparar los datos del perfil con los ingresados y recargar. | Alta |
| REG-19 | Modificar un dato personal, guardar y volver a consultar. | Media |
| REG-20 | Intentar guardar datos obligatorios vacíos o inválidos en el perfil. | Media |
| REG-21 | Recorrer el formulario con teclado y comprobar foco, etiquetas y errores. | Media |
| REG-22 | Pulsar Register dos veces seguidas y comprobar que solo se genera un alta. | Alta |
| REG-23 | Validar el comportamiento del registro al ingresar nombres y apellidos de longitud extensa, verificando el manejo de errores y el estado final de la cuenta. | Alta |

**Observaciones de la exploración en Registro**

- Gender resultó opcional.
- First name, Last name, Email, Password y Confirm password son obligatorios.
- Los nombres compuestos solo por espacios se trataron como vacíos.
- La contraseña requiere un mínimo de 6 caracteres.
- Password y Confirm password deben coincidir.
- Las contraseñas compuestas únicamente por espacios se rechazaron al enviar el formulario.
- El sistema rechazó el registro de un correo existente con distinta capitalización.
- Register y Save permanecieron habilitados y mostraron validaciones al enviar.
- Tras el alta se mostró “Your registration completed” y se inició sesión sin verificación previa por correo.
- Continue llevó a Home.
- El email del header permitió acceder a Customer info.
- Al ingresar 255 caracteres en First name y otros 255 en Last name, se mostró una página de error interno.
- Al volver a Home, la sesión de la nueva cuenta estaba activa. Queda pendiente confirmar el acceso después de cerrar sesión.

### 7.2 Login y recuperación de contraseña

**Objetivo.** Verificar la identidad de la sesión, el retorno al destino solicitado y la pérdida de acceso a información privada al salir.

**Preparación.** Utilizar una cuenta de prueba activa, una dirección inexistente y dos pestañas del mismo perfil para las pruebas de sesión. Iniciar cada prueba de credenciales sin sesión previa.

#### Autenticación

| ID | Escenario | Prioridad |
| --- | --- | --- |
| LOG-01 | Ingresar con credenciales válidas y confirmar la identidad. | Alta |
| LOG-02 | Intentar ingresar con un email no registrado. | Alta |
| LOG-03 | Ingresar un email registrado y una contraseña incorrecta. | Alta |
| LOG-04 | Enviar ambos campos vacíos. | Media |
| LOG-05 | Dejar el email vacío con una contraseña válida. | Media |
| LOG-06 | Dejar la contraseña vacía con un email registrado. | Media |
| LOG-07 | Ingresar un email con formato inválido. | Media |
| LOG-08 | Enviar ambos campos compuestos solo por espacios. | Media |
| LOG-09 | Cambiar la capitalización del email y conservar la clave válida. | Media |
| LOG-10 | Cambiar la capitalización de un carácter de la clave. | Alta |
| LOG-11 | Agregar espacios al inicio y al final del email y de la clave por separado. | Media |
| LOG-12 | Corregir credenciales tras un rechazo e iniciar sesión sin salir del formulario. | Alta |
| LOG-13 | Verificar si se conserva el email y se limpia la contraseña tras un error. | Media |
| LOG-14 | Confirmar que el header muestra la cuenta correcta y Log out. | Alta |
| LOG-15 | Navegar con Tab, comprobar el foco y enviar con Enter. | Media |

#### Sesión y redirecciones

| ID | Escenario | Prioridad |
| --- | --- | --- |
| LOG-16 | Recargar y verificar que se mantiene la identidad autenticada. | Alta |
| LOG-17 | Abrir una pestaña nueva del mismo navegador y revisar la sesión. | Media |
| LOG-18 | Cerrar y reabrir el navegador con Remember me marcado. | Media |
| LOG-19 | Repetir sin Remember me y comparar bajo la misma configuración del navegador. | Media |
| LOG-20 | Cerrar sesión y comprobar que vuelve Log in en el header. | Alta |
| LOG-21 | Cerrar sesión en una pestaña y recargar una vista privada en otra. | Alta |
| LOG-22 | Abrir directamente una URL privada sin sesión. | Alta |
| LOG-23 | Iniciar sesión tras la redirección y verificar el retorno al destino original. | Alta |
| LOG-24 | Usar Atrás después de Log out y revisar qué datos quedan visibles antes de recargar. | Alta |
| LOG-25 | Recargar la página privada anterior y comprobar que exige autenticación. | Alta |
| LOG-26 | Salir manualmente con Remember me marcado y reabrir el navegador. | Alta |

#### Solicitud de recuperación

| ID | Escenario | Prioridad |
| --- | --- | --- |
| REC-01 | Abrir Password recovery desde Forgot password. | Alta |
| REC-02 | Solicitar la recuperación de una cuenta propia de prueba. | Alta |
| REC-03 | Enviar un email válido sin cuenta registrada. | Media |
| REC-04 | Enviar el campo vacío. | Media |
| REC-05 | Completar el email solo con espacios. | Media |
| REC-06 | Probar un formato de email inválido. | Media |
| REC-07 | Agregar espacios al inicio y al final de una dirección válida. | Media |
| REC-08 | Corregir la dirección rechazada y volver a solicitar la recuperación. | Media |
| REC-09 | Contrastar mensajes de confirmación y rechazo y la información que revelan. | Media |
| REC-10 | Comprobar acceso por teclado, etiqueta y foco al corregir errores. | Media |

**Observaciones de la exploración en Login**

- El login admitió cambios de capitalización en el email.
- Al modificar mayúsculas o agregar espacios en la contraseña se rechazó el acceso.
- Un email inexistente o vacío produjo “No customer account found”.
- Con email registrado y clave vacía o incorrecta se mostró “The credentials provided are incorrect”.
- Tras el rechazo se conservó el email y se limpió la clave.
- Al ingresar desde `/customer/info` y `/customer/changepassword`, el sistema volvió a la URL solicitada tras autenticar.
- Luego de Log out, Atrás permitió ver datos personales hasta recargar. En ese momento el sitio solicitó iniciar sesión. Conviene registrar por separado la visibilidad de datos y la capacidad de volver a consultarlos.
- En Password recovery, los formatos inválidos y los emails con espacios generaron el mensaje “Wrong email” antes de enviar.
- Al ingresar un email registrado se mostró “Email with instructions has been sent to you.”
- Durante la exploración no se recibió el correo de recuperación en la casilla utilizada.
- Para un email sin cuenta, la interfaz informó que no lo encontró.

### 7.3 Carrito de compras

**Objetivo.** Verificar que las líneas, cantidades, configuraciones e importes reflejen las acciones del usuario en los distintos puntos de entrada al carrito.

**Preparación.** Definir si se comienza como invitado o con sesión, comprobar el carrito inicial y elegir artículos con stock. Para las pruebas de integración, registrar por separado lo que contiene la cuenta y lo que agrega el invitado.

#### Visualización e incorporación

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-01 | Abrir el carrito vacío y comprobar el mensaje y las acciones disponibles. | Media |
| CAR-02 | Revisar el contador en cero y la vista previa al pasar el cursor. | Media |
| CAR-03 | Agregar un producto desde Home y desde el listado de una categoría. | Alta |
| CAR-04 | Agregar un producto desde su ficha. | Alta |
| CAR-05 | Verificar el banner de confirmación tras agregar. | Media |
| CAR-06 | Abrir el carrito desde el enlace del banner. | Media |
| CAR-07 | Ingresar a /cart desde Shopping cart en el header. | Alta |
| CAR-08 | Agregar dos veces el mismo producto con idéntica configuración. | Alta |
| CAR-09 | Agregar productos diferentes y comprobar que se distinguen las líneas. | Alta |
| CAR-10 | Verificar que los productos y cantidades visualizados al hacer hover sobre Shopping cart coincidan con los del carrito. | Media |
| CAR-11 | Comprobar que el contador suma unidades aunque haya menos filas. | Alta |
| CAR-106 | Verificar la disponibilidad y el comportamiento del botón Add to cart en productos sin stock. | Alta |

**Observaciones de la exploración**

- El carrito vacío muestra el mensaje "Your Shopping Cart is empty!".
- La opción Continue shopping no se encuentra disponible cuando el carrito está vacío.
- Al agregar un producto se muestra un banner de confirmación con un enlace al carrito.
- Se puede acceder al carrito desde el header y desde el enlace del banner.
- El contador del header representa la suma de las unidades de todos los productos.
- Al hacer hover sobre Shopping cart se visualiza un resumen de los productos y el subtotal.
- Se observaron diferentes comportamientos al seleccionar Add to cart desde el listado de productos. Algunos artículos se agregan directamente al carrito, mientras que otros redireccionan a la vista de detalle para completar su configuración.
- Se identificaron diferencias en la disponibilidad del botón Add to cart entre productos informados como fuera de stock.

#### Modificación de cantidades

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-12 | Cambiar una cantidad y confirmar con Update shopping cart. | Alta |
| CAR-13 | Actualizar cantidades de varios productos en una sola operación. | Alta |
| CAR-14 | Establecer la cantidad en cero y verificar qué línea se elimina. | Alta |
| CAR-15 | Ingresar una cantidad negativa y revisar si se pierden productos. | Alta |
| CAR-16 | Ingresar 1.5 y comprobar la cantidad conservada tras actualizar. | Media |
| CAR-17 | Probar abc, símbolos y notación científica 1e2 por separado. | Media |
| CAR-18 | Enviar una cantidad vacía o compuesta por espacios. | Media |
| CAR-19 | Ingresar 003 y comprobar su normalización a 3. | Baja |
| CAR-20 | Actualizar a una unidad y comprobar que la línea se conserva. | Alta |
| CAR-21 | Probar 9999, 10000 y 10001 unidades en un artículo con máximo de 10000. | Alta |
| CAR-22 | Combinar una cantidad válida y otra inválida en filas distintas y revisar el aviso y el estado guardado. | Alta |
| CAR-23 | Recargar tras editar una cantidad sin confirmar el cambio. | Media |

**Observaciones de la exploración**

- Los cambios en las cantidades requieren presionar Update shopping cart para guardarse.
- El campo Qty. permite ingresar caracteres numéricos, alfabéticos y especiales.
- Al ingresar decimales, letras, caracteres especiales, espacios o valores vacíos, se restablece la última cantidad válida después de actualizar el carrito.
- Los ceros a la izquierda se eliminan automáticamente al actualizar la cantidad.
- La cantidad máxima permitida para el producto evaluado es de 10000 unidades.
- Al superar el límite permitido se muestra el mensaje "The maximum quantity allowed for purchase is 10000".
- Al modificar simultáneamente dos productos con cantidades válidas e inválidas, se guarda únicamente el cambio válido.
- Los cambios pendientes de confirmación se pierden al recargar la página.

#### Eliminación

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-24 | Seleccionar Remove sin actualizar y revisar el estado del carrito. | Media |
| CAR-25 | Desmarcar Remove antes de confirmar y comprobar que la fila permanece. | Media |
| CAR-26 | Eliminar una línea con varias unidades. | Alta |
| CAR-27 | Eliminar dos de tres artículos y verificar la línea restante. | Alta |
| CAR-28 | Eliminar todos los productos y comprobar el estado vacío. | Alta |
| CAR-29 | Marcar Remove y cambiar la cantidad de la misma línea antes de actualizar. | Media |
| CAR-30 | Eliminar un artículo y modificar la cantidad de otro en un solo envío. | Alta |
| CAR-31 | Recargar después de eliminar y verificar que el artículo no reaparece. | Alta |
| CAR-32 | Volver a agregar el producto eliminado y comprobar su cantidad inicial. | Media |

**Observaciones de la exploración**

- Para eliminar un producto se debe seleccionar el checkbox Remove y presionar Update shopping cart.
- La eliminación de un producto remueve todas las unidades correspondientes a esa línea del carrito.
- Es posible eliminar múltiples productos simultáneamente.
- Al seleccionar Remove y modificar la cantidad de un mismo producto, la eliminación tiene prioridad.
- Es posible eliminar un producto y modificar la cantidad de otro en una misma actualización.
- Al actualizar la cantidad de un producto a cero, este se elimina del carrito.
- Se observó que el ingreso de cantidades negativas también provoca la eliminación del producto desde el carrito.

#### Precios e importes

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-33 | Comparar el precio unitario con el precio base y los adicionales elegidos. | Alta |
| CAR-34 | Verificar el importe por línea multiplicando precio unitario y cantidad. | Alta |
| CAR-35 | Sumar las líneas y comparar el resultado con el subtotal. | Alta |
| CAR-36 | Recalcular después de cambiar las cantidades. | Alta |
| CAR-37 | Verificar que al eliminar una línea se descuenta su importe completo. | Alta |
| CAR-38 | Validar la precisión de los cálculos con precios como 10.55 y el redondeo cuando corresponda. | Media |
| CAR-39 | Comparar el subtotal con la vista previa del header. | Media |
| CAR-40 | Recargar y verificar que los importes persisten. | Media |
| CAR-41 | Conciliar el total con el subtotal y los descuentos, impuestos y envíos efectivamente aplicados. | Alta |
| CAR-42 | Probar cantidades por debajo, en el límite y por encima de un tramo de descuento si está disponible. | Media |

**Observaciones de la exploración**

- El importe de cada producto se calcula multiplicando el precio unitario por la cantidad seleccionada.
- Los costos adicionales de las características configurables se suman al precio base del producto.
- Los adicionales se aplican a cada unidad seleccionada.
- Al eliminar características con costos adicionales, se recalcula el precio del producto.
- Los subtotales se actualizan después de modificar cantidades o eliminar productos.
- El subtotal de la vista previa coincide con el subtotal del carrito.

#### Configuración y edición

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-43 | Agregar el producto con la configuración predeterminada. | Media |
| CAR-44 | Comprobar el costo unitario al elegir un adicional. | Alta |
| CAR-45 | Sumar los recargos de varias características seleccionadas. | Alta |
| CAR-46 | Agregar el mismo artículo con dos variantes y comprobar que se mantienen separadas. | Alta |
| CAR-47 | Multiplicar el precio configurado con adicionales por la cantidad elegida. | Alta |
| CAR-48 | Abrir Edit y comparar las opciones seleccionadas con la línea original. | Alta |
| CAR-49 | Modificar solo la cantidad desde Edit. | Alta |
| CAR-50 | Cambiar solo el talle y comprobar que se conservan las unidades. | Alta |
| CAR-51 | Cambiar una característica y la cantidad en la misma edición. | Alta |
| CAR-52 | Abandonar la edición sin guardar y revisar la línea original. | Media |
| CAR-53 | Confirmar sin cambios y comprobar que no se duplica el artículo. | Media |
| CAR-54 | Editar una variante para que coincida con otra existente y verificar la conservación del total de unidades. | Alta |
| CAR-55 | Quitar adicionales y comprobar que se descuentan sus importes. | Alta |
| CAR-56 | Enviar una cantidad negativa al editar un artículo existente. | Alta |
| CAR-57 | Comparar el tratamiento de cantidades inválidas en Add to cart, Edit y Update shopping cart. | Media |
| CAR-58 | Verificar que los mensajes de confirmación correspondan a la acción realizada (agregar o modificar un producto). | Media |

**Observaciones de la exploración**

- Al agregar nuevamente un producto con la misma configuración, se incrementa la cantidad existente.
- Los productos con diferentes configuraciones se muestran en líneas independientes.
- La opción Edit redirecciona a la publicación del producto conservando la configuración seleccionada.
- Es posible modificar las características y cantidades de un producto simultáneamente.
- Al abandonar la edición sin guardar los cambios, se conserva la configuración original.
- Al actualizar un producto existente se muestra el mismo mensaje de confirmación utilizado para la incorporación de nuevos productos.
- Se identificó una pérdida de unidades al modificar una variante para que coincida con otra existente en el carrito (CAR-54).
- La opción Edit no se encuentra disponible en todos los productos del carrito. Se identificó su disponibilidad en productos que permiten modificar características como talles y componentes.

#### Discount Code y Gift Cards

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-59 | Aplicar un cupón vacío o compuesto solo por espacios. | Media |
| CAR-60 | Probar un código inexistente y otro con símbolos. | Media |
| CAR-61 | Verificar cantidades guardadas e importes después de un cupón rechazado. | Alta |
| CAR-62 | Aplicar un cupón vigente y comprobar el descuento según sus condiciones. | Alta |
| CAR-63 | Quitar un descuento y verificar el importe restaurado. | Media |
| CAR-64 | Modificar cantidades con un descuento activo y recalcular. | Alta |
| CAR-65 | Aplicar una Gift Card vacía o con espacios. | Media |
| CAR-66 | Probar una Gift Card inexistente y un código con símbolos. | Media |
| CAR-67 | Comparar importes antes y después de una Gift Card rechazada. | Alta |
| CAR-68 | Aplicar una Gift Card con saldo conocido. | Alta |
| CAR-69 | Verificar el saldo a pagar cuando la tarjeta cubre solo parte del importe. | Alta |
| CAR-70 | Quitar una Gift Card y comprobar el total. | Media |
| CAR-71 | Comparar el texto de los errores de cupón y Gift Card con el control utilizado. | Baja |

**Observaciones de la exploración**

- Los códigos vacíos, inexistentes o inválidos generan un mensaje de error.
- Tanto los códigos de descuento como las Gift Cards inválidas muestran el mensaje "The coupon code you entered couldn't be applied to your order".
- Los intentos fallidos de aplicación de códigos conservan los importes y las cantidades previamente guardadas.

#### Persistencia y navegación

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-72 | Recargar y verificar que se conservan productos, configuraciones y cantidades. | Alta |
| CAR-73 | Navegar entre categorías y volver al carrito. | Media |
| CAR-74 | Abrir el carrito en otra pestaña del mismo perfil. | Media |
| CAR-75 | Modificar y eliminar artículos en una pestaña y recargar la segunda. | Alta |
| CAR-76 | Cerrar y reabrir el navegador y revisar el carrito de la cuenta. | Media |
| CAR-77 | Usar Continue shopping y regresar sin perder productos. | Media |
| CAR-78 | Navegar hacia atrás y adelante y contrastar el estado tras recargar. | Media |

**Observaciones de la exploración**

- El contenido del carrito se conserva al recargar la página.
- Los productos se mantienen durante la navegación entre categorías y publicaciones.
- Los cambios realizados en una pestaña se reflejan en las demás después de recargarlas.
- El contenido del carrito se conserva después de cerrar y reabrir el navegador en el ambiente evaluado.
- La opción Continue shopping permite regresar a la tienda conservando los productos agregados.

#### Integración con Registro y Login

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-79 | Registrar una cuenta desde una sesión invitada con artículos y revisar el carrito tras Continue. | Alta |
| CAR-80 | Verificar que los productos agregados al carrito como invitado se conserven al iniciar sesión con una cuenta cuyo carrito estaba vacío. | Alta |
| CAR-81 | Iniciar sesión con productos distintos en los dos carritos. | Alta |
| CAR-82 | Iniciar sesión con el mismo producto en ambos carritos y verificar suma de unidades y subtotal. | Alta |
| CAR-83 | Cerrar sesión y revisar lo que queda visible al invitado. | Alta |
| CAR-84 | Volver a ingresar con la misma cuenta y comprobar el contenido recuperado. | Alta |
| CAR-85 | Alternar dos cuentas en el mismo navegador y verificar que cada una conserva su carrito. | Alta |

**Observaciones de la exploración**

- Los productos agregados como invitado se conservan después de registrar una cuenta.
- Al iniciar sesión, los productos agregados como invitado se incorporan al carrito de la cuenta registrada.
- Cuando ambos carritos contienen productos idénticos, se suman sus cantidades y se recalculan los importes.
- Al cerrar sesión y volver a ingresar, se recupera el carrito asociado a la cuenta.
- Las cuentas evaluadas mantienen carritos independientes dentro del mismo navegador.

#### Acceso a Checkout

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-86 | Intentar avanzar sin aceptar los términos y verificar el bloqueo. | Alta |
| CAR-87 | Abrir Read y revisar el contenido del modal. | Media |
| CAR-88 | Aceptar los términos con sesión y verificar el acceso a Billing Address. | Alta |
| CAR-89 | Aceptar los términos como invitado y comprobar el destino. | Alta |
| CAR-90 | Volver desde Checkout y verificar el contenido del carrito. | Media |
| CAR-91 | Avanzar con una cantidad editada sin actualizar y verificar qué cantidad se utiliza. | Alta |

**Observaciones de la exploración**

- El acceso a Checkout requiere la aceptación de los términos y condiciones.
- Al intentar avanzar sin aceptarlos, se muestra el mensaje "Please accept the terms of service before the next step".
- El enlace Read abre un modal con contenido de ejemplo pendiente de configuración.
- Los usuarios autenticados son redireccionados a Billing Address.
- Los usuarios invitados son redireccionados a Login.
- Al regresar desde Checkout se conserva el contenido del carrito.
- Las modificaciones de cantidad pendientes de confirmación no se aplican al avanzar a Checkout.

#### Usabilidad y accesibilidad

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-92 | Recorrer los controles con Tab y Shift + Tab. | Media |
| CAR-93 | Comprobar que el foco sea visible y siga un orden lógico. | Media |
| CAR-94 | Marcar y desmarcar Remove con la barra espaciadora. | Media |
| CAR-95 | Aceptar los términos mediante teclado. | Media |
| CAR-96 | Acceder a la ficha mediante el nombre y la imagen, incluido el uso de Enter. | Media |
| CAR-97 | Revisar contenido y controles con zoom al 200 %. | Media |
| CAR-98 | Verificar la visibilidad y utilidad de los mensajes para corregir errores. | Media |

**Observaciones de la exploración**

- Es posible navegar entre los controles mediante Tab y Shift + Tab.
- El foco es visible durante la navegación mediante teclado.
- Los checkboxes pueden seleccionarse y deseleccionarse mediante la barra espaciadora.
- Es posible acceder a las publicaciones de los productos mediante el teclado.
- El carrito mantiene su operabilidad con un zoom del navegador del 200 %.

#### Estimate shipping

| ID | Escenario | Prioridad |
| --- | --- | --- |
| CAR-99 | Solicitar una estimación sin seleccionar Country, marcado como obligatorio. | Media |
| CAR-100 | Seleccionar United States y verificar las opciones de State / province. | Media |
| CAR-101 | Cambiar el país tras elegir California y comprobar que se restablece la selección. | Media |
| CAR-102 | Solicitar una estimación para California, 90210, y revisar los métodos ofrecidos. | Media |
| CAR-103 | Repetir con abc como código postal y observar la validación. | Media |
| CAR-104 | Actualizar cantidades y comprobar si se invalida la estimación anterior. | Media |
| CAR-105 | Comparar métodos e importes con y sin etiqueta Free shipping para el mismo destino. | Media |

**Observaciones de la exploración**

- Las opciones de State / province se actualizan según el país seleccionado.
- Al modificar el país se restablece la selección de estado o provincia.
- Se permite solicitar una estimación sin seleccionar un país, a pesar de estar identificado como obligatorio.
- Se obtienen estimaciones al ingresar un código postal con formato inválido para el país seleccionado.
- Todos los métodos de envío evaluados muestran un importe de 0.00.
- Al actualizar las cantidades del carrito se restablece la estimación de envío.

## 8. Smoke y regresión

### Smoke

Esta suite permite decidir si la versión está en condiciones de pasar a una ejecución más amplia. Los siete controles cubren el acceso a la tienda, la selección de productos y el inicio de la compra.

| ID | Funcionalidad | Escenarios asociados | Criterio de aprobación |
| --- | --- | --- | --- |
| SMK-01 | Registro | REG-01, REG-14, REG-15 | Se confirma el alta y el header muestra el email de la cuenta creada. |
| SMK-02 | Login | LOG-01, LOG-14 | Una cuenta existente ingresa y el header muestra su email y Log out. |
| SMK-03 | Logout | LOG-20, LOG-22 | Tras salir, el acceso directo a Customer info solicita autenticación. |
| SMK-04 | Incorporación de productos | CAR-04, CAR-07, CAR-11 | Al agregar una unidad desde la ficha, el contador pasa de 0 a 1 y el carrito muestra el artículo elegido. |
| SMK-05 | Modificación de cantidades | CAR-12, CAR-34, CAR-36, CAR-72 | Al actualizar de 1 a 2 unidades, el subtotal se duplica y se conserva al recargar, sin promociones aplicadas. |
| SMK-06 | Eliminación | CAR-26, CAR-28 | Al eliminar la única línea con varias unidades, el contador vuelve a cero y el carrito queda vacío. |
| SMK-07 | Acceso a Checkout | CAR-86, CAR-88 | Con sesión y un producto en el carrito, se bloquea el avance sin aceptar los términos. Tras aceptarlos se abre Billing Address. |

**Justificación**

- Usar una cuenta existente en SMK-02 permite probar Login aunque falle el alta.
- Verificar el importe después de recargar permite detectar cambios que se anuncian como exitosos pero no se guardan.
- Se incluye el bloqueo por términos sin aceptar porque se comprueba en el mismo recorrido de acceso a Checkout.
- Los valores límite, la combinación de variantes y los casos que requieren preparar varias cuentas se reservan para regresión.

**Frecuencia**

- Después de cada despliegue en el ambiente de pruebas.
- Ante cambios relevantes de configuración.
- Antes de iniciar una regresión, si aún no se ejecutó el Smoke sobre esa versión y ambiente.

**Acción ante fallos**

Registrar el paso fallido y su evidencia. Si el defecto impide continuar, bloquear únicamente los recorridos dependientes y ejecutar los demás. Repetir el control afectado después de la corrección antes de dar por aprobado el Smoke.

### Regresión

La regresión incluye el smoke. Después de cada cambio se ejecuta primero el grupo afectado junto con sus dependencias. Antes de una entrega integral se recorre la cobertura aplicable de la sección 7, con los bloqueos identificados en 4.3.

| Cambio | Cobertura dirigida adicional | Justificación |
| --- | --- | --- |
| Alta y validaciones | REG-01 a REG-23, LOG-01, CAR-79 | Un cambio en datos obligatorios puede afectar el perfil, el acceso posterior o el carrito del invitado. |
| Identidad y sesión | LOG-01 a LOG-26, REC-01 a REC-10, CAR-79 a CAR-85 | Verificar permisos, redirecciones, recuperación y separación entre cuentas. |
| Productos, cantidades o precio | CAR-01 a CAR-58, CAR-72 a CAR-82, CAR-91, CAR-106 | Comprobar disponibilidad, incorporación, edición y consolidación de productos para detectar pérdidas o importes inconsistentes. |
| Promociones y envío | CAR-33 a CAR-42, CAR-59 a CAR-71, CAR-99 a CAR-105 | Revisar cómo cada cambio afecta importes, beneficios y estimaciones. |
| Navegación y presentación | REG-21, LOG-15, REC-10, CAR-86 a CAR-98 | Preservar acceso por teclado y continuidad hasta el inicio de Checkout. |

Si se modifica la edición de variantes, CAR-54 se ejecutará junto al smoke de esa versión por el antecedente de pérdida de unidades.

## 9. Criterios de entrada y salida

### Criterios de entrada (Entry Criteria)

- Ambiente de pruebas disponible y accesible.
- Funcionalidades incluidas en el alcance disponibles para su validación.
- Disponibilidad de los datos de prueba necesarios para cada escenario.
- Alcance y escenarios de prueba definidos.

### Criterios de suspensión y reanudación

- Se suspenderán las pruebas afectadas por bloqueos del ambiente,
  defectos impeditivos o falta de datos de prueba.
- Se continuará con la ejecución de los escenarios independientes.
- Las pruebas bloqueadas se retomarán una vez resuelta la causa
  del bloqueo.

### Criterios de salida (Exit Criteria)

- Ejecución satisfactoria de la suite de Smoke.
- Ejecución de los escenarios de prioridad alta aplicables.
- Ausencia de defectos críticos o bloqueantes abiertos, salvo
  aceptación explícita del riesgo por parte de los responsables.
- Defectos encontrados documentados y priorizados.
- Escenarios bloqueados o pendientes identificados y justificados.
- Resultados de la ejecución y riesgos pendientes comunicados.

## 10. Gestión de defectos

Registrar título, ambiente, precondiciones, datos, pasos, resultado actual y esperado, evidencia, frecuencia, severidad y prioridad propuestas. La severidad refleja el impacto observado. La prioridad considera urgencia, exposición y alternativas disponibles. QA reproduce y verifica la corrección, Desarrollo investiga la causa y Producto aclara reglas ambiguas.

### Hallazgo prioritario · CAR-54

Con dos variantes de una blusa (3 unidades 2X y 5X), se cambió únicamente el talle 5X a 2X. El carrito pasó de 8 a 5 unidades. En otra prueba se cambió también la cantidad de la segunda línea a 2 y quedaron 2 unidades en lugar de las 5 resultantes de conservar ambas cantidades. Se observó el mismo patrón al igualar configuraciones de una computadora.

**Criterio propuesto.** Cambiar únicamente una característica debería conservar la cantidad total solicitada. Si la tienda agrupa configuraciones idénticas, se espera que sume las unidades, como ocurre al agregar el mismo producto o al consolidar los carritos tras el login. Confirmar con Producto cómo representar las líneas y evitar el descarte silencioso de unidades.

**Otros puntos para revisar.** Edición de cantidades negativas, visibilidad de datos al volver atrás después del logout y estimación sin país. Mantenerlos separados del defecto principal hasta confirmar las condiciones de reproducción y la regla esperada.

## 11. Estrategia de automatización

Se implementaron seis pruebas funcionales de interfaz utilizando Playwright y TypeScript, distribuidas en dos casos por cada funcionalidad.

La selección de los escenarios se realizó considerando los siguientes criterios:

- Criticidad de las funcionalidades para el negocio.
- Frecuencia de uso.
- Cobertura de escenarios positivos y negativos.
- Repetibilidad e independencia de las pruebas.
- Mantenibilidad del código.
- Valor de los escenarios para futuras ejecuciones de regresión.

### 11.1 Casos automatizados

| ID | Cobertura | Escenario | Validación principal |
|---|---|---|---|
| AUT-REG-01 | REG-01, REG-14 | Registro con datos válidos. | Se muestra el mensaje de registro exitoso. |
| AUT-REG-02 | REG-08 | Registro con un email existente. | Se muestra el mensaje de error correspondiente. |
| AUT-LOG-01 | LOG-01 | Login con credenciales válidas. | Se visualiza el email del usuario autenticado en el header. |
| AUT-LOG-02 | LOG-03 | Login con contraseña incorrecta. | Se muestra el mensaje de credenciales incorrectas. |
| AUT-CAR-01 | CAR-04 | Agregar un producto al carrito. | Se verifica el nombre del producto y la cantidad agregada. |
| AUT-CAR-02 | CAR-28 | Eliminar el único producto del carrito. | Se verifica el mensaje de carrito vacío. |

### 11.2 Justificación de la selección

- **Registro:** Se priorizó la creación exitosa de una cuenta y la validación de unicidad del email.
- **Login:** Se seleccionaron escenarios de autenticación exitosa y rechazo de credenciales incorrectas.
- **Carrito:** Se priorizaron las operaciones de agregar y eliminar productos por ser acciones fundamentales del flujo de compra.

Los escenarios de mayor complejidad y los casos límite se contemplaron dentro de la cobertura manual y podrán incorporarse en futuras ampliaciones de la suite automatizada.

### 11.3 Automatización de API

Se implementó un módulo independiente para realizar solicitudes HTTP mediante Playwright.

La prueba automatizada ejecuta una solicitud GET al endpoint de Mercado Libre y verifica:

- Código de respuesta HTTP 200.
- Respuesta en formato JSON válido.
- Presencia de la propiedad `departments`.

La estrategia y los resultados obtenidos se encuentran documentados en `API-Testing.md`.

## 12. Entregables

| Ubicación prevista | Contenido |
| --- | --- |
| `docs/Test-Plan.md` | Plan integral, riesgos, cobertura por escenario y estrategia de Smoke y Regresión (sección 8). |
| `docs/Test-Cases.md` | Tres casos detallados de Login y tres de Carrito con datos, pasos y resultados esperados. |
| `docs/Bug-Report.md` y `docs/evidence/` | Dos defectos documentados, BUG-001 y BUG-002, con sus respectivas evidencias. |
| `docs/API-Testing.md` | Proceso de pruebas de API y ejemplo documentado. |
| `docs/ai-conversations/` | Conversaciones completas y sin alteraciones utilizadas para el challenge. |
| `tests/`, módulos auxiliares y configuración | Seis pruebas funcionales, una falla controlada y una prueba de API. |
| Reporte HTML y capturas | Resultados por prueba y evidencia automática de los fallos de interfaz. |
| `README.md` | Instalación, dependencias, comandos de ejecución y consulta de reportes. |

La entrega se realizará mediante un repositorio público de GitHub. Antes de compartir el enlace por correo, comprobar desde una instalación limpia que los comandos documentados funcionan y que las evidencias se pueden consultar.
