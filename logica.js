const users = [
    { id: 1, name: "Miguel Ángel Armero", email: "miguelangelarmeromunoz8@gmail.com" },
    { id: 2, name: "Laura Sofía López", email: "Laurasofialopez19@gmail.com" },
    { id: 3, name: "juan esteban guarumo", email: "juanestebanguarumo17@gmail.com" }
];

// --- LÓGICA DE BÚSQUEDA (Separada del DOM) ---
function buscarUsuario(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const usuarioEncontrado = users.find(u => u.id === parseInt(id));
            
            if (usuarioEncontrado) {
                resolve(usuarioEncontrado);
            } else {
                reject(`No se encontró el usuario con ID: ${id}`);
            }
        }, 2000);
    });
}

// --- MANIPULACIÓN DEL DOM ---
const btn = document.getElementById('searchBtn');
const input = document.getElementById('userId');
const resultDiv = document.getElementById('result');

btn.addEventListener('click', () => {
    const id = input.value.trim(); // .trim() limpia espacios en blanco

    // Validación extra: Si el input está vacío
    if (!id) {
        resultDiv.innerHTML = `<p class="error-msg"> Por favor, ingrese un número de ID.</p>`;
        return; 
    }

    resultDiv.innerHTML = "<p class='loading'>Cargando datos del servidor...</p>";
    btn.disabled = true;

    buscarUsuario(id)
        .then(user => {
            resultDiv.innerHTML = `
                <div class="success-card">
                    <p><strong>Nombre:</strong> ${user.name}</p>
                    <p><strong>Email:</strong> ${user.email}</p>
                </div>
            `;
        })
        .catch(error => {
            resultDiv.innerHTML = `<p class="error-msg"> ${error}</p>`;
        })
        .finally(() => {
            btn.disabled = false;
        });
});
