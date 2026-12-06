// Henter ut de tre bildene og utskriftsområdet fra HTML-en
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");

// Sier fra hvilken funksjon som skal kjøres når vi klikker på hvert bilde
bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

// Datamaskinen velger stein, saks eller papir helt tilfeldig
function datamaskinVelger() {
    let tall = Math.floor(Math.random() * 3); // 0, 1 eller 2

    if (tall == 0) {
        return "stein";
    } else if (tall == 1) {
        return "saks";
    } else {
        return "papir";
    }
}

// Nytt i steg 5: én funksjon som gjør jobben for alle tre bildene.
// Parameteren mittValg er "stein", "saks" eller "papir", alt etter hva vi trykket på.
function spill(mittValg) {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte " + mittValg + ". Datamaskinen valgte " + datamaskin + ".";
}

// De tre små funksjonene sier bare fra til spill() hva vi valgte
function velgStein() {
    spill("stein");
}

function velgSaks() {
    spill("saks");
}

function velgPapir() {
    spill("papir");
}
