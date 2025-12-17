// Arreglo de notas
let notas = [8, 4, 10, 6, 3, 9, 5, 7, 2];

// Contadores
let aprobados = 0;
let supletorio = 0;
let reprobados = 0;
let suma = 0;

// Recorrer el arreglo con forEach
notas.forEach(function (nota) {
    suma += nota;

    if (nota >= 7 && nota <= 10) {
        aprobados++;
    } else if (nota >= 5 && nota <= 6) {
        supletorio++;
    } else {
        reprobados++;
    }
});

// Calcular promedio
let promedio = suma / notas.length;

// Determinar estado del curso
let estadoCurso = "";
if (promedio >= 7) {
    estadoCurso = "Aprobado";
} else {
    estadoCurso = "En riesgo";
}

// Mostrar resultados en el HTML
document.getElementById("aprobados").textContent = aprobados;
document.getElementById("supletorio").textContent = supletorio;
document.getElementById("reprobados").textContent = reprobados;
document.getElementById("promedio").textContent = promedio.toFixed(2);

let estado = document.getElementById("estado");
estado.textContent = estadoCurso;

if (estadoCurso === "Aprobado") {
    estado.className = "badge bg-success";
} else {
    estado.className = "badge bg-danger";
}
