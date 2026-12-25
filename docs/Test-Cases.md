# Casos de prueba | Demo Web Shop

| Campo | Detalle |
|---|---|
| Proyecto | Tricentis Demo Web Shop |
| URL | https://demowebshop.tricentis.com/ |
| Responsable | Luz Castelluccio |
| Fecha de creación | 23/12/2026 |
| Documento de referencia | [Test Plan](Test-Plan.md) |

## 1. Login

### TC-LOG-001 | Inicio de sesión exitoso y redirección a una página privada

**Objetivo**

Verificar que un usuario sin sesión activa que intente acceder
a una página privada sea redireccionado al formulario de Login
y que, luego de autenticarse correctamente, pueda acceder a
la página originalmente solicitada.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional positiva / Integración |
| Escenarios asociados | LOG-01, LOG-14, LOG-22, LOG-23 |

**Precondiciones**

- Usuario previamente registrado y con cuenta activa.
- Usuario sin sesión iniciada.
- Navegador sin una sesión autenticada de otro usuario.

**Datos de prueba**

| Dato | Valor |
|---|---|
| Email | Email de una cuenta de prueba previamente registrada |
| Password | Contraseña válida asociada a la cuenta |
| URL privada | https://demowebshop.tricentis.com/customer/info |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Ingresar directamente a la URL privada desde la barra de direcciones del navegador. | El sistema redirecciona al formulario de Login sin exponer los datos personales de la cuenta. |
| 2 | Completar el campo Email con una dirección registrada. | El campo muestra el email ingresado sin errores de formato. |
| 3 | Completar el campo Password con la contraseña válida. | La contraseña se visualiza enmascarada. |
| 4 | Seleccionar el botón Log in. | El sistema autentica al usuario y redirecciona a la página My account - Customer info. |
| 5 | Verificar la URL de la página. | La URL corresponde a /customer/info, destino solicitado antes de la autenticación. |
| 6 | Verificar las opciones disponibles en el header. | Se visualizan el email del usuario autenticado y la opción Log out. |
| 7 | Verificar la información personal disponible en Customer info. | Los datos corresponden a la cuenta utilizada durante la autenticación. |

**Postcondiciones**

- El usuario permanece autenticado.
- La página Customer info se encuentra disponible.
- Los datos personales de la cuenta permanecen sin modificaciones.

---
### TC-LOG-002 | Inicio de sesión con contraseña incorrecta y posterior corrección

**Objetivo**

Verificar que el sistema rechace un intento de autenticación
con una contraseña incorrecta y permita al usuario corregir
sus credenciales e iniciar sesión exitosamente sin abandonar
el formulario.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional negativa / Recuperación ante errores |
| Escenarios asociados | LOG-03, LOG-12, LOG-13, LOG-14 |

**Precondiciones**

- Contar con una cuenta de prueba previamente registrada y activa.
- Usuario sin sesión iniciada.
- Conocer las credenciales válidas de la cuenta.

**Datos de prueba**

| Dato | Valor |
|---|---|
| Email | Email de una cuenta de prueba registrada |
| Password válida | Contraseña asociada a la cuenta |
| Password inválida | Contraseña válida con un carácter adicional al final |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Ingresar a la Homepage y seleccionar Log in desde el header. | Se visualiza el formulario de autenticación. |
| 2 | Completar el campo Email con una dirección registrada. | El campo muestra el email ingresado sin errores de formato. |
| 3 | Completar el campo Password con la contraseña incorrecta. | La contraseña se visualiza enmascarada. |
| 4 | Seleccionar el botón Log in. | El sistema rechaza la autenticación y muestra el mensaje "Login was unsuccessful. Please correct the errors and try again. The credentials provided are incorrect." |
| 5 | Verificar el estado de los campos del formulario. | El campo Email conserva el valor ingresado y el campo Password se encuentra vacío. |
| 6 | Verificar las opciones disponibles en el header. | El usuario permanece sin autenticar y se mantienen disponibles las opciones Register y Log in. |
| 7 | Completar el campo Password con la contraseña correcta sin modificar el email. | El formulario permite ingresar nuevamente la contraseña. |
| 8 | Seleccionar el botón Log in. | El usuario inicia sesión correctamente y el mensaje de error anterior deja de visualizarse. |
| 9 | Verificar el header. | Se visualizan el email correspondiente a la cuenta autenticada y la opción Log out. |

