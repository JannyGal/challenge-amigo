// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Inicia declarando una variable de tipo array, que almacenará los nombres de los amigos ingresados. Ejemplo:

let listaAmigos = []
console.log(listaAmigos);

//Capturar el valor del campo de entrada: Utilizar document.getElementById o document.querySelector para obtener el texto ingresado por el usuario.

function agregarNombreAmigo () {
    let nombreEscrito = document.getElementById("amigo");
    let nombreObtenido = nombreEscrito.value;
    //Validar la entrada: Implementar una validación para asegurarse de que el campo no esté vacío. Si está vacío, mostrar un alert con un mensaje de error: "Por favor, inserte un nombre."
    if (nombreObtenido === "") {
        alert('Por favor, inserte un nombre');
    } else {
    //Actualizar el array de amigos: Si el valor es válido, añadirlo al arreglo que almacena los nombre de amigos usando el método.push().
        nombresDeAmigos.push(nombreObtenido);
        nombreEscrito.value = "";
    //Limpiar el campo de entrada: Después de añadir el nombre, restablecer el campo de texto a una cadena vacía.
        limpiarResultado(); 
        mostrarListaAmigos();
    
    }

}

//Crea una función que recorra el array amigos y agregue cada nombre como un elemento <li> dentro de una lista HTML. Usa innerHTML para limpiar la lista antes de agregar nuevos elementos.
//Obtener el elemento de la lista: Utilizar document.getElementById() o document.querySelector() para seleccionar la lista donde se mostrarán los amigos.
function mostrarListaAmigos() {
    let lista = document.getElementById("listaAmigos"); 
    //Limpiar la lista existente: Establecer lista.innerHTML = "" para asegurarse de que no haya duplicados al actualizar.
    lista.innerHTML = ""; 
    //Iterar sobre el arreglo: Usa un bucle for para recorrer el arreglo amigos y crear elementos de lista (<li>) para cada título.
    for (let i = 0; i < nombresDeAmigos.length; i++) {
    //Agregar elementos a la lista: Para cada amigo, crear un nuevo elemento de lista.
        const cadaAmigo = document.createElement("li");
    //El bucle que itera el array y crea elementos de lista <li> para cada nombre agregado
        cadaAmigo.textContent = nombresDeAmigos[i] 
    //Agrega el <li> a la lista de <ul> en el HTML
        lista.appendChild(cadaAmigo); 
     
    }
}   

//Escribe una función que seleccione de manera aleatoria uno de los nombres almacenados en el array amigos. Usa Math.random() y Math.floor() para obtener un índice aleatorio.
//Validar que haya amigos disponibles: Antes de sortear, comprobar si el array amigos no está vacío.

function sortearAmigo() {
    if (nombresDeAmigos.length === 0) { 
        alert ("No has escrito ningún nombre para ser sorteado"); 
        resultado.textContent = "";
        return; 
    }  
    //Generar un índice aleatorio: Usar Math.random() y Math.floor() para seleccionar un índice aleatorio del arreglo.
   const indiceAleatorio = Math.floor(Math.random() * nombresDeAmigos.length); 
    //Obtener el nombre sorteado: Utilizar el índice aleatorio para acceder al nombre correspondiente en el arreglo.
   const nombreSorteado = nombresDeAmigos[indiceAleatorio];
    //Mostrar el resultado: Actualizar el contenido del elemento de resultado utilizando document.getElementById()  e innerHTML para mostrar el amigo sorteado.
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = (`El amigo sorteado es ${nombreSorteado}`);
}