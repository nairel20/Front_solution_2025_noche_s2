// Datos de ejemplo de asignaturas activas
const asignaturasActivas = [
    {
        id: 1,
        nombre: "Matemáticas Avanzadas",
        docente: "Dr. Carlos Rodríguez",
        horario: "Lunes y Miércoles 8:00 - 10:00",
        estado: "Activa"
    },
    {
        id: 2,
        nombre: "Programación Web",
        docente: "Ing. María González",
        horario: "Martes y Jueves 10:00 - 12:00",
        estado: "Activa"
    },
    {
        id: 3,
        nombre: "Base de Datos",
        docente: "Mg. Luis Fernández",
        horario: "Lunes y Viernes 14:00 - 16:00",
        estado: "Activa"
    },
    {
        id: 4,
        nombre: "Inteligencia Artificial",
        docente: "Dra. Ana Martínez",
        horario: "Miércoles 16:00 - 18:00",
        estado: "Activa"
    },
    {
        id: 5,
        nombre: "Redes de Computadoras",
        docente: "Ing. Pedro Sánchez",
        horario: "Jueves 8:00 - 11:00",
        estado: "Activa"
    }
];

// Elementos del DOM
const tableView = document.getElementById('tableView');
const cardView = document.getElementById('cardView');
const subjectsTableBody = document.getElementById('subjectsTableBody');
const searchInput = document.getElementById('searchInput');
const viewToggle = document.getElementById('viewToggle');
const refreshBtn = document.getElementById('refreshBtn');
const emptyState = document.getElementById('emptyState');

// Variable para controlar la vista actual
let currentView = 'table';

// Función para cargar las asignaturas en la tabla
function cargarAsignaturasTabla(asignaturas) {
    subjectsTableBody.innerHTML = '';
    
    if (asignaturas.length === 0) {
        mostrarEstadoVacio();
        return;
    }
    
    emptyState.style.display = 'none';
    tableView.style.display = 'block';
    
    asignaturas.forEach(asignatura => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${asignatura.nombre}</td>
            <td>${asignatura.docente}</td>
            <td>${asignatura.horario}</td>
            <td><span class="badge bg-success">${asignatura.estado}</span></td>
        `;
        subjectsTableBody.appendChild(row);
    });
}

// Función para cargar las asignaturas en tarjetas
function cargarAsignaturasTarjetas(asignaturas) {
    cardView.innerHTML = '';
    
    if (asignaturas.length === 0) {
        mostrarEstadoVacio();
        return;
    }
    
    emptyState.style.display = 'none';
    cardView.style.display = 'flex';
    
    asignaturas.forEach(asignatura => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        col.innerHTML = `
            <div class="card h-100">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <span>${asignatura.nombre}</span>
                    <span class="badge bg-success">${asignatura.estado}</span>
                </div>
                <div class="card-body">
                    <p class="card-text"><strong>Docente:</strong> ${asignatura.docente}</p>
                    <p class="card-text"><strong>Horario:</strong> ${asignatura.horario}</p>
                </div>
            </div>
        `;
        cardView.appendChild(col);
    });
}

// Función para mostrar estado vacío
function mostrarEstadoVacio() {
    tableView.style.display = 'none';
    cardView.style.display = 'none';
    emptyState.style.display = 'block';
}

// Función para filtrar asignaturas
function filtrarAsignaturas(termino) {
    const asignaturasFiltradas = asignaturasActivas.filter(asignatura => 
        asignatura.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        asignatura.docente.toLowerCase().includes(termino.toLowerCase())
    );
    
    if (currentView === 'table') {
        cargarAsignaturasTabla(asignaturasFiltradas);
    } else {
        cargarAsignaturasTarjetas(asignaturasFiltradas);
    }
}

// Función para cambiar entre vistas
function cambiarVista() {
    if (currentView === 'table') {
        currentView = 'cards';
        viewToggle.innerHTML = '<i class="fas fa-table me-1"></i> Vista Tabla';
        tableView.style.display = 'none';
        cargarAsignaturasTarjetas(asignaturasActivas);
    } else {
        currentView = 'table';
        viewToggle.innerHTML = '<i class="fas fa-th-list me-1"></i> Vista Tarjetas';
        cardView.style.display = 'none';
        cargarAsignaturasTabla(asignaturasActivas);
    }
}

// Función para actualizar datos (simulación)
function actualizarDatos() {
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Actualizando...';
    refreshBtn.disabled = true;
    
    // Simular carga de datos
    setTimeout(() => {
        if (currentView === 'table') {
            cargarAsignaturasTabla(asignaturasActivas);
        } else {
            cargarAsignaturasTarjetas(asignaturasActivas);
        }
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt me-1"></i> Actualizar';
        refreshBtn.disabled = false;
        
        // Mostrar alerta de éxito
        const alerta = document.createElement('div');
        alerta.className = 'alert alert-success alert-dismissible fade show mt-3';
        alerta.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            Datos actualizados correctamente
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.querySelector('.container').appendChild(alerta);
    }, 1000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cargar vista inicial
    cargarAsignaturasTabla(asignaturasActivas);
    
    // Configurar eventos
    searchInput.addEventListener('input', function() {
        filtrarAsignaturas(this.value);
    });
    
    viewToggle.addEventListener('click', cambiarVista);
    refreshBtn.addEventListener('click', actualizarDatos);
});

// Función para agregar una nueva asignatura (para integración futura)
function agregarAsignatura(nuevaAsignatura) {
    asignaturasActivas.push(nuevaAsignatura);
    if (currentView === 'table') {
        cargarAsignaturasTabla(asignaturasActivas);
    } else {
        cargarAsignaturasTarjetas(asignaturasActivas);
    }
}