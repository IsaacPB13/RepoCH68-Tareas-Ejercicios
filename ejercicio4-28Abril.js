//Ejercicio 4. FizzBuzz. 28/04/2026

console.log("------JUEGO DEL FIZZBUZZ HASTA EL 20------");
for(let numero=1; numero<=20; numero+=1){
    if(numero%3==0){
        if(numero%5==0){
            console.log("FizzBuzz");
        } else{
            console.log("Fizz");
        }
    } else if(numero%5==0){
        console.log("Buzz");
    } else{
        console.log(numero);
    }
}

