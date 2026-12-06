// ---------- Henter ut elementene vi trenger fra HTML-en ----------

// De tre delene av siden
let oppsett = document.getElementById("oppsett");
let spillet = document.getElementById("spillet");
let slutt = document.getElementById("slutt");

// Oppsett
let velgAntallRunder = document.getElementById("antallRunder");
let startKnapp = document.getElementById("startKnapp");

// Poengtavla
let poengDegTekst = document.getElementById("poengDegTekst");
let poengDatamaskinTekst = document.getElementById("poengDatamaskinTekst");
let rundeTekst = document.getElementById("rundeTekst");

// Arenaen med de to hendene
let dinHand = document.getElementById("dinHand");
let datamaskinHand = document.getElementById("datamaskinHand");
let dinHandBilde = document.getElementById("dinHandBilde");
let datamaskinHandBilde = document.getElementById("datamaskinHandBilde");

// Valgene, utskrift og historikk
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");
let historikk = document.getElementById("historikk");

// Sluttskjermen
let vinnerTekst = document.getElementById("vinnerTekst");
let sluttPoeng = document.getElementById("sluttPoeng");
let igjenKnapp = document.getElementById("igjenKnapp");

// ---------- Variabler som husker hvordan det går ----------

let poengDeg = 0;
let poengDatamaskin = 0;
let antallRunder = 3;
let venter = false; // true mens hendene rister. Da kan vi ikke velge på nytt.

// ---------- Lyttefunksjoner ----------

startKnapp.addEventListener("click", startKamp);
igjenKnapp.addEventListener("click", visOppsett);

bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

function velgStein() {
    spill("stein");
}

function velgSaks() {
    spill("saks");
}

function velgPapir() {
    spill("papir");
}

// ---------- Start og slutt ----------

function startKamp() {
    // .value fra en <select> er tekst, så vi gjør den om til et tall
    antallRunder = Number(velgAntallRunder.value);

    // Nullstiller alt fra forrige kamp
    poengDeg = 0;
    poengDatamaskin = 0;
    venter = false;
    oppdaterPoeng();
    historikk.innerText = "";
    utskrift.innerText = "Velg stein, saks eller papir!";
    utskrift.className = "";
    dinHandBilde.src = "bilder/stein.svg";
    datamaskinHandBilde.src = "bilder/stein.svg";
    dinHand.classList.remove("vinner");
    datamaskinHand.classList.remove("vinner");
    rundeTekst.innerText = "Best av " + antallRunder;

    // Bytter fra oppsett til spill
    oppsett.hidden = true;
    spillet.hidden = false;
}

function visSlutt() {
    if (poengDeg > poengDatamaskin) {
        vinnerTekst.innerText = "🏆 Du vant kampen!";
    } else {
        vinnerTekst.innerText = "🤖 Datamaskinen vant kampen";
    }
    sluttPoeng.innerText = "Stilling: " + poengDeg + " – " + poengDatamaskin;

    spillet.hidden = true;
    slutt.hidden = false;
}

function visOppsett() {
    slutt.hidden = true;
    oppsett.hidden = false;
}

// ---------- Selve spillet ----------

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

// Samme sammenligning som i steg 6, men nå svarer funksjonen
// "deg", "datamaskin" eller "uavgjort", i stedet for å skrive ut noe
function hvemVant(mittValg, datamaskin) {
    if (mittValg == datamaskin) {
        return "uavgjort";
    } else if (mittValg == "stein" && datamaskin == "saks") {
        return "deg";
    } else if (mittValg == "saks" && datamaskin == "papir") {
        return "deg";
    } else if (mittValg == "papir" && datamaskin == "stein") {
        return "deg";
    } else {
        return "datamaskin";
    }
}

function spill(mittValg) {
    // Ikke lov å velge på nytt mens hendene rister
    if (venter == true) {
        return;
    }
    venter = true;

    let datamaskin = datamaskinVelger();

    // Marker bildet vi trykket på. Id-ene i HTML-en er "stein", "saks" og "papir",
    // akkurat det samme som mittValg. Derfor kan vi bruke mittValg som id!
    document.getElementById(mittValg).classList.add("valgt");

    // Gjør klart for en ny runde: begge viser stein og begynner å riste
    utskrift.className = "";
    dinHand.classList.remove("vinner");
    datamaskinHand.classList.remove("vinner");
    dinHandBilde.src = "bilder/stein.svg";
    datamaskinHandBilde.src = "bilder/stein.svg";
    dinHand.classList.add("rist");
    datamaskinHand.classList.add("rist");

    // setTimeout kjører en funksjon etter et visst antall millisekunder
    utskrift.innerText = "Stein ...";
    setTimeout(function () {
        utskrift.innerText = "Stein ... saks ...";
    }, 500);
    setTimeout(function () {
        utskrift.innerText = "Stein ... saks ... papir!";
    }, 1000);
    setTimeout(function () {
        visResultat(mittValg, datamaskin);
    }, 1500);
}

function visResultat(mittValg, datamaskin) {
    // Slutt å riste, og vis hva begge valgte
    dinHand.classList.remove("rist");
    datamaskinHand.classList.remove("rist");
    dinHandBilde.src = "bilder/" + mittValg + ".svg";
    datamaskinHandBilde.src = "bilder/" + datamaskin + ".svg";
    document.getElementById(mittValg).classList.remove("valgt");

    let vinner = hvemVant(mittValg, datamaskin);

    if (vinner == "deg") {
        poengDeg = poengDeg + 1;
        utskrift.innerText = "Du vant runden: " + mittValg + " slår " + datamaskin + "!";
        utskrift.className = "seier";
        dinHand.classList.add("vinner");
        historikk.innerText = historikk.innerText + "✅";
    } else if (vinner == "datamaskin") {
        poengDatamaskin = poengDatamaskin + 1;
        utskrift.innerText = "Datamaskinen vant runden: " + datamaskin + " slår " + mittValg + "!";
        utskrift.className = "tap";
        datamaskinHand.classList.add("vinner");
        historikk.innerText = historikk.innerText + "❌";
    } else {
        utskrift.innerText = "Uavgjort! Dere valgte begge " + mittValg + ".";
        utskrift.className = "uavgjort";
        historikk.innerText = historikk.innerText + "➖";
    }

    oppdaterPoeng();

    // Har noen vunnet mer enn halvparten av rundene? Da er kampen over.
    // Best av 3: den som først får 2 poeng (2 > 1,5). Best av 5: 3 poeng (3 > 2,5).
    if (poengDeg > antallRunder / 2 || poengDatamaskin > antallRunder / 2) {
        setTimeout(visSlutt, 1500); // Vent litt, så vi rekker å se siste runde
    } else {
        venter = false; // Klar for neste runde
    }
}

function oppdaterPoeng() {
    poengDegTekst.innerText = poengDeg;
    poengDatamaskinTekst.innerText = poengDatamaskin;
}
