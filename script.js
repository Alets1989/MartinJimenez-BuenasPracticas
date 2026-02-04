// ============================================
// SISTEMA DE REGISTRO DE USUARIOS
// No se debe mostrar información sencible en el código fuente como API keys, credenciales o cadenas de conexión.
// ============================================

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;

// No se debe exponer información sensible en el código fuente como cadenas de conexión o API keys.

// Configuración del sistema
const CONFIG = {
    maxRegistros: 1000,
    debugMode: false
};

// Se elimina el console.log que expone credenciales sensibles

// Inicializar la aplicación
function inicializar() {
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    console.log("Sistema listo. Esperando registros...");
}

// Guardar registro en la tabla
function guardarRegistro() {
    console.log("==== GUARDANDO NUEVO REGISTRO ====");
    
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    if (nombre == "") {
        alert("El nombre es obligatorio"); // No exponer información sensible en alertas (Mensajes de error)
        return;
    }

    // Validación apellido que solo sean letras y no este vacio
    var apellido1Regex = /^[a-zA-ZÀ-ÿ\s]{1,40}$/;
    if (!apellido1Regex.test(apellido1)) {
        alert("El primer apellido es obligatorio y solo debe contener letras");
        return;
    }

    // Validación apellido2 que solo sean letras y no este vacio
    var apellido2Regex = /^[a-zA-ZÀ-ÿ\s]{1,40}$/;
    if (!apellido2Regex.test(apellido2)) {
        alert("El segundo apellido solo debe contener letras");
        return;
    }

    // Validación teléfono que solo sean números y tenga 10 dígitos
    var telefonoRegex = /^\d{10}$/;
    if (!telefonoRegex.test(telefono)) {
        alert("El teléfono debe contener 10 dígitos numéricos");
        return;
    }
    
    // Validación CURP formato básico
    var curpRegex = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;
    if (!curpRegex.test(curp)) {
        alert("CURP inválida. Formato esperado: 4 letras, 6 dígitos, H/M, 5 letras, dígito verificador");
        return;
    }
    
    // Validación email formato básico
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert("Correo electrónico inválido");
        return;
    }
    
   // Evitar comentarios sobre funcionamiento interno del sistema que puedan exponer vulnerabilidades.
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString()
    };
    
    registros.push(nuevoRegistro);
    agregarFilaTabla(nuevoRegistro);
    document.getElementById('registroForm').reset();
    enviarAServidor(nuevoRegistro);
}

// Evitar comentarios sobre funcionamiento interno del sistema que puedan exponer vulnerabilidades.
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Eliminar comentarios que expongan detalles de implementación interna o vulnerabilidades.
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    // Eliminar comentarios que expongan detalles de implementación interna o vulnerabilidades.
    tabla.insertAdjacentHTML('beforeend', nuevaFila);
}

// Eliminar comentarios que expongan detalles de implementación interna o vulnerabilidades.
function enviarAServidor(datos) {
    if (CONFIG.debugMode) {
        console.log("=== SIMULANDO ENVÍO A SERVIDOR ===");
        console.log("Payload completo:", JSON.stringify(datos));
    }
   
}


// Eliminar comentarios que expongan detalles de implementación interna o vulnerabilidades.
var ultimoRegistro = null;

// Eliminar comentarios que expongan detalles de implementación interna o vulnerabilidades.
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
});

console.log("Script cargado completamente");
