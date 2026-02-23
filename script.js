let tareas = [];

function agregarTarea(){

    let nuevaTarea = document.getElementById("tarea").value;

    if(nuevaTarea !== ""){

        tareas.push(nuevaTarea);

        document.getElementById("tarea").value = "";

        mostrarTareas();
    }
}

function eliminarTarea(index){
    tareas.splice(index, 1);
    mostrarTareas();
}

function mostrarTareas(){

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for(let i = 0; i < tareas.length; i++){

        let li = document.createElement("li");

        li.textContent = tareas[i];

        let botonEliminar = document.createElement("button");
        botonEliminar.textContent = "X";
        botonEliminar.onclick = function(){
            eliminarTarea(i);
        };

        li.appendChild(botonEliminar);

        lista.appendChild(li);
    }
}