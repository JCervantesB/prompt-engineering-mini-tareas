const {
  agregarTarea,
  listarPendientes,
  listarCompletadas,
} = require('./tareas');

function mostrar(tareas) {
  tareas.forEach((tarea) => {
    console.log(`[${tarea.id}] ${tarea.estado} · ${tarea.texto}`);
  });
}

function ayuda() {
  console.log('mini-tareas CLI');
  console.log('  list                      Lista las tareas pendientes y completadas');
  console.log('  add "texto de la tarea"   Agrega una nueva tarea');
  console.log('  done <id>                 Marca una tarea como completada (en el curso)');
}

const [comando, ...resto] = process.argv.slice(2);

if (comando === 'list') {
  console.log('Pendientes:');
  mostrar(listarPendientes());
  console.log('\nCompletadas:');
  mostrar(listarCompletadas());
} else if (comando === 'add') {
  const texto = resto.join(' ');
  if (!texto) {
    console.error('Uso: node src/index.js add "texto de la tarea"');
    process.exit(1);
  }
  const tarea = agregarTarea(texto);
  console.log(`Tarea agregada: [${tarea.id}] ${tarea.texto}`);
} else {
  ayuda();
}