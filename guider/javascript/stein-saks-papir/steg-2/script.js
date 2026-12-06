// Henter ut de tre bildene og utskriftsområdet fra HTML-en
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");

// Sier fra hvilken funksjon som skal kjøres når vi klikker på hvert bilde
bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

function velgStein() {
    utskrift.innerText = "Du trykket på stein";
}

function velgSaks() {
    utskrift.innerText = "Du trykket på saks";
}

function velgPapir() {
    utskrift.innerText = "Du trykket på papir";
}
