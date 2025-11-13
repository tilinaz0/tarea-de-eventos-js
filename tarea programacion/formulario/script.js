// Variables globales
let formularioValido = false;

// Inicialización cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    inicializarFormulario();
});

function inicializarFormulario() {
    const formulario = document.getElementById('formularioRegistro');
    const campos = [
        'nombreCompleto',
        'correo',
        'password',
        'confirmPassword',
        'fechaNacimiento'
    ];
    
    // Configurar eventos para cada campo
    campos.forEach(function(nombreCampo) {
        const campo = document.getElementById(nombreCampo);
        
        // Evento focus - cambiar borde a azul
        campo.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
        });
        
        // Evento blur - validar campo cuando pierda el foco
        campo.addEventListener('blur', function() {
            validarCampo(this);
        });
        
        // Eventos específicos para ciertos campos
        if (nombreCampo === 'password') {
            campo.addEventListener('input', function() {
                mostrarFuerzaPassword(this.value);
            });
        }
        
        if (nombreCampo === 'fechaNacimiento') {
            campo.addEventListener('change', function() {
                calcularEdad(this.value);
            });
        }
    });
    
    // Evento submit para validar todo el formulario
    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault();
        validarFormularioCompleto();
    });
}

// Función para validar un campo individual
function validarCampo(campo) {
    const valor = campo.value.trim();
    let esValido = false;
    
    switch(campo.id) {
        case 'nombreCompleto':
            esValido = validarNombre(valor);
            mostrarEstadoCampo(campo, esValido, 'errorNombre');
            break;
            
        case 'correo':
            esValido = validarCorreo(valor);
            mostrarEstadoCampo(campo, esValido, 'errorCorreo');
            break;
            
        case 'password':
            esValido = validarPassword(valor);
            mostrarEstadoCampo(campo, esValido, 'errorPassword');
            break;
            
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            esValido = validarConfirmacionPassword(valor, password);
            mostrarEstadoCampo(campo, esValido, 'errorConfirm');
            break;
            
        case 'fechaNacimiento':
            esValido = validarFechaNacimiento(valor);
            mostrarEstadoCampo(campo, esValido, 'errorFecha');
            break;
    }
    
    return esValido;
}

// Función para mostrar el estado del campo (válido/inválido)
function mostrarEstadoCampo(campo, esValido, idError) {
    const elementoError = document.getElementById(idError);
    
    if (esValido) {
        campo.classList.remove('campo-error');
        campo.classList.add('campo-exito');
        elementoError.style.display = 'none';
    } else {
        campo.classList.remove('campo-exito');
        campo.classList.add('campo-error');
        elementoError.style.display = 'block';
    }
}

// Función para validar el nombre
function validarNombre(nombre) {
    return nombre.length >= 3;
}

// Función para validar el correo
function validarCorreo(correo) {
    const expresionRegular = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresionRegular.test(correo);
}

// Función para validar la contraseña
function validarPassword(password) {
    // Mínimo 8 caracteres, al menos una mayúscula, una minúscula y un número
    const expresionRegular = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return expresionRegular.test(password);
}

// Función para validar la confirmación de contraseña
function validarConfirmacionPassword(confirmacion, password) {
    return confirmacion === password && password.length > 0;
}

// Función para validar la fecha de nacimiento
function validarFechaNacimiento(fecha) {
    if (!fecha) return false;
    
    const fechaNacimiento = new Date(fecha);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    
    return edad >= 18;
}

