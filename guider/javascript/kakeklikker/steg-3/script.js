// Henter ut kaken og utskriftsområdet fra HTML-en
let kake = document.getElementById("kake");
let utskrift = document.getElementById("utskrift");

// Variabelen som husker poengene. Står UTENFOR funksjonen, så den ikke nullstilles.
let poeng = 0;

kake.addEventListener("click", klikk);

function klikk() {
    poeng = poeng + 1;
    utskrift.innerText = "Poeng: " + poeng;

    // Nytt i steg 3: jo flere poeng, jo mer av kaken er spist.
    // Vi sjekker det største tallet først. Ellers ville 45 poeng også stoppet på «>= 10».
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
