// Attendi il caricamento completo del Document Object Model (DOM)
document.addEventListener("DOMContentLoaded", () => {
    
    // Gestione del bottone "Esplora" nella Home Page
    const bottoneScopri = document.getElementById("btn-scopri");
    
    // Controlliamo se il bottone esiste nella pagina corrente prima di agganciare l'evento
    if (bottoneScopri) {
        bottoneScopri.addEventListener("click", () => {
            // Reindirizza l'utente alla pagina della biografia
            window.location.href = "biografia.html";
        });
    }

    // Feedback in console utile in fase di sviluppo/debugging scolastico
    console.log("Sistema di navigazione caricato correttamente.");
});