**Postcondiciones**

- El usuario permanece autenticado con la cuenta utilizada durante la prueba.
- Las credenciales originales de la cuenta permanecen sin modificaciones.

---

### TC-LOG-003 | Cierre de sesión y validación de acceso a páginas privadas desde múltiples pestañas

**Objetivo**

Verificar que el cierre de sesión realizado desde una pestaña
invalide la sesión en las demás pestañas del mismo navegador,
impidiendo el acceso a páginas privadas luego del logout.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional / Gestión de sesión |
| Escenarios asociados | LOG-17, LOG-20, LOG-21, LOG-22, LOG-25 |

**Precondiciones**

- Contar con una cuenta de prueba previamente registrada y activa.
- Usuario autenticado en la plataforma.
- Utilizar dos pestañas pertenecientes al mismo perfil del navegador.

**Datos de prueba**

| Dato | Valor |
|---|---|
| Pestaña A | https://demowebshop.tricentis.com/ |
| Pestaña B | https://demowebshop.tricentis.com/customer/info |
| URL privada adicional | https://demowebshop.tricentis.com/customer/changepassword |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Acceder a la Homepage desde la pestaña A. | Se visualizan el email del usuario autenticado y la opción Log out en el header. |
| 2 | Abrir una segunda pestaña e ingresar directamente a la URL de Customer info. | Se permite el acceso sin solicitar nuevamente las credenciales. |
| 3 | Verificar la información personal disponible en la pestaña B. | Los datos corresponden al mismo usuario autenticado en la pestaña A. |
| 4 | Regresar a la pestaña A y seleccionar Log out. | Se cierra la sesión y se visualizan las opciones Register y Log in en el header. |
| 5 | Regresar a la pestaña B y recargar la página. | El sistema redirecciona al formulario de Login y deja de mostrar la información personal del usuario. |
| 6 | Ingresar directamente a la URL de Change password desde la pestaña B. | El sistema solicita autenticación e impide el acceso al formulario de cambio de contraseña. |
| 7 | Recargar la pestaña A. | El usuario permanece sin autenticar y se mantienen disponibles las opciones Register y Log in. |

**Postcondiciones**

- La sesión permanece cerrada en ambas pestañas.
- El acceso a las páginas privadas requiere una nueva autenticación.

---

## 2. Carrito de compras

### TC-CAR-001 | Consolidación de cantidades de un mismo producto al iniciar sesión

**Objetivo**

Verificar que, al iniciar sesión, se conserven y acumulen
las unidades de un mismo producto previamente agregado
al carrito de una cuenta registrada y al carrito de un
usuario invitado, actualizando correctamente los importes.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional positiva / Integración |
| Escenarios asociados | CAR-08, CAR-11, CAR-34, CAR-35, CAR-72, CAR-82 |

**Precondiciones**

- Contar con una cuenta de prueba previamente registrada y activa.
- Usuario inicialmente autenticado.
- Carrito de la cuenta registrada vacío.
- Producto seleccionado disponible para su compra.
- No contar con descuentos ni promociones aplicadas.

**Datos de prueba**

