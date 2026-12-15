// Este archivo lee datos/maquinas.csv y crea una tarjeta por máquina.

const contenedorMaquinas = document.getElementById("lista-maquinas");
const mensajeMaquinas = document.getElementById("mensaje-maquinas");

// Formatea el coste por hora con el formato español.
const formatoPrecio = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0
});

// Crea una tarjeta con los datos de una máquina.
function crearTarjetaMaquina(maquina) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "bg-white border border-slate-200 rounded-lg p-5 shadow-sm";

  const codigo = document.createElement("p");
  codigo.className = "text-sm font-bold text-amber-600";
  codigo.textContent = maquina.codigo;

  const nombre = document.createElement("h3");
  nombre.className = "text-xl font-bold text-slate-900 mt-2";
  nombre.textContent = maquina.nombre;

  const tipo = document.createElement("p");
  tipo.className = "mt-3 text-slate-600";
  tipo.textContent = "Tipo: " + maquina.tipo;

  const anio = document.createElement("p");
  anio.className = "mt-2 text-slate-600";
  anio.textContent = "Año de adquisición: " + maquina.anio_adquisicion;

  const coste = document.createElement("p");
  coste.className = "mt-2 text-slate-600";
  coste.textContent = "Coste por hora: " +
    formatoPrecio.format(Number(maquina.coste_hora_eur));

  const turnos = document.createElement("p");
  turnos.className = "mt-2 text-slate-600";
  turnos.textContent = "Turnos: " + maquina.turnos;

  const seccion = document.createElement("p");
  seccion.className = "mt-2 text-slate-600";
  seccion.textContent = "Sección: " + maquina.seccion;

  tarjeta.append(codigo, nombre, tipo, anio, coste, turnos, seccion);
  contenedorMaquinas.appendChild(tarjeta);
}

// Lee el CSV y crea las tarjetas cuando termina la lectura.
Papa.parse("datos/maquinas.csv", {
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
