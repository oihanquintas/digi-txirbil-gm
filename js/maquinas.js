// Este archivo lee datos/maquinas_ejemplo.csv y crea una tarjeta por máquina.

const contenedorMaquinas = document.getElementById("lista-maquinas");
const mensajeMaquinas = document.getElementById("mensaje-maquinas");

// Devuelve la clase de color según el estado de la máquina.
function obtenerClaseEstado(estado) {
  const estadoNormalizado = estado.toLowerCase();

  if (estadoNormalizado.includes("conectada") ||
      estadoNormalizado.includes("activa") ||
      estadoNormalizado.includes("disponible")) {
    return "bg-green-500";
  }

  if (estadoNormalizado.includes("mantenimiento") ||
      estadoNormalizado.includes("revisión")) {
    return "bg-amber-500";
  }

  return "bg-red-500";
}

// Crea una tarjeta con los datos que vienen del CSV.
function crearTarjetaMaquina(maquina) {
  const tarjeta = document.createElement("article");
  tarjeta.className =
    "bg-white border border-slate-300 rounded-xl shadow-md overflow-hidden";

  const imagen = document.createElement("img");
  imagen.className = "w-full h-44 object-cover bg-slate-200";
  imagen.src = maquina.Imagen;
  imagen.alt = "Imagen de " + maquina["Nombre de la máquina"];
  imagen.loading = "lazy";
  imagen.decoding = "async";

  const contenido = document.createElement("div");
  contenido.className = "p-5";

  const cabecera = document.createElement("div");
  cabecera.className = "flex items-start justify-between gap-3";

  const nombre = document.createElement("h3");
  nombre.className = "text-xl font-bold text-slate-900";
  nombre.textContent = maquina["Nombre de la máquina"];

  const estado = document.createElement("p");
  estado.className =
    "inline-flex items-center gap-2 text-sm font-bold text-slate-700";

  const puntoEstado = document.createElement("span");
  puntoEstado.className =
    "w-3 h-3 rounded-full " + obtenerClaseEstado(maquina.Estado);
  puntoEstado.setAttribute("aria-hidden", "true");

  const textoEstado = document.createElement("span");
  textoEstado.textContent = maquina.Estado;

  estado.append(puntoEstado, textoEstado);
  cabecera.append(nombre, estado);

  const tipo = document.createElement("p");
  tipo.className = "mt-4 text-sm font-bold text-amber-600";
  tipo.textContent = maquina["Tipo/Modelo"];

  const capacidad = document.createElement("p");
  capacidad.className = "mt-3 text-slate-700";
  capacidad.textContent = "Capacidad: " + maquina["Ejes/Capacidad"];

  const descripcion = document.createElement("p");
  descripcion.className = "mt-3 text-slate-600 leading-relaxed";
  descripcion.textContent = maquina.Descripción;

  const precio = document.createElement("p");
  precio.className =
    "mt-5 bg-slate-900 text-amber-400 text-2xl font-bold text-center rounded-lg py-3";

  const precioNumero = Number(maquina["Precio/hora (€)"]);
  const precioFormateado = precioNumero.toLocaleString("es-ES", {
    maximumFractionDigits: 0
  });
  precio.textContent = precioFormateado + " €/h";

  contenido.append(cabecera, tipo, capacidad, descripcion, precio);
  tarjeta.append(imagen, contenido);
  contenedorMaquinas.appendChild(tarjeta);
}

// Lee el CSV y crea las tarjetas cuando termina la lectura.
function leerCsvMaquinas() {
  Papa.parse("datos/maquinas_ejemplo.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function(resultado) {
      if (resultado.data.length === 0) {
        mensajeMaquinas.textContent = "No hay máquinas para mostrar.";
        return;
      }

      mensajeMaquinas.hidden = true;
      resultado.data.forEach(crearTarjetaMaquina);
    },
    error: function() {
      mensajeMaquinas.textContent =
        "No se ha podido cargar el archivo de máquinas.";
    }
  });
}

leerCsvMaquinas();
