//Gioco dei dadi
//traccia 

/*Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto.*/

//genero un numero random per il giocatore
let playerNumber = Math.floor(Math.random() * 6) + 1;
console.log("Numero del giocatore: " + playerNumber);

//genero un numero random per il computer
let computerNumber = Math.floor(Math.random() * 6) + 1;
console.log("Numero del computer: " + computerNumber);

//stabilisco il vincitore
if (playerNumber > computerNumber) {
    console.log("Hai vinto uwu!");
} else if (playerNumber < computerNumber) {
    console.log("Hai perso :(");
} else {
    console.log("Pareggio :|"); 
}