// Henter ut de tre bildene og utskriftsområdet fra HTML-en
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");

// Sier fra hvilken funksjon som skal kjøres når vi klikker på hvert bilde
bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

// Nytt i steg 3: én variabel per bilde, som husker hvor mange ganger vi har trykket.
// De står UTENFOR funksjonene, slik at de ikke blir nullstilt hver gang vi klikker.
let antallStein = 0;
let antallSaks = 0;
let antallPapir = 0;

function velgStein() {
    antallStein = antallStein + 1;
    utskrift.innerText = "Du har trykket på stein " + antallStein + " ganger";
}

function velgSaks() {
    antallSaks = antallSaks + 1;
    utskrift.innerText = "Du har trykket på saks " + antallSaks + " ganger";
}

function velgPapir() {
    antallPapir = antallPapir + 1;
    utskrift.innerText = "Du har trykket på papir " + antallPapir + " ganger";
}
