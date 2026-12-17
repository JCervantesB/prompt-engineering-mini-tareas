# mini-tareas · Materiales de inicio

Proyecto de práctica del curso **Prompt Engineering para Desarrolladores**.

Es una **pequeña web de tareas + una CLI**, construidas sobre el mismo núcleo
(`src/tareas.js`), en Node.js puro y **sin dependencias externas**.

## Cómo correrlo

### Web

```bash
npm start
```

Abre `http://localhost:3000`. Puedes agregar tareas y completarlas desde el navegador.

### CLI

```bash
node src/index.js list              # lista pendientes y completadas
node src/index.js add "Comprar pan" # agrega una tarea
```

### Tests

```bash
npm test
```

> **Nota:** `listarPendientes` tiene un bug intencional: filtra `'completada'` en
> lugar de `'pendiente'` y ordena descendente. El test que la cubre falla a
> propósito, y corregir la función es parte del curso.

## Estructura

```
├── package.json       # scripts: start (web), cli, test
├── .gitignore
├── src/
│   ├── tareas.js      # núcleo: cargar/guardar JSON, agregar, listar, completar
│   ├── index.js       # CLI: list, add (done se implementa en el curso)
│   └── server.js      # web: node:http + API + sirve public/
├── public/
│   └── index.html     # interfaz web (sin frameworks)
└── test/
    ├── tareas.test.js # pruebas con node --test
    └── fixtures/      # archivo JSON de prueba
```

## Convenciones

- CommonJS, solo `const` y funciones nombradas.
- Sin dependencias externas.
- Datos en `mini-tareas.json` en la raíz del proyecto; la variable `MINI_TAREAS_FILE`
  permite usar otro archivo (usada por los tests).
- Errores a `stderr` y salida con código distinto de 0.

## Lo que falta crear durante el curso

- `AGENTS.md` (archivo de reglas del proyecto) — Módulo 6.
- El comando CLI `done` — Módulo 4.
- Documentación y README de la app — Módulo 3.