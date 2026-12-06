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

function spill(mittValg) {
    let datamaskin = datamaskinVelger();
    let resultat = "";

    // Nytt i steg 6: sammenlign valgene og finn ut hvem som vant
    if (mittValg == datamaskin) {
        resultat = "Uavgjort!";
    } else if (mittValg == "stein" && datamaskin == "saks") {
        resultat = "Du vant! Stein knuser saks.";
    } else if (mittValg == "saks" && datamaskin == "papir") {
        resultat = "Du vant! Saks klipper papir.";
    } else if (mittValg == "papir" && datamaskin == "stein") {
        resultat = "Du vant! Papir pakker inn stein.";
    } else {
        resultat = "Datamaskinen vant!";
    }

    // \n betyr «ny linje»
    utskrift.innerText = "Du valgte " + mittValg + ". Datamaskinen valgte " + datamaskin + ".\n" + resultat;
}

function velgStein() {
    spill("stein");
}

function velgSaks() {
    spill("saks");
}

function velgPapir() {
    spill("papir");
}
