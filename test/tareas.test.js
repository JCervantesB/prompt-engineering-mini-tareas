const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const {
  agregarTarea,
  listar,
  listarPendientes,
  listarCompletadas,
  completarTarea,
} = require('../src/tareas');

const ARCHIVO_PRUEBA = path.join(__dirname, 'fixtures', 'mini-tareas.json');
process.env.MINI_TAREAS_FILE = ARCHIVO_PRUEBA;

beforeEach(() => {
  fs.writeFileSync(ARCHIVO_PRUEBA, '[]');
});

test('agregarTarea agrega y persiste una tarea pendiente', () => {
  const tarea = agregarTarea('Comprar pan');
  assert.equal(tarea.texto, 'Comprar pan');
  assert.equal(tarea.estado, 'pendiente');
  assert.equal(listar().length, 1);
});

test('agregarTarea asigna ids incrementales', () => {
  const a = agregarTarea('Primera');
  const b = agregarTarea('Segunda');
  assert.ok(b.id > a.id);
});

// Este test falla a propósito: el bug intencional de listarPendientes está
// aquí para que lo diagnostiques y lo corrijas durante el curso.
test('listarPendientes devuelve solo tareas pendientes ordenadas por fecha', () => {
  agregarTarea('Tarea pendiente 1');
  const tarea2 = agregarTarea('Tarea pendiente 2');
  completarTarea(tarea2.id);

  const pendientes = listarPendientes();
  assert.ok(
    pendientes.every((t) => t.estado === 'pendiente'),
    'todas las tareas deben estar pendientes'
  );
  assert.equal(pendientes.length, 1);
});

test('listarCompletadas devuelve solo tareas completadas', () => {
  const tarea = agregarTarea('Tarea a completar');
  completarTarea(tarea.id);

  const completadas = listarCompletadas();
  assert.equal(completadas.length, 1);
  assert.equal(completadas[0].estado, 'completada');
});

test('completarTarea marca la tarea como completada', () => {
  const tarea = agregarTarea('Terminar el curso');
  const completada = completarTarea(tarea.id);
  assert.equal(completada.estado, 'completada');
});

test('completarTarea devuelve null si el id no existe', () => {
  const resultado = completarTarea(999);
  assert.equal(resultado, null);
});