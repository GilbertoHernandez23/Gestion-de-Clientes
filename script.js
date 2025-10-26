// Base de datos simulada (arreglo de objetos)
let clients = [];

// Referencias a elementos del DOM
const clientForm = document.getElementById('clientForm');
const idInput = document.getElementById('id');
const nameInput = document.getElementById('name');
const addressInput = document.getElementById('address');
const emailInput = document.getElementById('email');
const insertBtn = document.getElementById('insertBtn');
const searchBtn = document.getElementById('searchBtn');
const updateBtn = document.getElementById('updateBtn');
const clearBtn = document.getElementById('clearBtn');
const messageDiv = document.getElementById('message');
const clientTableBody = document.getElementById('clientTableBody');

// Cargar datos del archivo al iniciar
window.addEventListener('DOMContentLoaded', () => {
    loadClientsFromFile();
    updateClientTable();
});

// Event Listeners
insertBtn.addEventListener('click', insertClient);
searchBtn.addEventListener('click', searchClient);
updateBtn.addEventListener('click', updateClient);
clearBtn.addEventListener('click', clearForm);

// Función para mostrar mensajes
function showMessage(text, type = 'success') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    // Ocultar mensaje después de 5 segundos
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Función para validar campos
function validateFields() {
    try {
        const id = idInput.value.trim();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        
        if (!id || !name || !email) {
            throw new Error('Todos los campos marcados con * son obligatorios');
        }
        
        if (!isValidEmail(email)) {
            throw new Error('El formato del correo electrónico no es válido');
        }
        
        return { id, name, address: addressInput.value.trim(), email };
    } catch (error) {
        showMessage(error.message, 'error');
        throw error;
    }
}

// Función para validar formato de email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para insertar cliente
function insertClient() {
    try {
        const clientData = validateFields();
        
        // Verificar si el ID ya existe
        const existingClient = clients.find(client => client.id === clientData.id);
        if (existingClient) {
            throw new Error('El Identificador Único ya existe. Utilice otro ID.');
        }
        
        // Agregar cliente a la base de datos simulada
        clients.push(clientData);
        
        // Guardar en archivo
        saveClientsToFile();
        
        // Actualizar tabla
        updateClientTable();
        
        // Mostrar mensaje de éxito
        showMessage('Cliente registrado exitosamente');
        
        // Limpiar formulario
        clearForm();
        
    } catch (error) {
        // El error ya fue manejado en validateFields o aquí
        console.error('Error al insertar cliente:', error);
    }
}

// Función para buscar cliente
function searchClient() {
    try {
        const id = idInput.value.trim();
        
        if (!id) {
            throw new Error('Ingrese un Identificador Único para buscar');
        }
        
        const client = clients.find(client => client.id === id);
        
        if (!client) {
            throw new Error('No se encontró ningún cliente con ese Identificador Único');
        }
        
        // Llenar formulario con los datos del cliente
        nameInput.value = client.name;
        addressInput.value = client.address || '';
        emailInput.value = client.email;
        
        showMessage('Cliente encontrado');
        
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

// Función para actualizar cliente
function updateClient() {
    try {
        const clientData = validateFields();
        
        // Buscar índice del cliente
        const clientIndex = clients.findIndex(client => client.id === clientData.id);
        
        if (clientIndex === -1) {
            throw new Error('No se encontró ningún cliente con ese Identificador Único. Use la función Buscar primero.');
        }
        
        // Actualizar cliente en la base de datos simulada
        clients[clientIndex] = clientData;
        
        // Guardar en archivo
        saveClientsToFile();
        
        // Actualizar tabla
        updateClientTable();
        
        // Mostrar mensaje de éxito
        showMessage('Cliente actualizado exitosamente');
        
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

// Función para limpiar formulario
function clearForm() {
    clientForm.reset();
    messageDiv.style.display = 'none';
}

// Función para actualizar la tabla de clientes
function updateClientTable() {
    clientTableBody.innerHTML = '';
    
    if (clients.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 4;
        cell.textContent = 'No hay clientes registrados';
        cell.style.textAlign = 'center';
        cell.style.color = '#888';
        row.appendChild(cell);
        clientTableBody.appendChild(row);
        return;
    }
    
    clients.forEach(client => {
        const row = document.createElement('tr');
        
        const idCell = document.createElement('td');
        idCell.textContent = client.id;
        
        const nameCell = document.createElement('td');
        nameCell.textContent = client.name;
        
        const addressCell = document.createElement('td');
        addressCell.textContent = client.address || '-';
        
        const emailCell = document.createElement('td');
        emailCell.textContent = client.email;
        
        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(addressCell);
        row.appendChild(emailCell);
        
        clientTableBody.appendChild(row);
    });
}

// Función para guardar clientes en archivo
function saveClientsToFile() {
    try {
        const data = JSON.stringify(clients);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        // Crear enlace de descarga (simulación de guardado)
        const a = document.createElement('a');
        a.href = url;
        a.download = 'clientes.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
    } catch (error) {
        console.error('Error al guardar archivo:', error);
        showMessage('Error al guardar en archivo', 'error');
    }
}

// Función para cargar clientes desde archivo
function loadClientsFromFile() {
    try {
        // En un entorno real, aquí se cargaría desde un servidor
        // Para esta simulación, cargamos datos de ejemplo si no hay nada
        if (clients.length === 0) {
            // Datos de ejemplo
            clients = [
                { id: 'CLI001', name: 'Juan Pérez', address: '123 Kingston St ', email: 'juan@example.com' },
                { id: 'CLI002', name: 'María García', address: 'Avenida Siempre Viva 456', email: 'maria@example.com' },
                { id: 'CLI003', name: 'Carlos López', address: '', email: 'carlos@example.com' }
            ];
        }
    } catch (error) {
        console.error('Error al cargar archivo:', error);
        showMessage('Error al cargar datos desde archivo', 'error');
    }
}