const API_URL = "http://localhost:3000/api/alumnos";
const tabla = document.querySelector("#tablaAlumnos tbody");
const form = document.getElementById("alumnoForm");

document.addEventListener("DOMContentLoaded", obtenerAlumnos);

// AGREGAR
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const curso = document.getElementById("curso").value.trim();

    if (!nombre || !edad) {
        alert("Nombre y edad son obligatorios para agregar.");
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, edad, curso })
        });

        const data = await res.json();
        alert(data.mensaje);
        form.reset();
        obtenerAlumnos();

    } catch (err) {
        alert("Error al conectar con el servidor");
    }
});

// ACTUALIZAR
document.getElementById("btnActualizar").addEventListener("click", async () => {
    const id = document.getElementById("id").value.trim();
    if (!id) return alert("Ingresa un ID para actualizar");

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const curso = document.getElementById("curso").value.trim();

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, edad, curso })
        });

        const data = await res.json();
        alert(data.mensaje);
        obtenerAlumnos();

    } catch (err) {
        alert("Error al actualizar alumno");
    }
});

// ELIMINAR
document.getElementById("btnEliminar").addEventListener("click", async () => {
    const id = document.getElementById("id").value.trim();
    if (!id) return alert("Ingresa un ID para eliminar");

    if (!confirm("¿Seguro que deseas eliminar este alumno?")) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        const data = await res.json();

        alert(data.mensaje);
        obtenerAlumnos();

    } catch (err) {
        alert("Error al eliminar alumno");
    }
});

// LISTAR
async function obtenerAlumnos() {
    try {
        const res = await fetch(API_URL);
        const alumnos = await res.json();
        tabla.innerHTML = "";

        alumnos.forEach(a => {
            tabla.insertAdjacentHTML("beforeend", `
                <tr onclick="cargar(${a.id}, '${a.nombre}', '${a.edad}', '${a.curso ?? ""}')">
                    <td>${a.id}</td>
                    <td>${a.nombre}</td>
                    <td>${a.edad}</td>
                    <td>${a.curso ?? ""}</td>
                </tr>
            `);
        });

    } catch (err) {
        tabla.innerHTML = "<tr><td colspan='4'>Error cargando alumnos.</td></tr>";
    }
}

// FUNCIÓN
function cargar(id, nombre, edad, curso) {
    document.getElementById("id").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("edad").value = edad;
    document.getElementById("curso").value = curso;
}