| Dato | Valor |
|---|---|
| Producto | Computing and Internet |
| Precio unitario | 10.00 |
| Cantidad como usuario registrado | 2 |
| Cantidad como usuario invitado | 3 |
| Cantidad final esperada | 5 |
| Subtotal esperado | 50.00 |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Acceder a la publicación del producto Computing and Internet. | Se visualiza el producto con un precio unitario de 10.00. |
| 2 | Ingresar 2 unidades en el campo Qty. y seleccionar Add to cart. | Se muestra el mensaje de confirmación y el contador del header indica 2 unidades. |
| 3 | Ingresar a Shopping cart. | Se visualiza una única línea del producto con 2 unidades y un subtotal de 20.00. |
| 4 | Seleccionar Log out. | Se cierra la sesión y el usuario pasa a navegar como invitado. |
| 5 | Verificar el carrito del usuario invitado. | El carrito de invitado se encuentra vacío y no muestra los productos asociados a la cuenta registrada. |
| 6 | Acceder nuevamente al mismo producto, ingresar 3 unidades y seleccionar Add to cart. | Se agregan 3 unidades al carrito del usuario invitado. |
| 7 | Ingresar a Shopping cart. | Se visualizan 3 unidades del producto y un subtotal de 30.00. |
| 8 | Seleccionar Log in e iniciar sesión con las credenciales de la cuenta utilizada inicialmente. | El usuario se autentica correctamente y el contador del header indica 5 unidades. |
| 9 | Ingresar nuevamente a Shopping cart. | Se visualiza una única línea del producto con 5 unidades, un precio unitario de 10.00 y un subtotal de 50.00. |
| 10 | Recargar la página. | Se conservan las 5 unidades y el subtotal de 50.00. |

**Postcondiciones**

- El usuario permanece autenticado.
- El carrito de la cuenta registrada contiene las 5 unidades consolidadas.

---

### TC-CAR-002 | Modificación y eliminación simultánea de productos con recálculo de importes

**Objetivo**

Verificar que el sistema permita modificar la cantidad de
un producto y eliminar otro en una misma actualización,
conservando los productos restantes y recalculando
correctamente las cantidades e importes del carrito.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional positiva / Integridad de datos |
| Escenarios asociados | CAR-11, CAR-12, CAR-26, CAR-30, CAR-31, CAR-34, CAR-35, CAR-36, CAR-37, CAR-39 |

**Precondiciones**

- Usuario autenticado con el carrito vacío.
- Productos disponibles para su compra.
- No contar con descuentos ni promociones aplicadas.

**Datos de prueba**

| Producto | Precio unitario | Cantidad inicial | Importe inicial |
|---|---:|---:|---:|
| Computing and Internet | 10.00 | 2 | 20.00 |
| Fiction | 24.00 | 2 | 48.00 |
| Total | | 4 | 68.00 |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Agregar 2 unidades del producto Computing and Internet al carrito. | El producto se incorpora correctamente y el contador indica 2 unidades. |
| 2 | Agregar 2 unidades del producto Fiction al carrito. | El producto se incorpora correctamente y el contador indica 4 unidades. |
| 3 | Ingresar a Shopping cart. | Se visualizan dos líneas de productos con importes de 20.00 y 48.00 respectivamente, y un subtotal de 68.00. |
| 4 | Modificar la cantidad de Computing and Internet de 2 a 5 unidades. | El campo Qty. muestra el nuevo valor ingresado, pendiente de confirmación. |
| 5 | Seleccionar el checkbox Remove correspondiente al producto Fiction. | El checkbox queda seleccionado y se conserva la cantidad ingresada para Computing and Internet. |
| 6 | Presionar Update shopping cart. | Se elimina la línea correspondiente a Fiction y se actualiza la cantidad de Computing and Internet a 5 unidades. |
| 7 | Verificar los importes del carrito. | El precio unitario permanece en 10.00, el importe de la línea es de 50.00 y el subtotal es de 50.00. |
| 8 | Verificar el contador y realizar hover sobre Shopping cart en el header. | El contador indica 5 unidades y la vista previa muestra únicamente Computing and Internet con un subtotal de 50.00. |
| 9 | Recargar la página. | Se conserva la cantidad actualizada, el producto eliminado no vuelve a aparecer y el subtotal permanece en 50.00. |

**Postcondiciones**

