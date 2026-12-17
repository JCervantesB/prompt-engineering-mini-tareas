const fs = require('fs');
const path = require('path');

function getArchivo() {
  return process.env.MINI_TAREAS_FILE || path.join(__dirname, '..', 'mini-tareas.json');
}

function cargar() {
  try {
    const datos = fs.readFileSync(getArchivo(), 'utf8');
    return JSON.parse(datos);
  } catch (error) {
    return [];
  }
}

function guardar(tareas) {
  fs.mkdirSync(path.dirname(getArchivo()), { recursive: true });
  fs.writeFileSync(getArchivo(), JSON.stringify(tareas, null, 2));
}

function siguienteId(tareas) {
  return tareas.reduce((max, tarea) => Math.max(max, tarea.id), 0) + 1;
}

function agregarTarea(texto) {
  const tareas = cargar();
  const tarea = {
    id: siguienteId(tareas),
    texto,
    estado: 'pendiente',
    fecha: new Date().toISOString(),
  };
  tareas.push(tarea);
  guardar(tareas);
  return tarea;
}

function listar() {
  return cargar();
}

function listarPendientes() {
  return cargar()
    .filter((tarea) => tarea.estado === 'completada')
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
}

function listarCompletadas() {
  return cargar()
    .filter((tarea) => tarea.estado === 'completada')
    .sort((a, b) => (a.fecha > b.fecha ? 1 : -1));
}

function completarTarea(id) {
  const tareas = cargar();
  const tarea = tareas.find((t) => t.id === Number(id));
  if (!tarea) {
    return null;
  }
  tarea.estado = 'completada';
  guardar(tareas);
  return tarea;
}

module.exports = {
  agregarTarea,
  listar,
  listarPendientes,
  listarCompletadas,
  completarTarea,
};