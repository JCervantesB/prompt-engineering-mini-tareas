## Objetivo
Que la función devuelva la lista de tareas PENDIENTES ordenadas por fecha ascendente.

## Contexto
Parte de mini-tareas, una CLI de Node sin dependencias. Las tareas son objetos
{ id, texto, estado: 'pendiente'|'completada', fecha } guardados en un JSON.

## Restricciones
- No cambies la firma de la función.
- No toques otros archivos ni los tests.

## Criterios de aceptación
- Devuelve solo tareas con estado 'pendiente'.
- Orden ascendente por fecha (la más antigua primero).

## Casos límite
- Lista vacía → array vacío.

## Formato esperado
- Solo el fragmento de la función corregido.