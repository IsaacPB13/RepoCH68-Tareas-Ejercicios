//Ejercicio 5. Calculadora. 28/04/2026

console.log("--------APP DE CALCULADORA--------");
let ope = prompt("Ingrese la operacion que desea realizar:");
let num1 = prompt("Ingrese el primer número:");
let num2 = prompt("Ingrese el segundo número:");

function operacion(x, y, op){
    let z;
    if(op=="suma" || op=="Suma" || op=="SUMA"){
        z=x+y;
    } else if(op=="resta" || op=="Resta" || op=="RESTA"){
        z=x-y;
    } else if(op=="multiplicación" || op=="Multiplicación" || op=="MULTIPLICACIÓN"){
        z=x*y;
    } else if(op=="división" || op=="División" || op=="DIVISIÓN"){
        z=x/y;
    } else{
        console.log("Operación no válida");
        z="ERROR";
    }
    return z;
}

let num3 = operacion(parseInt(num1), parseInt(num2), ope);
if(num3=="ERROR"){
    console.log("No se pudo efectuar la operación");
} else{
    console.log("El resultado es: "+num3);
}