
// ⸻
// 🔹 Ejemplo de flujo
// 	1.	Un administrador cambia status de Sala A de ACTIVE → MAINTENANCE.
// 	2.	Actualizas el Room.status en la tabla principal.
// 	3.	Inserta un registro en RoomHistory:

await prisma.$transaction([
  prisma.room.update({
    where: { id: roomId },
    data: { status: "MAINTENANCE" }
  }),
  prisma.roomHistory.create({
    data: {
      roomId: roomId,
      oldStatus: "ACTIVE",
      newStatus: "MAINTENANCE",
      changedBy: adminUserId // opcional
    }
  })
]);

// 🔹 Cómo consultar el historial
// 	•	Ver todos los cambios de estado de una sala:

const history = await prisma.roomHistory.findMany({
    where: { roomId: 1 },
    orderBy: { changedAt: "desc" }
  });

//   •	Respuesta de ejemplo:
// [
//     {
//       "oldStatus": "ACTIVE",
//       "newStatus": "MAINTENANCE",
//       "changedAt": "2025-09-25T10:00:00Z",
//       "changedBy": 3
//     },
//     {
//       "oldStatus": "MAINTENANCE",
//       "newStatus": "ACTIVE",
//       "changedAt": "2025-09-20T14:00:00Z",
//       "changedBy": 3
//     }
//   ]

// ✅ Con esto tienes:
// 	•	El estado actual en Room.
// 	•	El historial completo en RoomHistory.
// 	•	Opción de saber quién hizo el cambio (changedBy).



// con Angular v20 y angular material hacer las vistas de /registrar donde los valores son: usuario, email, contrasena, repetir contrasena. Donde se enviara al backend mediante el metodo POST http://localhost:3000/api/auth/register y el payload {name, email, password}, al hacer click en el boton Registrar, pero al hacer click al boton Registrar este me abrira un modal de confirmacion donde diga "desea registrar es este usuario {name}" donde haya dos botones en el footer del modal que diga si y no. Si se selecciona un Si, este se dirigira a la pestana de /login y añadir AuthGuard que recupere user profile, o un HttpInterceptor que muestre errores con un componente modal. y q haya un mensaje desde el backen d o con mensaje desde el frontend Usuario registrado, por 3 segundos. Ahora en la vista de /login hacer dos campos de texto donde diga email, contrasena, donde haya dos botones. Ingresar y Registrar. Si hago click en Registrar este dirigirme a la vista /registrar, pero si se hace click en Ingresar estos datos se enviara al backend mediante el metodo POST http://localhost:3000/api/auth/login . Este enviara email, password. Este respondra con un access_token, este guardarlo en un localstorage y dirigirme a la vista de /dashboard que haya un titulo  que diga Salas Reservadas y haya un boton de Cerrar Sesion, donde destruya el valor de localstorage que estaba guardado y el boton Quiero Reservar, donde por el momento tenga un console.log('quiero reservar'). 
// Hacer estas vistas y que tengan una arquitectura escalable, que exista un boton y que haya dependiendo al sistema el dark mode y light mode y que se configure depende al sistema, y que sea responsive. Ademas, Implementar AuthGuard para proteger dashboard y HttpInterceptor. Manejar refresco de token (si el backend lo provee). Mejorar UX mostrando spinner durante requests. Manejar errores de red y mostrar mensajes específicos. Ademas añadir validaciones UI (mat-error) en formularios. Ajustar el flujo de refresh a la respuesta exacta de tu backend si me indicas la estructura de la respuesta POST ( http://localhost:3000/api/auth/register  y su body es { "name": "Eddie Dee", "email": "eddie@test.com", "password": "eddie123"} ) y el otro POST (http://localhost:3000/api/auth/login y su body es { "email": "eddie@test.com", "password": "eddie123"} )q es.y Añadir tests unitarios para servicios y componentes. Adicional a esto es que el boton Registrar de la vista /registrar tiene que estar deshabilitado o disabled hasta que completen el formulario y por la vista de /login el boton Ingresar tiene que estar deshabilitado hasta que completen el email y contrasena con eso se habilitara recien el boton. Usar la version actual de angular con las funcioneas actuales




// -----
// con Angular v20 y angular material hacer las vistas de /registrar donde los valores son: usuario, email, contrasena, repetir contrasena. Donde se enviara al backend mediante el metodo POST http://localhost:3000/api/auth/register y el payload {name, email, password}, al hacer click en el boton Registrar, pero al hacer click al boton Registrar este me abrira un modal de confirmacion donde diga "desea registrar es este usuario {name}" donde haya dos botones en el footer del modal que diga si y no. Si se selecciona un Si, este se dirigira a la pestana de /login y añadir AuthGuard que recupere user profile, o un HttpInterceptor que muestre errores con un componente modal. y q haya un mensaje desde el backen d o con mensaje desde el frontend Usuario registrado, por 3 segundos. Ahora en la vista de /login hacer dos campos de texto donde diga email, contrasena, donde haya dos botones. Ingresar y Registrar. Si hago click en Registrar este dirigirme a la vista /registrar, pero si se hace click en Ingresar estos datos se enviara al backend mediante el metodo POST http://localhost:3000/api/auth/login . Este enviara email, password. Este respondra con un access_token, este guardarlo en un localstorage y dirigirme a la vista de /dashboard que haya un titulo  que diga Salas Reservadas y haya un boton de Cerrar Sesion, donde destruya el valor de localstorage que estaba guardado y el boton Quiero Reservar, donde por el momento tenga un console.log('quiero reservar'). 
// Hacer estas vistas y que tengan una arquitectura escalable, que exista un boton y que haya dependiendo al sistema el dark mode y light mode y que se configure depende al sistema, y que sea responsive. Ademas, Implementar AuthGuard para proteger dashboard y HttpInterceptor. Manejar refresco de token (si el backend lo provee). Mejorar UX mostrando spinner durante requests. Manejar errores de red y mostrar mensajes específicos. Ademas añadir validaciones UI (mat-error) en formularios. Ajustar el flujo de refresh a la respuesta exacta de tu backend si me indicas la estructura de la respuesta POST ( http://localhost:3000/api/auth/register  y su body es { "name": "Eddie Dee", "email": "eddie@test.com", "password": "eddie123"} ) y el otro POST (http://localhost:3000/api/auth/login y su body es { "email": "eddie@test.com", "password": "eddie123"} )q es.y Añadir tests unitarios para servicios y componentes. Adicional a esto es que el boton Registrar de la vista /registrar tiene que estar deshabilitado o disabled hasta que completen el formulario y por la vista de /login el boton Ingresar tiene que estar deshabilitado hasta que completen el email y contrasena con eso se habilitara recien el boton. Usar la version actual de angular con las funciones actuales. Tengo instalado angular/material. y su arquitectura es .. 
// src/app/app.config.server.ts
// src/app/app.config.ts
// src/app/app.html
// src/app/app.routes.server.ts
// src/app/app.routes.ts
// src/app/app.scss
// src/app/app.spec.ts
// src/app/app.ts
// src/index.html
// src/main.server.ts
// src/main.ts
// src/server.ts
// src/styles.scss



// Este comando es para iniciar la aplicacion en produccion con pm2
// npx pm2 start ecosystem.config.js --env production
//  npx pm2 start ecosystem.config.js --env production
// Este comando es para iniciar la aplicacion en desarrollo con pm2
// npx pm2 start ecosystem.config.js --env development --watch


// Este comando es para ver los logs de la aplicacion en pm2
// npx pm2 logs
// npx pm2 logs nestjs-starter