// Función para mostrar la fortaleza de la contraseña
function mostrarFuerzaPassword(password) {
    const indicadorFuerza = document.getElementById('indicadorFuerza');
    const textoFuerza = document.getElementById('textoFuerza');
    
    let fuerza = 0;
    let color = '';
    let texto = '';
    
    if (password.length >= 8) fuerza++;
    if (/[a-z]/.test(password)) fuerza++;
    if (/[A-Z]/.test(password)) fuerza++;
    if (/\d/.test(password)) fuerza++;
    if (/[^a-zA-Z\d]/.test(password)) fuerza++;
    
    switch(fuerza) {
        case 0:
        case 1:
            color = '#e74c3c';
            texto = 'Débil';
            break;
        case 2:
        case 3:
            color = '#f39c12';
            texto = 'Media';
            break;
        case 4:
        case 5:
            color = '#2ecc71';
            texto = 'Fuerte';
            break;
    }
    
    indicadorFuerza.style.width = `${(fuerza / 5) * 100}%`;
    indicadorFuerza.style.backgroundColor = color;
    textoFuerza.textContent = texto;
    textoFuerza.style.color = color;
}

// Función para calcular y mostrar la edad
function calcularEdad(fecha) {
    const elementoEdad = document.getElementById('edadUsuario');
    
    if (!fecha) {
        elementoEdad.textContent = '';
        return;
    }
    
    const fechaNacimiento = new Date(fecha);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    
    elementoEdad.textContent = `Edad: ${edad} años`;
    
    // Validar si es mayor de edad
    const esMayor = edad >= 18;
    const campoFecha = document.getElementById('fechaNacimiento');
    const errorFecha = document.getElementById('errorFecha');
    
    if (esMayor) {
        campoFecha.classList.remove('campo-error');
        campoFecha.classList.add('campo-exito');
        errorFecha.style.display = 'none';
    } else {
        campoFecha.classList.remove('campo-exito');
        campoFecha.classList.add('campo-error');
        errorFecha.style.display = 'block';
    }
}

// Función para validar todo el formulario
function validarFormularioCompleto() {
    const campos = [
        'nombreCompleto',
        'correo',
        'password',
        'confirmPassword',
        'fechaNacimiento'
    ];
    
    let todosValidos = true;
    const errores = [];
    
    campos.forEach(function(nombreCampo) {
        const campo = document.getElementById(nombreCampo);
        const esValido = validarCampo(campo);
        
        if (!esValido) {
            todosValidos = false;
            
            // Agregar mensaje de error según el campo
            switch(nombreCampo) {
                case 'nombreCompleto':
                    errores.push('El nombre debe tener al menos 3 caracteres');
                    break;
                case 'correo':
                    errores.push('El correo electrónico no es válido');
                    break;
                case 'password':
                    errores.push('La contraseña no cumple con los requisitos');
                    break;
                case 'confirmPassword':
                    errores.push('Las contraseñas no coinciden');
                    break;
                case 'fechaNacimiento':
                    errores.push('Debes ser mayor de 18 años para registrarte');
                    break;
            }
        }
    });
    
    // Mostrar resumen de errores si los hay
    const resumenValidacion = document.getElementById('resumenValidacion');
    const listaValidacion = document.getElementById('listaValidacion');
    
    if (!todosValidos) {
        listaValidacion.innerHTML = '';
        errores.forEach(function(error) {
            const elementoError = document.createElement('li');
            elementoError.textContent = error;
            listaValidacion.appendChild(elementoError);
        });
        
        resumenValidacion.style.display = 'block';
    } else {
        resumenValidacion.style.display = 'none';
        
        // Mostrar mensaje de éxito
        mostrarMensajeExito();
    }
    
    formularioValido = todosValidos;
}

// Función para mostrar mensaje de éxito
function mostrarMensajeExito() {
    const mensajeExito = document.getElementById('mensajeExito');
    mensajeExito.style.display = 'flex';
    
    // Reiniciar formulario después de 3 segundos
    setTimeout(function() {
        document.getElementById('formularioRegistro').reset();
        mensajeExito.style.display = 'none';
        
        // Limpiar estados de los campos
        const campos = document.querySelectorAll('input');
        campos.forEach(function(campo) {
            campo.classList.remove('campo-exito', 'campo-error');
        });
        
        // Limpiar indicadores adicionales
        document.getElementById('indicadorFuerza').style.width = '0';
        document.getElementById('textoFuerza').textContent = '';
        document.getElementById('edadUsuario').textContent = '';
    }, 3000);
}