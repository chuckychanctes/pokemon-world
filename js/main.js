
// Elementos del HTML

const listaPokemon = document.getElementById("lista-pokemon");
const mensajeApi = document.getElementById("mensaje-api");

const buscador = document.getElementById("buscar-pokemon");
const botonBuscar = document.getElementById("boton-buscar");
const botonLimpiar = document.getElementById("boton-limpiar");
const botonCargar = document.getElementById("cargar-mas");
const filtroTipo = document.getElementById("filtro-tipo");


// Variables

let inicio = 1;
let cantidad = 12;


// Traduccion de los tipos

const tipos = {
    normal: "Normal",
    fire: "Fuego",
    water: "Agua",
    grass: "Planta",
    electric: "Eléctrico",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psíquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragón",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada"
};


// Obtener un Pokemon de la API

async function obtenerPokemon(nombre) {

    const respuesta = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + nombre
    );

    if (!respuesta.ok) {
        throw new Error("Pokemon no encontrado");
    }

    const pokemon = await respuesta.json();

    return pokemon;
}


// Crear una tarjeta Pokemon

function crearTarjeta(pokemon) {

    const tarjeta = document.createElement("div");

    const tipoPrincipal = pokemon.types[0].type.name;

    tarjeta.classList.add("tarjeta", tipoPrincipal);

    let nombreTipos = "";

    for (let i = 0; i < pokemon.types.length; i++) {

        let tipo = pokemon.types[i].type.name;

        nombreTipos += tipos[tipo] || tipo;

        if (i < pokemon.types.length - 1) {
            nombreTipos += " / ";
        }
    }

    const imagen =
        pokemon.sprites.other["official-artwork"].front_default
        || pokemon.sprites.front_default;

    const altura = pokemon.height / 10;
    const peso = pokemon.weight / 10;

    tarjeta.innerHTML = `
        <p class="numero-pokemon">#${pokemon.id}</p>

        <img src="${imagen}" alt="${pokemon.name}">

        <h3>${pokemon.name}</h3>

        <p><strong>Tipo:</strong> ${nombreTipos}</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>Peso:</strong> ${peso} kg</p>
    `;

    listaPokemon.appendChild(tarjeta);
}


// Desactivar controles durante la carga

function bloquearControles(bloquear) {

    botonBuscar.disabled = bloquear;
    botonLimpiar.disabled = bloquear;
    botonCargar.disabled = bloquear;
    filtroTipo.disabled = bloquear;
    buscador.disabled = bloquear;
}


// Cargar Pokemon

async function cargarPokemon() {

    mensajeApi.textContent = "Cargando Pokemon...";

    bloquearControles(true);

    try {

        let fin = inicio + cantidad;

        for (let i = inicio; i < fin; i++) {

            const pokemon = await obtenerPokemon(i);

            crearTarjeta(pokemon);

            inicio = i + 1;
        }

        mensajeApi.textContent = "";

    } catch (error) {

        mensajeApi.textContent =
            "Error al cargar los Pokemon.";
    }

    bloquearControles(false);
}


// Buscar un Pokemon

async function buscarPokemon() {

    if (botonBuscar.disabled) {
        return;
    }

    let nombre = buscador.value.trim().toLowerCase();

    if (nombre == "") {

        mensajeApi.textContent =
            "Ingrese un nombre o numero.";

        return;
    }

    listaPokemon.innerHTML = "";

    filtroTipo.value = "todos";

    botonCargar.style.display = "none";

    mensajeApi.textContent = "Buscando Pokemon...";

    bloquearControles(true);

    try {

        const pokemon = await obtenerPokemon(nombre);

        crearTarjeta(pokemon);

        mensajeApi.textContent = "";

    } catch (error) {

        mensajeApi.textContent =
            "No se pudo encontrar el Pokemon.";
    }

    bloquearControles(false);
}


// Limpiar la busqueda

function limpiarBusqueda() {

    buscador.value = "";

    filtroTipo.value = "todos";

    listaPokemon.innerHTML = "";

    mensajeApi.textContent = "";

    inicio = 1;

    botonCargar.style.display = "inline-block";

    cargarPokemon();
}


// Filtrar Pokemon por tipo

async function filtrarPokemon() {

    const tipo = filtroTipo.value;

    if (tipo == "todos") {

        limpiarBusqueda();

        return;
    }

    buscador.value = "";

    listaPokemon.innerHTML = "";

    botonCargar.style.display = "none";

    mensajeApi.textContent = "Cargando Pokemon...";

    bloquearControles(true);

    try {

        const respuesta = await fetch(
            "https://pokeapi.co/api/v2/type/" + tipo
        );

        if (!respuesta.ok) {
            throw new Error("Error en la consulta");
        }

        const datos = await respuesta.json();

        let limite = 12;

        if (datos.pokemon.length < limite) {
            limite = datos.pokemon.length;
        }

        for (let i = 0; i < limite; i++) {

            const nombre = datos.pokemon[i].pokemon.name;

            const pokemon = await obtenerPokemon(nombre);

            crearTarjeta(pokemon);
        }

        mensajeApi.textContent =
            "Mostrando " + limite + " Pokemon de tipo " + tipos[tipo];

    } catch (error) {

        mensajeApi.textContent =
            "Error al cargar los Pokemon de este tipo.";
    }

    bloquearControles(false);
}


