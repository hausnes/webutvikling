// Henter ut kaken og utskriftsområdet fra HTML-en
let kake = document.getElementById("kake");
let utskrift = document.getElementById("utskrift");

// Variabelen som husker poengene. Står UTENFOR funksjonen, så den ikke nullstilles.
let poeng = 0;

kake.addEventListener("click", klikk);

function klikk() {
    poeng = poeng + 1;
    utskrift.innerText = "Poeng: " + poeng;
}
