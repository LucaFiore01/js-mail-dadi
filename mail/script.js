// Traccia - Mail
// Crea una lista di email di invitati ad una festa.
/*Chiedi all’utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.
Nota: 
Non è necessario provvedere alla validazione delle email */ 

// lista di email autorizzate
const emailList = [ 'esempio1@example.com', 'esempio2@example.com', 'esempio3@example.com', 'esempio4@example.com', 'esempio5@example.com' ]; 


// chiedi all'utente la sua email
const userEmail = prompt("Inserisci la tua email:"); 


// variabile per tenere traccia dell'accesso
let accessoTrack = false; 


// ciclo for per controllare se l'email dell'utente è nella lista
for (let i = 0; i < emailList.length; i++) {
    if (emailList[i] === userEmail) {
        accessoTrack = true; // email trovata, accesso consentito
        break; // esco dal ciclo
    }
}

// stampo il messaggio appropriato

if (!accessoTrack) {
    console.log("Accesso negato");
} else {
    console.log("Accesso consentito");
    
}
