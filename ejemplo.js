// arreglo de objetos, aqui guardo info de unos estudiantes
const estudiantes = [
 { nombre: "Ana", edad: 20, calificacion: 9 },
 { nombre: "Luis", edad: 22, calificacion: 7 },
 { nombre: "Carlos", edad: 19, calificacion: 8 },
 { nombre: "Maria", edad: 21, calificacion: 10 }
];


// ---------------- FOR EACH ----------------

// esto recorre todo el arreglo y muestra los datos
// basicamente va pasando uno por uno los estudiantes

console.log("Ejemplo forEach");

estudiantes.forEach(function(est){
 console.log("Nombre:", est.nombre, "Edad:", est.edad);
});


// ---------------- MAP ----------------

// map sirve para crear otro arreglo nuevo
// aqui solo estoy sacando los nombres del arreglo original

console.log("Ejemplo map");

const nombres = estudiantes.map(function(est){
 return est.nombre;
});

console.log("Nombres de estudiantes:", nombres);


// ---------------- FILTER ----------------

// filter sirve para filtrar datos segun una condicion
// aqui estoy sacando solo los que tienen 8 o mas

console.log("Ejemplo filter");

const aprobados = estudiantes.filter(function(est){
 return est.calificacion >= 8;
});

console.log("Estudiantes aprobados:", aprobados);


// ---------------- SOME ----------------

// some revisa si almenos uno cumple la condicion
// aqui reviso si existe alguien con calificacion de 10

console.log("Ejemplo some");

const hayDiez = estudiantes.some(function(est){
 return est.calificacion === 10;
});

console.log("Hay un estudiante con calificacion 10:", hayDiez);


// ---------------- SORT ----------------

// sort sirve para ordenar el arreglo
// aqui los ordeno por calificacion de mayor a menor

console.log("Ejemplo sort");

const ordenados = estudiantes.sort(function(a,b){
 return b.calificacion - a.calificacion;
});

console.log("Estudiantes ordenados por calificacion:", ordenados);