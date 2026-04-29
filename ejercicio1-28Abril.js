//Ejercicio 1
let edad;  
let numero; 

edad = prompt("Ingresa tu edad:");
numero = prompt("Ingresa un numero cualquiera:");

if(edad>=18){
    console.log("Puedes pasar");
} else{
    console.log("No puedes pasar");
}

if(numero>0){
    console.log("Tu número es positivo");
} else if(numero<0){
    console.log("Tu número es negativo");
} else if(numero==0){
    console.log("Tú número es cero");
}