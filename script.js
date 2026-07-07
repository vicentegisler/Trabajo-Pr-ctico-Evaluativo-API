const API_KEY = "DEMO_KEY";
const resultado = document.getElementById("resultado");

document.getElementById("btnHoy").addEventListener("click", fotoDelDia);

document.getElementById("btnFecha").addEventListener("click", fotoPorFecha);

document.getElementById("btnRandom").addEventListener("click", fotosRandom);


// FUNCIÓN PARA CREAR TARJETAS
function mostrarDatos(datos) {

    resultado.innerHTML = "";

    // Si es un solo objeto lo convertimos en array
    if (!Array.isArray(datos)) {
        datos = [datos];
    }

    datos.forEach(foto => {

        resultado.innerHTML += `
            <div class="tarjeta">
                <img src="${foto.url}" alt="${foto.title}">
                <h3>${foto.title}</h3>
                <p><strong>Fecha:</strong> ${foto.date}</p>
                <p>${foto.explanation}</p>
            </div>
        `;
    });
}


// FOTO DEL DÍA
async function fotoDelDia() {

    const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    mostrarDatos(datos);
}


// FOTO POR FECHA
async function fotoPorFecha() {

    const fecha = document.getElementById("fecha").value;

    if (fecha === "") {
        alert("Seleccione una fecha");
        return;
    }

    const hoy = new Date().toISOString().split("T")[0];

    if (fecha > hoy) {
        alert("No puede elegir una fecha futura");
        return;
    }

    const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${fecha}`;

    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    mostrarDatos(datos);
}


// FOTOS ALEATORIAS
async function fotosRandom() {

    const cantidad = document.getElementById("cantidad").value;

    if (cantidad < 1 || cantidad > 10) {
        alert("Ingrese un número entre 1 y 10");
        return;
    }

    const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=${cantidad}`;

    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    mostrarDatos(datos);
}