// Henter ut elementene vi trenger fra HTML-en
let kake = document.getElementById("kake");
let utskrift = document.getElementById("utskrift");
let tid = document.getElementById("tid");
let startKnapp = document.getElementById("startKnapp");
let rekord = document.getElementById("rekord");

let poeng = 0;
let tidIgjen = 10;
let spilletErIGang = false; // Kan vi få poeng nå? Bare når spillet er i gang.
let nedtelling;             // Her lagrer vi nedtellingen, så vi kan stoppe den igjen

// Nytt i steg 5: hent rekorden fra localStorage.
// Første gang finnes den ikke (null), og Number(null) blir 0.
let highscore = Number(localStorage.getItem("kakeklikker-highscore"));
rekord.innerText = "Rekord: " + highscore;

kake.addEventListener("click", klikk);
startKnapp.addEventListener("click", startSpill);

function startSpill() {
    // Nullstiller alt, i tilfelle vi har spilt før
    poeng = 0;
    tidIgjen = 10;
    spilletErIGang = true;
    kake.src = "bilder/kake.png";
    utskrift.innerText = "Poeng: 0";
    tid.innerText = "Tid igjen: " + tidIgjen;
    startKnapp.disabled = true;

    // Kjør funksjonen tellNed hvert sekund (1000 millisekunder)
    nedtelling = setInterval(tellNed, 1000);
}

function tellNed() {
    tidIgjen = tidIgjen - 1;
    tid.innerText = "Tid igjen: " + tidIgjen;

    if (tidIgjen == 0) {
        stoppSpill();
    }
}

function stoppSpill() {
    clearInterval(nedtelling); // Stopper nedtellingen
    spilletErIGang = false;
    tid.innerText = "Tiden er ute!";
    utskrift.innerText = "Du fikk " + poeng + " poeng.";
    startKnapp.disabled = false;
    startKnapp.innerText = "Spill igjen";

    // Nytt i steg 5: ny rekord? Da lagrer vi den i localStorage.
    if (poeng > highscore) {
        highscore = poeng;
        localStorage.setItem("kakeklikker-highscore", highscore);
        rekord.innerText = "Rekord: " + highscore;
        utskrift.innerText = "Du fikk " + poeng + " poeng. Ny rekord! 🎉";
    }
}

function klikk() {
    // Klikk teller ikke når spillet ikke er i gang
    if (spilletErIGang == false) {
        return;
    }

    poeng = poeng + 1;
    utskrift.innerText = "Poeng: " + poeng;

    if (poeng >= 40) {
        kake.src = "bilder/kake-5.png";
    } else if (poeng >= 30) {
        kake.src = "bilder/kake-4.png";
    } else if (poeng >= 20) {
        kake.src = "bilder/kake-3.png";
    } else if (poeng >= 10) {
        kake.src = "bilder/kake-2.png";
    }
}