- El carrito contiene únicamente 5 unidades de Computing and Internet.
- El producto Fiction permanece eliminado después de la actualización.

---

### TC-CAR-003 | Conservación de unidades al editar un producto para que coincida con una configuración existente

**Objetivo**

Verificar que, al modificar las características de un producto
configurable para que coincidan con las de otro producto
existente en el carrito, se conserven las unidades previamente
agregadas y se recalculen correctamente los importes.

| Campo | Detalle |
|---|---|
| Prioridad | Alta |
| Tipo de prueba | Funcional / Integridad de datos / Regresión |
| Escenarios asociados | CAR-11, CAR-34, CAR-35, CAR-46, CAR-47, CAR-48, CAR-50, CAR-54, CAR-55, CAR-72 |

**Precondiciones**

- Usuario autenticado con el carrito vacío.
- Producto Build your own cheap computer disponible.
- No contar con descuentos ni promociones aplicadas.

**Datos de prueba**

| Característica | Configuración A | Configuración B |
|---|---|---|
| Producto | Build your own cheap computer | Build your own cheap computer |
| Precio base | 800.00 | 800.00 |
| Processor | Medium (+15.00) | Fast (+100.00) |
| RAM | 2 GB | 8 GB (+60.00) |
| HDD | 320 GB | 400 GB (+100.00) |
| Software | Ninguno | Image Viewer, Office Suite y Other Office Suite (+145.00) |
| Precio unitario | 815.00 | 1205.00 |
| Cantidad inicial | 2 | 1 |
| Importe inicial | 1630.00 | 1205.00 |

**Pasos de ejecución**

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Acceder a la publicación de Build your own cheap computer. | Se visualizan las opciones de configuración y el precio base del producto. |
| 2 | Seleccionar la configuración A, ingresar 2 unidades y presionar Add to cart. | Se incorporan 2 unidades con la configuración seleccionada. |
| 3 | Acceder nuevamente a la publicación, seleccionar la configuración B, ingresar 1 unidad y presionar Add to cart. | Se incorpora una unidad adicional con una configuración diferente. |
| 4 | Ingresar a Shopping cart. | Se visualizan dos líneas independientes, con 3 unidades en total y un subtotal de 2835.00. |
| 5 | Seleccionar Edit sobre el producto correspondiente a la configuración B. | Se abre la publicación con las características de la configuración B y una unidad seleccionada. |
| 6 | Modificar Processor a Medium, RAM a 2 GB, HDD a 320 GB y desmarcar todas las opciones de Software. | Las características seleccionadas coinciden con la configuración A. |
| 7 | Mantener la cantidad en 1 y presionar Update. | Se actualizan las características del producto sin modificar la cantidad total de unidades del carrito. |
| 8 | Ingresar nuevamente a Shopping cart. | Se conservan las 3 unidades del producto con la configuración A y un precio unitario de 815.00. |
| 9 | Verificar el contador del header y el subtotal del carrito. | El contador indica 3 unidades y el subtotal corresponde a 2445.00. |
| 10 | Recargar la página. | Se mantienen las 3 unidades y el subtotal de 2445.00. |

**Postcondiciones**

- El carrito conserva las 3 unidades originalmente seleccionadas.
- Todas las unidades presentan las características de la configuración A.

**Criterio utilizado para definir el resultado esperado**

La modificación de las características de un producto sin
alterar su cantidad debería conservar el total de unidades
seleccionadas por el usuario. Este criterio se fundamenta
en el comportamiento observado al agregar productos con
configuraciones idénticas y al consolidar los carritos
durante el inicio de sesión.

La forma de agrupación de las líneas queda sujeta a la
definición funcional correspondiente.

---
**Observaciones de la ejecución exploratoria**

Durante la exploración se identificó que, al modificar
la configuración de un producto para que coincida con
otra existente en el carrito, el sistema conserva únicamente
la cantidad correspondiente al producto editado, descartando
las unidades previamente agregadas.