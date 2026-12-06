// Henter ut de tre bildene og utskriftsområdet fra HTML-en
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");

// Sier fra hvilken funksjon som skal kjøres når vi klikker på hvert bilde
bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

// Nytt i steg 4: datamaskinen velger stein, saks eller papir helt tilfeldig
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

function velgStein() {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte stein. Datamaskinen valgte " + datamaskin + ".";
}

function velgSaks() {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte saks. Datamaskinen valgte " + datamaskin + ".";
}

function velgPapir() {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte papir. Datamaskinen valgte " + datamaskin + ".";
}
