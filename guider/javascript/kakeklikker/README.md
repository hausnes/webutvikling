# Kakeklikker – steg for steg

I denne guiden lager vi en **kakeklikker**: trykk så mange ganger du klarer på kaken før tiden går ut. For hver tiende poeng forsvinner en bit av kaken, og den beste poengsummen din blir husket til neste gang.

![Ferdig kakeklikker med ny rekord](skjermbilder/steg-5.png)

Har du gjort de tre første stegene i [stein, saks, papir](../stein-saks-papir/README.md), kjenner du igjen nesten alt i starten. Det er hele poenget: **samme kunnskap, nytt spill.** Har du ikke gjort dem, går det også fint. Da starter du bare her.

```
Steg 1   Lag siden med HTML og CSS          (samme som i stein, saks, papir)
Steg 2   Klikk og tell                      (samme som i stein, saks, papir)
Steg 3   Gi kaken liv: krymp og bli spist
Steg 4   Spill på tid
Steg 5   Husk rekorden med localStorage
Videre   Oppgraderinger og automatisk klikking, på egen hånd
```

> **Se det live:** [Den ferdige kakeklikkeren](https://www.hausnes.no/webutvikling/guider/javascript/kakeklikker/steg-5/index.html)

### Slik bruker du guiden: prøv selv først!

Hvert steg har en **🧪 Prøv selv**-boks. Prøv selv **før** du ser på løsningen. Står du fast, kan du åpne et **hint**. Løsningen ligger skjult under **Vis løsning**.

Den ferdige koden for hvert steg ligger i egne mapper: [`steg-1`](steg-1/), [`steg-2`](steg-2/), [`steg-3`](steg-3/), [`steg-4`](steg-4/) og [`steg-5`](steg-5/).

---

## Steg 1: Lag siden med HTML og CSS

Siden skal ha én boks midt på siden. I boksen er det en overskrift, et bilde av en kake og et sted der vi kan skrive ut poengene.

Kakebildene finner du i [bilder-mappen i steg 3](steg-3/bilder/). Last ned alle fem: `kake.png`, `kake-2.png`, `kake-3.png`, `kake-4.png` og `kake-5.png`. Legg dem i en mappe som heter `bilder`. Vi bruker bare `kake.png` til å begynne med.

```
kakeklikker/
├── index.html
├── style.css
└── bilder/
    ├── kake.png
    ├── kake-2.png
    ├── ...
```

### 🧪 Prøv selv

Lag siden slik at den ser omtrent slik ut:

![Mål for steg 1](skjermbilder/steg-1.png)

1. En `main` som ligger **midt på siden**, både bortover og nedover.
2. Inni `main`: en overskrift, et bilde med `id="kake"` og et avsnitt med `id="utskrift"`.

> **Har du gjort stein, saks, papir?** Kopier mappen fra steg 1 der. Bytt ut de tre bildene med ett kakebilde, og fjern `<div id="valg">`. Resten kan være helt likt!

<details>
<summary>💡 Hint: Hvordan får jeg boksen midt på siden?</summary>

Bruk flexbox på `body`: `display: flex;`, `justify-content: center;` og `align-items: center;`. For at boksen skal havne midt på også nedover, må `body` være minst like høy som vinduet: `min-height: 100vh;`.

</details>

<details>
<summary>✅ Vis løsning</summary>

**index.html**

```html
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kakeklikker</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main>
        <h1>Kakeklikker</h1>

        <img id="kake" src="bilder/kake.png" alt="Kake">

        <p id="utskrift">Trykk på kaken!</p>
    </main>
</body>
</html>
```

**style.css**

```css
/* Hele siden: midtstill boksen både bortover og nedover */
body {
    margin: 0;
    min-height: 100vh;

    display: flex;
    justify-content: center;
    align-items: center;

    background-color: #fdf1e7;
    font-family: Arial, Helvetica, sans-serif;
}

/* Den hvite boksen i midten */
main {
    background-color: white;
    padding: 30px 40px;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    text-align: center;
}

#kake {
    width: 200px;
}

/* Her skal vi skrive ut poengene med JavaScript */
#utskrift {
    font-size: 1.4em;
    font-weight: bold;
}
```

</details>

---

## Steg 2: Klikk og tell

Hver gang vi trykker på kaken, skal vi få ett poeng. Poengene skal vises i utskriftsområdet: «Poeng: 7».

### 🧪 Prøv selv

Lag `script.js`, koble den til HTML-en, og få kaken til å telle poeng.

> **Har du gjort stein, saks, papir?** Dette er *nøyaktig* det samme som du gjorde med steinen i steg 3. Se om du får det til uten å se på den gamle koden!

<details>
<summary>💡 Hint 1: Hva trenger jeg?</summary>

- `<script src="script.js" defer></script>` inni `<head>`
- `document.getElementById` for å hente kaken og utskriftsområdet
- `addEventListener("click", ...)` for å kjøre en funksjon når noen klikker
- En variabel `poeng` som starter på 0, og som øker med 1 for hvert klikk

</details>

<details>
<summary>💡 Hint 2: Det står alltid «Poeng: 1»!</summary>

Har du laget variabelen **inni** funksjonen? Da lages en ny variabel med verdien 0 hver gang du klikker. Flytt `let poeng = 0;` **ut av** funksjonen.

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js**

```js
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
```

Legg til dette i **style.css**, så ser man at kaken kan klikkes på:

```css
#kake {
    cursor: pointer;
    user-select: none; /* Hindrer at bildet blir markert (blått) når vi klikker fort */
}
```

</details>

![Etter steg 2: sju poeng](skjermbilder/steg-2.png)

### Samme kode, nytt spill

Sammenlign med stein, saks, papir:

| Stein, saks, papir (steg 3) | Kakeklikker (steg 2) |
|---|---|
| `let antallStein = 0;` | `let poeng = 0;` |
| `bildeStein.addEventListener("click", velgStein);` | `kake.addEventListener("click", klikk);` |
| `antallStein = antallStein + 1;` | `poeng = poeng + 1;` |
| `utskrift.innerText = "Du har trykket på stein " + antallStein + " ganger";` | `utskrift.innerText = "Poeng: " + poeng;` |

Det er bare navnene som er forskjellige. Herfra går de to spillene hver sin vei.

---

## Steg 3: Gi kaken liv

Nå skal kaken reagere når vi klikker:

1. Den skal **krympe litt** mens vi trykker.
2. Den skal **bli spist** etter hvert. Ved 10 poeng bytter vi til `kake-2.png`, ved 20 til `kake-3.png`, og så videre opp til `kake-5.png`.

### Krymp med CSS

Det første klarer vi uten JavaScript. `:active` betyr «mens museknappen holdes nede», og `transform: scale(0.9)` gjør elementet 90 % så stort:

```css
#kake {
    transition: transform 0.1s;
}

#kake:active {
    transform: scale(0.9);
}
```

`transition` gjør at det skjer mykt i stedet for i et rykk. Les mer i [animasjonsguiden](../../html-og-css/animasjon/README.md).

### Bytt bilde med JavaScript

Vi kan bytte bilde ved å endre `src`:

```js
kake.src = "bilder/kake-2.png";
```

### 🧪 Prøv selv

Få kaken til å bli spist: `kake-2.png` ved 10 poeng, `kake-3.png` ved 20, `kake-4.png` ved 30 og `kake-5.png` ved 40.

<details>
<summary>💡 Hint 1: Hvor skal koden stå?</summary>

Inni funksjonen `klikk`, rett etter at poengene er økt. Da sjekker vi hver gang vi får et nytt poeng.

</details>

<details>
<summary>💡 Hint 2: Kaken stopper på kake-2!</summary>

Sjekker du `poeng >= 10` først? Når du har 25 poeng, er det jo også sant at du har mer enn 10. Da stopper `if`-en der og hopper over resten.

Snu rekkefølgen: sjekk det **største** tallet først (`poeng >= 40`), og det minste sist.

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js**, funksjonen `klikk`:

```js
function klikk() {
    poeng = poeng + 1;
    utskrift.innerText = "Poeng: " + poeng;

    // Jo flere poeng, jo mer av kaken er spist.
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
```

</details>

![Etter steg 3: 24 poeng, og kaken er godt i gang med å bli spist](skjermbilder/steg-3.png)

---

## Steg 4: Spill på tid

Nå blir det et skikkelig spill: **Hvor mange poeng klarer du på 10 sekunder?** Vi trenger en startknapp, en nedtelling, og kaken må slutte å gi poeng når tiden er ute.

![Før spillet starter](skjermbilder/steg-4-start.png)

Legg til dette i HTML-en, over og under kaken:

```html
<p id="tid">Hvor mange ganger klarer du å trykke på 10 sekunder?</p>

<img id="kake" src="bilder/kake.png" alt="Kake">

<p id="utskrift">Trykk på start!</p>

<button id="startKnapp">Start</button>
```

### Tre nye verktøy

**1. `setInterval` kjører en funksjon om og om igjen**, med et visst antall millisekunder imellom (1000 ms = 1 sekund):

```js
nedtelling = setInterval(tellNed, 1000); // Kjør tellNed hvert sekund
```

**2. `clearInterval` stopper den igjen.** Derfor lagrer vi den i variabelen `nedtelling`, så vi vet hva vi skal stoppe:

```js
clearInterval(nedtelling);
```

**3. En variabel som er `true` eller `false`.** Den holder styr på om spillet er i gang. Når den er `false`, skal klikk på kaken ikke gi poeng:

```js
let spilletErIGang = false;

function klikk() {
    if (spilletErIGang == false) {
        return; // Hopp ut av funksjonen, gjør ingenting
    }
    // ... resten som før
}
```

### 🧪 Prøv selv

Ta det i tre deler, og test hver del før du går videre:

1. **Startknappen:** Når du trykker på den, skal poengene nullstilles og `spilletErIGang` bli `true`. Kaken skal gi poeng bare etter at du har trykket start.
2. **Nedtellingen:** Lag en variabel `tidIgjen = 10` og en funksjon `tellNed` som trekker fra 1 og viser «Tid igjen: 9» i `#tid`. Start den med `setInterval` når du trykker start.
3. **Stopp:** Når `tidIgjen` blir 0, stopper du nedtellingen med `clearInterval`, setter `spilletErIGang` til `false` og skriver ut hvor mange poeng spilleren fikk.

<details>
<summary>💡 Hint: Nedtellingen går fortere og fortere!</summary>

Trykker du på start flere ganger, starter du flere nedtellinger samtidig. Da trekkes det fra 2, 3 eller flere sekunder hvert sekund.

Løsningen er å slå av knappen mens spillet pågår:

```js
startKnapp.disabled = true;  // når spillet starter
startKnapp.disabled = false; // når spillet er over
```

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js**

```js
// Henter ut elementene vi trenger fra HTML-en
let kake = document.getElementById("kake");
let utskrift = document.getElementById("utskrift");
let tid = document.getElementById("tid");
let startKnapp = document.getElementById("startKnapp");

let poeng = 0;
let tidIgjen = 10;
let spilletErIGang = false; // Kan vi få poeng nå? Bare når spillet er i gang.
let nedtelling;             // Her lagrer vi nedtellingen, så vi kan stoppe den igjen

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
```

CSS til knappen og tiden ligger i [steg-4/style.css](steg-4/style.css). Legg spesielt merke til `button:disabled`, som gjør knappen grå når den er slått av.

</details>

![Midt i spillet: 8 sekunder igjen og 16 poeng](skjermbilder/steg-4-spill.png)

---

## Steg 5: Husk rekorden med localStorage

Det er kjedelig at rekorden forsvinner når du lukker siden. Med **localStorage** kan nettleseren huske ting, også etter at du har lukket fanen og slått av maskinen.

localStorage fungerer som en liten notatbok med et **navn** og en **verdi**:

```js
// Skriv i notatboken
localStorage.setItem("kakeklikker-highscore", 38);

// Les fra notatboken
let highscore = localStorage.getItem("kakeklikker-highscore");
```

To ting er greie å vite:

- **Alt lagres som tekst.** `getItem` gir deg `"38"`, ikke `38`. Bruk `Number()` for å gjøre det om til et tall.
- **Første gang finnes det ingenting**, og da får du `null`. Heldigvis blir `Number(null)` til `0`, så det ordner seg av seg selv.

```js
let highscore = Number(localStorage.getItem("kakeklikker-highscore"));
```

> **Hvorfor et så langt navn?** Alle sidene på samme nettsted deler den samme notatboken. Kaller du det bare `"highscore"`, kan det kræsje med et annet spill på samme nettsted.

### 🧪 Prøv selv

1. Legg til `<p id="rekord">Rekord: 0</p>` i HTML-en.
2. Når siden lastes, hent rekorden fra localStorage og vis den.
3. Når spillet er over, sjekk om `poeng` er større enn rekorden. I så fall: lagre den nye rekorden, vis den, og skriv «Ny rekord! 🎉».

Test ved å spille, oppdatere siden (F5) og se at rekorden fortsatt står der.

<details>
<summary>💡 Hint: Hvor skal koden stå?</summary>

- Hentingen skal skje **én gang**, når siden lastes. Legg den øverst i filen, sammen med de andre variablene.
- Sjekken av ny rekord skal skje når spillet er over. Legg den nederst i `stoppSpill`.

</details>

<details>
<summary>✅ Vis løsning</summary>

Øverst i **script.js**, sammen med de andre variablene:

```js
let rekord = document.getElementById("rekord");

// Hent rekorden fra localStorage.
// Første gang finnes den ikke (null), og Number(null) blir 0.
let highscore = Number(localStorage.getItem("kakeklikker-highscore"));
rekord.innerText = "Rekord: " + highscore;
```

Nederst i `stoppSpill`:

```js
    // Ny rekord? Da lagrer vi den i localStorage.
    if (poeng > highscore) {
        highscore = poeng;
        localStorage.setItem("kakeklikker-highscore", highscore);
        rekord.innerText = "Rekord: " + highscore;
        utskrift.innerText = "Du fikk " + poeng + " poeng. Ny rekord! 🎉";
    }
```

Hele filen ligger i [steg-5/script.js](steg-5/script.js).

</details>

![Tiden er ute, og det ble ny rekord](skjermbilder/steg-5.png)

> **Se hva som er lagret:** Trykk **F12** og gå til fanen **Application** (i Firefox heter den **Storage**). Under **Local storage** ser du `kakeklikker-highscore`. Der kan du også slette den, hvis du vil teste hva som skjer første gang noen spiller.

---

## Videre på egen hånd: oppgraderinger og automatisk klikking

Mange kakeklikkere har ingen tidsbegrensning. I stedet *kjøper* du ting for poengene dine, slik at du får poeng raskere og raskere. Det er dette du skal prøve å lage selv nå.

Under finner du noen **byggeklosser**. De er ikke en ferdig løsning. Du må selv finne ut hvor de skal stå, hva som må endres og hvordan de henger sammen med resten. Det er meningen. Det er slik du lærer å jobbe selvstendig!

> **Tips:** Ta utgangspunkt i koden fra **steg 3** (uten tid), lagre en kopi av den, og bygg videre der. Oppgraderinger passer best når man kan spille så lenge man vil.

### Byggekloss 1: Flere poeng per klikk

I stedet for alltid `+ 1`, kan vi ha en variabel som bestemmer hvor mange poeng ett klikk gir:

```js
let poengPerKlikk = 1;

function klikk() {
    poeng = poeng + poengPerKlikk;
    // ...
}
```

### Byggekloss 2: Kjøp en oppgradering

En knapp i HTML-en:

```html
<button id="oppgraderKnapp">Kjøp sterkere klikk (koster 20)</button>
```

Og en funksjon som kjøres når du trykker på den:

```js
let pris = 20;

function kjopOppgradering() {
    if (poeng >= pris) {
        poeng = poeng - pris;
        poengPerKlikk = poengPerKlikk + 1;
    }
}
```

Spørsmål du må finne svar på selv:

- Hvordan kobler du knappen til funksjonen?
- Poengene vises ikke riktig etter at du har kjøpt noe. Hvorfor ikke, og hva må du legge til?
- Det er altfor billig å kjøpe mange. Hvordan kan prisen øke for hver gang du kjøper? (Tips: `pris = pris * 2;`)
- Hvordan oppdaterer du teksten på knappen, slik at den viser riktig pris?

### Byggekloss 3: Automatisk klikking

Med `setInterval`, som du lærte i steg 4, kan noe skje av seg selv hvert sekund. Her gir hver «autoklikker» ett poeng i sekundet:

```js
let antallAutoklikkere = 0;

setInterval(autoklikk, 1000); // Kjør autoklikk hvert sekund, hele tiden

function autoklikk() {
    poeng = poeng + antallAutoklikkere;
    utskrift.innerText = "Poeng: " + poeng;
}
```

Så lenge `antallAutoklikkere` er 0, skjer det ingenting. Kan du lage en knapp som kjøper en autoklikker for 50 poeng?

### Byggekloss 4: Grå knapp når du ikke har råd

Fra steg 4 kjenner du `disabled`. Denne linjen gjør knappen grå når du ikke har nok poeng:

```js
oppgraderKnapp.disabled = poeng < pris;
```

`poeng < pris` er enten `true` eller `false`. Hvor må linjen stå for at knappen alltid skal være riktig?

### Flere ideer

- **Lyd** når du klikker: `let lyd = new Audio("lyd/munch.mp3");` og `lyd.play();` i `klikk`. Du finner en lydfil i [kakeklikker-eksempelet](../../../eksempel/js/kakeklikker/lyd/).
- **Lagre alt** med localStorage, ikke bare rekorden. Da kan du fortsette der du slapp neste gang du åpner siden.
- **En ny kake** når den gamle er spist opp.
- **Statistikk:** Hvor mange klikk har du gjort totalt? Hvor mange poeng får du per sekund?

---

## Hva har du lært?

| Begrep | Hvor |
|---|---|
| Midtstille med flexbox | Steg 1 |
| `getElementById`, `addEventListener` og variabler som teller | Steg 2 |
| `:active`, `transform` og å bytte bilde med `src` | Steg 3 |
| `if` med flere `else if`, og hvorfor rekkefølgen betyr noe | Steg 3 |
| `setInterval`, `clearInterval`, `true`/`false` og `disabled` | Steg 4 |
| `localStorage.setItem`, `getItem` og `Number()` | Steg 5 |

Har du ikke prøvd [stein, saks, papir](../stein-saks-papir/README.md) ennå? Der bruker du de samme første stegene til å lage et helt annet spill.

---

*Kakebildene er hentet fra [kakeklikkar](https://github.com/hausnes/kakeklikkar).*
