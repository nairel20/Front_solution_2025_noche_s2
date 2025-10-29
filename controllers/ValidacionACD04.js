// Sistema de Validación para Notas de Estudiantes
class ValidadorNotas {
    constructor() {
        this.notas = document.querySelectorAll('.nota');
        this.estadoValidacion = document.getElementById('estadoValidacion');
        this.resumenValidacion = document.getElementById('contenidoResumen');
        this.inicializarEventos();
    }

    inicializarEventos() {
        // Validación en tiempo real al cambiar una nota
        this.notas.forEach(nota => {
            nota.addEventListener('input', () => this.validarNotaIndividual(nota));
            nota.addEventListener('blur', () => this.validarNotaIndividual(nota));
        });

        // Botón de validación completa
        document.getElementById('btnValidar').addEventListener('click', () => this.validarTodasLasNotas());

        // Botón de generar reporte
        document.getElementById('btnGenerarReporte').addEventListener('click', () => this.generarReporte());

        // Botón de limpiar (modificado para incluir validación)
        document.getElementById('btnLimpiar').addEventListener('click', () => this.limpiarTodo());
    }

    // Validar una nota individual
    validarNotaIndividual(inputNota) {
        const valor = inputNota.value.trim();
        const mensajeError = inputNota.nextElementSibling;
        let esValida = true;
        let mensaje = '';

        if (valor === '') {
            // Campo vacío - resetear estilos
            inputNota.classList.remove('invalida', 'valida');
            mensajeError.style.display = 'none';
            return true;
        }

        const nota = parseFloat(valor);

        // Validar rango (0-5)
        if (isNaN(nota) || nota < 0 || nota > 5) {
            esValida = false;
            mensaje = 'La nota debe ser un número entre 0 y 5';
        } 
        // Validar formato (máximo 1 decimal)
        else if (!/^\d+(\.\d)?$/.test(valor)) {
            esValida = false;
            mensaje = 'Máximo 1 decimal permitido (ej: 4.5)';
        }
        // Validar valores comunes
        else if (nota > 5) {
            esValida = false;
            mensaje = 'La nota máxima es 5.0';
        }

        // Aplicar estilos y mensajes
        if (!esValida) {
            inputNota.classList.add('invalida');
            inputNota.classList.remove('valida');
            mensajeError.textContent = mensaje;
            mensajeError.style.display = 'block';
        } else {
            inputNota.classList.add('valida');
            inputNota.classList.remove('invalida');
            mensajeError.style.display = 'none';
        }

        this.actualizarEstadoGeneral();
        return esValida;
    }

    // Validar todas las notas
    validarTodasLasNotas() {
        let todasValidas = true;
        let notasInvalidas = [];

        this.notas.forEach((nota, index) => {
            if (nota.value.trim() !== '' && !this.validarNotaIndividual(nota)) {
                todasValidas = false;
                notasInvalidas.push(index);
            }
        });

        if (todasValidas) {
            this.mostrarMensajeExito('¡Todas las notas son válidas!');
        } else {
            this.mostrarMensajeError('Algunas notas necesitan corrección');
            
            // Enfocar la primera nota inválida
            if (notasInvalidas.length > 0) {
                this.notas[notasInvalidas[0]].focus();
            }
        }

        this.generarResumenValidacion();
        return todasValidas;
    }

    // Actualizar estado general
    actualizarEstadoGeneral() {
        const notasConValor = Array.from(this.notas).filter(nota => nota.value.trim() !== '').length;
        const notasValidas = Array.from(this.notas).filter(nota => nota.classList.contains('valida')).length;
        
        if (notasConValor === 0) {
            this.estadoValidacion.className = 'estado-validacion alert alert-info';
            this.estadoValidacion.innerHTML = '<i class="fas fa-info-circle"></i> <strong>Estado:</strong> Ingresa las calificaciones de los estudiantes (0-5)';
        } else if (notasValidas === notasConValor) {
            this.estadoValidacion.className = 'estado-validacion alert alert-success';
            this.estadoValidacion.innerHTML = `<i class="fas fa-check-circle"></i> <strong>Estado:</strong> ${notasValidas} notas válidas ingresadas`;
        } else {
            const invalidas = notasConValor - notasValidas;
            this.estadoValidacion.className = 'estado-validacion alert alert-warning';
            this.estadoValidacion.innerHTML = `<i class="fas fa-exclamation-triangle"></i> <strong>Estado:</strong> ${invalidas} nota(s) necesitan corrección`;
        }
    }

