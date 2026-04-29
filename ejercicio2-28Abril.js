//Ejercicio 2. 28/04/2026

let nombre = "Isaac";
let actividad_f = "Jugar videojuegos";
let comida = "Pozole";
let energia = 100;

console.log("------UN DÍA DE MI VIDA. Personaje: "+nombre+"-----");
console.log("Actividad 1: Levantarse. -10 energia");
energia = energia-10;
console.log("Actividad 2: Desayunar. +5 energia");
energia = energia+5;
console.log("Actividad 3: Inicio de curso. -30 energia");
energia = energia-30;
console.log("Actividad 4: Descanso. +10 energia");
energia = energia+10;
console.log("Actividad 5: Continuación de curso. -30 energia");
energia = energia-30;
console.log("\n-----VAMOS A MITAD DEL DÍA-----");
if (energia<50){
    console.log("Estas empezando a cansarte.");
    console.log("Energia: "+energia);
} else{
    console.log("Todavía tienes aguante.");
    console.log("Energia: "+energia);
}
console.log("\nActividad 6: Comida. +25 energia");
energia = energia+25;
console.log("Actividad 7: Finalizando curso. -30 energia");
energia = energia-30;
console.log("Actividad 8: Cena. +15 energia");
energia = energia+15;
console.log("Actividad 9: Deberes pendientes. -50 energia");
energia = energia-50;
console.log("Actividad 10: "+actividad_f+". +25 energia");
energia = energia+25;

console.log("-----DÍA TERMINADO CON ÉXITO-----");
console.log("Energia restante: "+energia);