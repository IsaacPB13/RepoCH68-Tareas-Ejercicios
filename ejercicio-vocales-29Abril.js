//Ejercicio. Contador de vocales por palabra. 29/04/2026

//Paso 1. Recibir el string o cadena
let cadena = prompt("Ingrese la palabra a analizar:");

//Paso 2. Determinar el tamaño de la palabra
let tamaño = cadena.length;

//Paso 3. Definir los valores con los que comparar
let vocales = ['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú'];

//Paso 4. Homologar la cadena para comparar con los valores
let cadena_min = cadena.toLowerCase();

//Paso 5. Definir valores de retorno
let cantidadVocales = 0;

//Paso 6. Recorrer la cadena
for(let i=0; i<tamaño; i++){
    for(let j=0; j<vocales.length; j++){
        if(cadena_min[i]==vocales[j]){
            cantidadVocales++;
        }
    }
}

//Paso 7. Mostrar resultados
console.log("La palabra "+cadena+" de tamaño "+tamaño+" cuenta con "+cantidadVocales+" vocales.");