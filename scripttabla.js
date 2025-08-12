const lista = document.getElementById("listaTareas");
const input = document.getElementById("nuevaTarea");
const buscar = document.getElementById("buscarTarea");
let tareas = [];

function agregarTarea() {
    if (input.value.trim() === "") return;
    tareas.push(input.value.trim());
    input.value = "";
    mostrarTareas();
}

function mostrarTareas(filtro = "") {
    lista.innerHTML = "";
    tareas
        .filter(t => t.toLowerCase().includes(filtro.toLowerCase()))
        .forEach((tarea, index) => {
            const li = document.createElement("li");
            li.textContent = tarea;

            // Editar con doble clic
            li.ondblclick = () => {
                const nueva = prompt("Editar tarea:", tarea);
                if (nueva !== null && nueva.trim() !== "") {
                    tareas[index] = nueva.trim();
                    mostrarTareas(buscar.value);
                }
            };

            lista.appendChild(li);
        });
}

function ordenarTareas() {
    tareas.sort((a, b) => a.localeCompare(b, "es"));
    mostrarTareas(buscar.value);
}

// Búsqueda en vivo
buscar.addEventListener("input", () => {
    mostrarTareas(buscar.value);
});