    // Generar resumen de validación
    generarResumenValidacion() {
        const notasConValor = Array.from(this.notas).filter(nota => nota.value.trim() !== '');
        const notasValidas = Array.from(this.notas).filter(nota => nota.classList.contains('valida'));
        
        if (notasConValor.length === 0) {
            this.resumenValidacion.innerHTML = '<p class="text-muted mb-0">No se han ingresado calificaciones aún.</p>';
            return;
        }

        const estudiantes = ['Juan Pérez', 'María Gómez', 'Carlos López'];
        const materias = ['Matemáticas', 'Ciencias', 'Historia', 'Inglés'];
        
        let html = '<div class="row">';
        
        estudiantes.forEach((estudiante, indexEst) => {
            html += `<div class="col-md-4 mb-3">
                        <div class="card">
                            <div class="card-header py-2">
                                <strong>${estudiante}</strong>
                            </div>
                            <div class="card-body p-2">`;
            
            materias.forEach((materia, indexMat) => {
                const indexNota = (indexEst * 4) + indexMat;
                const nota = this.notas[indexNota];
                const valor = nota.value.trim();
                const esValida = nota.classList.contains('valida');
                
                html += `<div class="d-flex justify-content-between align-items-center mb-1">
                            <span>${materia}:</span>
                            <span class="${esValida && valor ? 'text-success' : 'text-muted'}">
                                ${valor || 'Sin calificar'}
                                ${esValida && valor ? '<i class="fas fa-check text-success ms-1"></i>' : 
                                  valor ? '<i class="fas fa-times text-danger ms-1"></i>' : ''}
                            </span>
                         </div>`;
            });
            
            html += `</div></div></div>`;
        });
        
        html += `</div>
                <div class="mt-3 p-3 bg-light rounded">
                    <strong>Resumen General:</strong>
                    <div class="mt-2">
                        <span class="badge bg-success me-2">${notasValidas.length} Válidas</span>
                        <span class="badge bg-danger me-2">${notasConValor.length - notasValidas.length} Inválidas</span>
                        <span class="badge bg-secondary">${this.notas.length - notasConValor.length} Sin calificar</span>
                    </div>
                </div>`;
        
        this.resumenValidacion.innerHTML = html;
    }

    // Generar reporte
    generarReporte() {
        if (!this.validarTodasLasNotas()) {
            this.mostrarMensajeError('Corrige las notas inválidas antes de generar el reporte');
            return;
        }

        // Simular generación de reporte
        this.mostrarMensajeExito('Generando reporte PDF...');
        
        setTimeout(() => {
            this.mostrarMensajeExito('¡Reporte generado exitosamente!');
            
            // Aquí iría la lógica real para generar el PDF
            console.log('Reporte generado con las notas válidas');
        }, 2000);
    }

    // Limpiar todo
    limpiarTodo() {
        const confirmar = confirm('¿Estás seguro de que quieres limpiar todas las calificaciones? Se perderán todos los datos.');
        
        if (confirmar) {
            this.notas.forEach(nota => {
                nota.value = '';
                nota.classList.remove('invalida', 'valida');
                nota.nextElementSibling.style.display = 'none';
            });
            
            this.actualizarEstadoGeneral();
            this.generarResumenValidacion();
            this.mostrarMensajeExito('Todas las notas han sido limpiadas');
        }
    }

    // Mostrar mensajes
    mostrarMensajeExito(mensaje) {
        this.estadoValidacion.className = 'estado-validacion alert alert-success';
        this.estadoValidacion.innerHTML = `<i class="fas fa-check-circle"></i> <strong>Éxito:</strong> ${mensaje}`;
    }

    mostrarMensajeError(mensaje) {
        this.estadoValidacion.className = 'estado-validacion alert alert-danger';
        this.estadoValidacion.innerHTML = `<i class="fas fa-exclamation-triangle"></i> <strong>Error:</strong> ${mensaje}`;
    }
}

// Inicializar el validador cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
    new ValidadorNotas();
});