// Eventos de los botones

botonBuscar.addEventListener("click", buscarPokemon);

botonLimpiar.addEventListener("click", limpiarBusqueda);

botonCargar.addEventListener("click", cargarPokemon);

filtroTipo.addEventListener("change", filtrarPokemon);


// Buscar presionando Enter

buscador.addEventListener("keydown", function(evento) {

    if (evento.key == "Enter") {

        buscarPokemon();
    }
});


// Cargar los primeros Pokemon al iniciar

cargarPokemon();



// Formulario de contacto

const formulario = document.getElementById("formulario");

const mensajeFormulario = document.getElementById("mensaje-formulario");


// Funcion para validar el formulario

function validarFormulario(evento) {

    // Evitamos que se recargue la pagina

    evento.preventDefault();

    // Obtenemos los datos ingresados

    let nombre = document.getElementById("nombre").value.trim();

    let correo = document.getElementById("correo").value.trim();

    let favorito = document.getElementById("favorito").value.trim();

    let mensaje = document.getElementById("mensaje").value.trim();


    // Validamos el nombre

    if (nombre == "") {

        mensajeFormulario.textContent = "Ingrese su nombre.";

        mensajeFormulario.className = "error";

        return;
    }


    // Validamos el correo

    if (correo == "") {

        mensajeFormulario.textContent = "Ingrese su correo electrónico.";

        mensajeFormulario.className = "error";

        return;
    }


    // Comprobamos el formato del correo

    if (!document.getElementById("correo").validity.valid) {

        mensajeFormulario.textContent = "Ingrese un correo válido.";

        mensajeFormulario.className = "error";

        return;
    }


    // Validamos el Pokemon favorito

    if (favorito == "") {

        mensajeFormulario.textContent = "Ingrese su Pokémon favorito.";

        mensajeFormulario.className = "error";

        return;
    }


    // Validamos el mensaje

    if (mensaje == "") {

        mensajeFormulario.textContent = "Ingrese un mensaje.";

        mensajeFormulario.className = "error";

        return;
    }


    // Si todos los datos son correctos

    mensajeFormulario.textContent =
        "¡Gracias " + nombre + "! Tus datos son correctos.";

    mensajeFormulario.className = "correcto";


    // Mostramos los datos en la consola

    console.log("Datos del formulario:");
    console.log("Nombre: " + nombre);
    console.log("Correo: " + correo);
    console.log("Pokemon favorito: " + favorito);
    console.log("Mensaje: " + mensaje);


    // Limpiamos el formulario

    formulario.reset();
}


// Evento del formulario

formulario.addEventListener("submit", validarFormulario);



// Menu para celulares

const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");


// Mostrar y ocultar el menu

botonMenu.addEventListener("click", function() {

    menu.classList.toggle("activo");

    if (menu.classList.contains("activo")) {

        botonMenu.textContent = "✕";

        botonMenu.setAttribute("aria-expanded", "true");

    } else {

        botonMenu.textContent = "☰";

        botonMenu.setAttribute("aria-expanded", "false");
    }

});


// Cerrar el menu al seleccionar una seccion

const enlacesMenu = document.querySelectorAll("#menu a");

for (let i = 0; i < enlacesMenu.length; i++) {

    enlacesMenu[i].addEventListener("click", function() {

        menu.classList.remove("activo");

        botonMenu.textContent = "☰";

    });
}


// Boton volver arriba

const botonVolver = document.getElementById("volver-arriba");

botonVolver.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Mostrar el año actual

const anio = document.getElementById("anio");

const fechaActual = new Date();

anio.textContent = fechaActual.getFullYear();



// Tarjetas de tipos Pokemon

const tarjetasTipos = document.querySelectorAll(".tipo");


// Evento para cada tarjeta

for (let i = 0; i < tarjetasTipos.length; i++) {

    tarjetasTipos[i].addEventListener("click", function() {

        // Evitamos consultas simultaneas

        if (filtroTipo.disabled) {
            return;
        }

        // Obtenemos el tipo seleccionado

        let tipoSeleccionado =
            tarjetasTipos[i].getAttribute("data-tipo");

        // Cambiamos el filtro de la Pokedex

        filtroTipo.value = tipoSeleccionado;

        // Utilizamos la funcion de filtrado

        filtrarPokemon();

        // Vamos a la seccion Pokedex

        document.getElementById("pokedex").scrollIntoView({
            behavior: "smooth"
        });

    });

}
