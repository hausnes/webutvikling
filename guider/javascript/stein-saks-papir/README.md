# Stein, saks, papir – steg for steg

I denne guiden lager vi spillet **stein, saks, papir** i nettleseren. Du klikker på stein, saks eller papir, datamaskinen velger tilfeldig, og siden forteller hvem som vant.

![Ferdig stein, saks, papir](skjermbilder/steg-6-vinn.png)

Underveis skal du se at **samme kunnskap kan brukes til helt ulike spill**. Når du kommer til steg 3, har du lært alt du trenger for å lage en *kakeklikker*. Da kan du velge å ta en avstikker dit, eller fortsette med stein, saks, papir. Begge spillene starter på samme måte.

```
Steg 1   Lag siden med HTML og CSS
Steg 2   Klikk på bildene
Steg 3   Tell klikkene  ──────────►  🍰 Kakeklikker (egen guide)
Steg 4   Datamaskinen velger
Steg 5   Rydd i koden: én funksjon i stedet for tre
Steg 6   Hvem vant?
Bonus    Flashy versjon: best av 3, 5 eller 7
```

> **Se det live:** [Ferdig etter steg 6](https://www.hausnes.no/webutvikling/guider/javascript/stein-saks-papir/steg-6/index.html) · [Den flashy versjonen](https://www.hausnes.no/webutvikling/guider/javascript/stein-saks-papir/flashy/index.html)

**Du trenger fra før:** litt HTML, litt CSS med flexbox (se [CSS-guiden](../../html-og-css/guide%20-%20css.md)), og at du har hørt om variabler, `if` og funksjoner i JavaScript (se [introduksjonskurset](../../introduksjonskurs-js/00-oversikt.md)). Det gjør ingenting om det ikke sitter helt ennå. Det er det denne guiden er til for.

---

## Slik bruker du guiden: prøv selv først!

De fleste stegene starter med en **🧪 Prøv selv**-boks. Der står det hva du skal lage, og ofte et bilde av hvordan det skal se ut. **Prøv selv før du ser på løsningen.** Du lærer mye mer av å stå fast i ti minutter og så finne ut av det, enn av å kopiere kode som virker.

Står du fast, kan du åpne ett og ett **hint**. Løsningen ligger skjult i en boks som heter **Vis løsning**. Den er der for at du skal kunne sjekke deg selv, eller komme deg videre hvis du har prøvd lenge.

> **Tips:** Lagre og oppdater nettleseren etter *hver* lille endring. Da ser du med en gang hva koden din gjør, og det er lettere å finne feilen hvis noe går galt.

Den ferdige koden for hvert steg ligger i egne mapper: [`steg-1`](steg-1/), [`steg-2`](steg-2/), [`steg-3`](steg-3/), [`steg-4`](steg-4/), [`steg-5`](steg-5/), [`steg-6`](steg-6/) og [`flashy`](flashy/).

---

## Steg 1: Lag siden med HTML og CSS

Før vi skriver noe JavaScript, trenger vi en side å jobbe med. Den skal ha én boks midt på siden. I boksen er det en overskrift, tre bilder og et sted der vi kan skrive ut tekst.

### Tenk i bokser

```
┌──────────────────────── body (hele nettleservinduet) ───────────────────────┐
│                                                                             │
│                  ┌──────────── main (den hvite boksen) ───────────┐         │
│                  │               Stein, saks, papir               │         │
│                  │   ┌────────── div id="valg" ──────────────┐    │         │
│                  │   │  ┌──────┐     ┌──────┐     ┌──────┐   │    │         │
│                  │   │  │stein │     │ saks │     │papir │   │    │         │
│                  │   │  └──────┘     └──────┘     └──────┘   │    │         │
│                  │   └───────────────────────────────────────┘    │         │
│                  │        p id="utskrift": Velg stein, ...        │         │
│                  └────────────────────────────────────────────────┘         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

- `main` skal ligge **midt på siden**, både bortover og nedover. Det løser vi med flexbox på `body`.
- De tre bildene skal ligge **ved siden av hverandre**. Da legger vi dem i en egen `div` og bruker flexbox der også.
- `<p id="utskrift">` er stedet der JavaScript skal skrive ut tekst senere.

### Hent bildene

Vi bruker ikoner fra [lucide.dev](https://lucide.dev/icons/). Søk opp disse tre, og trykk **Download SVG**:

| Ikon på Lucide | Lagre som |
|---|---|
| [`stone`](https://lucide.dev/icons/stone) | `bilder/stein.svg` |
| [`scissors`](https://lucide.dev/icons/scissors) | `bilder/saks.svg` |
| [`file-text`](https://lucide.dev/icons/file-text) | `bilder/papir.svg` |

Du kan også laste dem ned fra [bilder-mappen i steg 1](steg-1/bilder/). Les gjerne [ikon-guiden](../../html-og-css/ikoner/README.md) hvis du vil vite mer om ikoner.

> **Vil du ha farge på ikonene?** Åpne SVG-filen i VS Code. Bytt ut `stroke="currentColor"` med for eksempel `stroke="#4a7bd0"`. Når vi bruker ikonene som vanlige bilder (`<img>`), kan vi nemlig ikke endre fargen med CSS.

Slik skal mappen din se ut:

```
stein-saks-papir/
├── index.html
├── style.css
└── bilder/
    ├── stein.svg
    ├── saks.svg
    └── papir.svg
```

### 🧪 Prøv selv

Lag `index.html` og `style.css`, slik at siden ser omtrent slik ut:

![Mål for steg 1](skjermbilder/steg-1.png)

Kravene er:

1. En `main` som ligger **midt på siden**, både bortover og nedover.
2. Inni `main`: en overskrift, tre bilder **ved siden av hverandre**, og et avsnitt med teksten «Velg stein, saks eller papir!».
3. Bildene skal ha `id="stein"`, `id="saks"` og `id="papir"`. Avsnittet skal ha `id="utskrift"`. Id-ene trenger vi når vi skal bruke JavaScript i neste steg.

Farger, kantlinjer og avstander bestemmer du selv.

<details>
<summary>💡 Hint 1: Hvordan får jeg boksen midt på siden?</summary>

Bruk flexbox på `body`. Du trenger tre egenskaper: én som slår på flexbox, én som midtstiller bortover og én som midtstiller nedover.

Men pass på: `body` er bare så høy som innholdet. For å midtstille nedover, må `body` være minst like høy som hele vinduet. Det får du med `min-height: 100vh;` (`vh` betyr «prosent av høyden på vinduet»).

</details>

<details>
<summary>💡 Hint 2: Hvordan får jeg bildene ved siden av hverandre?</summary>

Legg de tre bildene inni en egen `<div id="valg">`. Gi den `display: flex;`. Med `gap` kan du lage mellomrom mellom bildene.

</details>

<details>
<summary>💡 Hint 3: Bildene er bittesmå (eller kjempestore)!</summary>

Gi bildene en bredde og høyde i CSS, for eksempel `width: 80px;` og `height: 80px;`. Du kan treffe alle tre på én gang med selektoren `#valg img`, som betyr «alle bilder inni elementet med id valg».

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
    <title>Stein, saks, papir</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main>
        <h1>Stein, saks, papir</h1>

        <div id="valg">
            <img id="stein" src="bilder/stein.svg" alt="Stein">
            <img id="saks" src="bilder/saks.svg" alt="Saks">
            <img id="papir" src="bilder/papir.svg" alt="Papir">
        </div>

        <p id="utskrift">Velg stein, saks eller papir!</p>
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

    background-color: #eef2f7;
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

/* De tre bildene skal ligge ved siden av hverandre */
#valg {
    display: flex;
    justify-content: center;
    gap: 20px;
}

#valg img {
    width: 80px;
    height: 80px;
    padding: 15px;
    border: 3px solid #dde3ea;
    border-radius: 12px;
}

/* Her skal vi skrive ut tekst med JavaScript senere */
#utskrift {
    margin-top: 25px;
    font-size: 1.2em;
}
```

`margin: 0` på `body` fjerner en liten standardmarg som nettleseren legger på. Uten den får du rullefelt, fordi siden blir litt høyere enn vinduet.

</details>

---

## Steg 2: Klikk på bildene

Nå skal siden **reagere** når vi klikker. Klikker vi på steinen, skal det stå «Du trykket på stein» i utskriftsområdet. Det samme for saks og papir.

For å få til det, trenger vi tre ting i JavaScript:

| Hva | Kode | Betyr |
|---|---|---|
| **Hente** elementet | `document.getElementById("stein")` | «Finn elementet med id stein» |
| **Lytte** etter klikk | `bildeStein.addEventListener("click", velgStein)` | «Når noen klikker på bildeStein, kjør funksjonen velgStein» |
| **Gjøre** noe | `utskrift.innerText = "Du trykket på stein"` | «Bytt ut teksten i utskrift» |

Lag en ny fil, `script.js`, og koble den til HTML-en med denne linjen inni `<head>`:

```html
<script src="script.js" defer></script>
```

`defer` betyr «vent med å kjøre JavaScript til hele HTML-en er lastet». Uten `defer` prøver skriptet å finne bildene før de finnes, og da virker ingenting.

### 🧪 Prøv selv

Få det til å stå «Du trykket på stein», «Du trykket på saks» eller «Du trykket på papir», alt etter hvilket bilde du klikker på.

> **Tips:** Begynn med **bare steinen**. Når den virker, er det lett å gjøre det samme for saks og papir.

<details>
<summary>💡 Hint: Jeg vet ikke hvor jeg skal begynne</summary>

Skriv denne koden og få den til å virke først. Legg så til saks og papir på samme måte.

```js
let bildeStein = document.getElementById("stein");
let utskrift = document.getElementById("utskrift");

bildeStein.addEventListener("click", velgStein);

function velgStein() {
    // Hva skal skje her?
}
```

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js**

```js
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
```

Det er lurt å vise at bildene kan klikkes på. Legg til dette nederst i **style.css**:

```css
#valg img {
    cursor: pointer;
}

#valg img:hover {
    border-color: #4a7bd0;
    background-color: #f2f6fd;
}
```

`cursor: pointer` gjør musepekeren om til en hånd, slik den er over lenker.

</details>

![Etter steg 2: vi har trykket på saks](skjermbilder/steg-2.png)

### Virker det ikke?

Trykk **F12** og åpne fanen **Console**. Der står feilmeldingene.

| Det skjer | Sannsynlig grunn |
|---|---|
| Ingenting skjer, og det er ingen feilmelding | Har du husket `<script src="script.js" defer></script>`? Heter filen nøyaktig `script.js`? |
| `Cannot read properties of null` | `getElementById` fant ikke elementet. Sjekk at id-en i JavaScript er nøyaktig lik id-en i HTML-en. Store og små bokstaver teller! |
| Teksten står der med en gang, før du har klikket | Du har skrevet `addEventListener("click", velgStein())` med parenteser. Da kjøres funksjonen med en gang. Ta bort `()`. |

---

## Steg 3: Tell klikkene

Nå skal siden **huske** hvor mange ganger vi har trykket på hvert bilde. Trykker vi på steinen tre ganger, skal det stå «Du har trykket på stein 3 ganger». Saks og papir skal telles **hver for seg**.

For å huske noe i JavaScript, bruker vi en **variabel**.

### 🧪 Prøv selv

Få siden til å telle hvor mange ganger du har trykket på hvert av de tre bildene.

<details>
<summary>💡 Hint 1: Hvor mange variabler trenger jeg?</summary>

Én per bilde: for eksempel `antallStein`, `antallSaks` og `antallPapir`. Alle starter på `0`.

For å øke en variabel med 1, skriver du:

```js
antallStein = antallStein + 1;
```

</details>

<details>
<summary>💡 Hint 2: Det står alltid «1 ganger»!</summary>

Har du laget variabelen **inni** funksjonen? Da lages en ny variabel med verdien 0 *hver gang* du klikker. Den glemmer altså alt fra forrige gang.

Flytt `let antallStein = 0;` **ut av** funksjonen, og legg den øverst i filen.

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js** (det som er nytt, står under lyttefunksjonene)

```js
// Henter ut de tre bildene og utskriftsområdet fra HTML-en
let bildeStein = document.getElementById("stein");
let bildeSaks = document.getElementById("saks");
let bildePapir = document.getElementById("papir");
let utskrift = document.getElementById("utskrift");

// Sier fra hvilken funksjon som skal kjøres når vi klikker på hvert bilde
bildeStein.addEventListener("click", velgStein);
bildeSaks.addEventListener("click", velgSaks);
bildePapir.addEventListener("click", velgPapir);

// Én variabel per bilde, som husker hvor mange ganger vi har trykket.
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
```

Med `+` limer vi sammen tekst og tall: `"Du har trykket på stein " + 3 + " ganger"` blir til `"Du har trykket på stein 3 ganger"`. Husk mellomrommene inni teksten!

> **Snarvei:** `antallStein = antallStein + 1;` kan også skrives `antallStein++;`. Det betyr akkurat det samme.

</details>

![Etter steg 3: vi har trykket på stein fem ganger](skjermbilder/steg-3.png)

> **Ekstraoppgave:** Første gang står det «1 ganger». Kan du bruke en `if` til å skrive «1 gang» når tallet er 1?

### 🍰 Visste du at du nettopp har laget en kakeklikker?

Se på koden en gang til. Et klikk øker en variabel med 1, og vi viser tallet på siden. **Det er hele kjernen i en kakeklikker!** Bytt ut de tre bildene med én kake, og du har et nytt spill.

Det er dette som er poenget: **det du har lært til nå, kan brukes til helt ulike ting.** Vil du prøve, kan du følge [guiden til kakeklikkeren](../kakeklikker/README.md). Den starter akkurat som denne guiden. Du kan ta den nå, eller gjøre ferdig stein, saks, papir først.

---

## Steg 4: Datamaskinen velger

For å spille stein, saks, papir trenger vi en motstander. Datamaskinen må velge stein, saks eller papir **tilfeldig**.

### Tilfeldige tall med `Math.random()`

Åpne konsollen (**F12** → **Console**). Skriv `Math.random()` og trykk Enter. Gjør det et par ganger til. Du får et nytt, tilfeldig tall mellom 0 og 1 hver gang, for eksempel `0.7364...`.

Vi vil ha **tre** mulige svar, ett for stein, ett for saks og ett for papir. Det får vi til i to steg:

| Kode | Eksempel på svar | Hva skjer |
|---|---|---|
| `Math.random()` | `0.7364` | Et tilfeldig tall fra 0 til (nesten) 1 |
| `Math.random() * 3` | `2.2092` | Et tilfeldig tall fra 0 til (nesten) 3 |
| `Math.floor(Math.random() * 3)` | `2` | `Math.floor` runder **ned**. Da blir svaret 0, 1 eller 2. |

Prøv den siste linjen i konsollen noen ganger. Du skal bare få 0, 1 og 2.

Så må vi gjøre om tallet til et ord. Vi bestemmer selv: **0 betyr stein, 1 betyr saks og 2 betyr papir.** Det passer fint i en egen funksjon:

```js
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
```

`return` betyr at funksjonen **gir tilbake** et svar. Når vi skriver `let datamaskin = datamaskinVelger();`, blir svaret lagret i variabelen `datamaskin`.

### 🧪 Prøv selv

Legg funksjonen `datamaskinVelger` inn i `script.js`. Endre `velgStein`, `velgSaks` og `velgPapir`, slik at det står for eksempel «Du valgte papir. Datamaskinen valgte saks.».

Tellerne fra steg 3 trenger vi ikke lenger. Dem kan du ta bort.

<details>
<summary>💡 Hint: Hvordan bruker jeg funksjonen?</summary>

Inni `velgStein`:

```js
let datamaskin = datamaskinVelger();
```

Nå inneholder `datamaskin` enten `"stein"`, `"saks"` eller `"papir"`. Lim den inn i teksten med `+`, som i steg 3.

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js** (henting av elementer og lyttefunksjoner er som før)

```js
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
```

Hele filen ligger i [steg-4/script.js](steg-4/script.js).

</details>

![Etter steg 4: du valgte papir, datamaskinen valgte saks](skjermbilder/steg-4.png)

> **Test det:** Klikk mange ganger på samme bilde. Datamaskinen skal velge alle tre etter hvert. Vil du se tallet også, kan du legge `console.log(tall);` inn i `datamaskinVelger` og følge med i konsollen.

---

## Steg 5: Rydd i koden – én funksjon i stedet for tre

Se på de tre funksjonene fra steg 4:

```js
function velgStein() {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte stein. Datamaskinen valgte " + datamaskin + ".";
}

function velgSaks() {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte saks. Datamaskinen valgte " + datamaskin + ".";
}
```

**🧪 Prøv selv:** Hva er egentlig forskjellen på dem?

<details>
<summary>Svar</summary>

Bare **ett ord**: `stein`, `saks` eller `papir`. Resten er helt likt.

</details>

I neste steg skal vi skrive koden som finner ut hvem som vant. Den blir ganske lang. Skal vi skrive den tre ganger, én gang i hver funksjon? Nei! Da må vi også rette hver feil tre ganger.

I stedet lager vi **én** funksjon som gjør jobben. Ordet som er forskjellig, sender vi med som en **parameter**:

```js
// mittValg er "stein", "saks" eller "papir", alt etter hva vi trykket på
function spill(mittValg) {
    let datamaskin = datamaskinVelger();
    utskrift.innerText = "Du valgte " + mittValg + ". Datamaskinen valgte " + datamaskin + ".";
}
```

De tre små funksjonene trenger nå bare å si fra til `spill` hva vi valgte:

```js
function velgStein() {
    spill("stein");
}

function velgSaks() {
    spill("saks");
}

function velgPapir() {
    spill("papir");
}
```

Når vi klikker på steinen, kjøres `velgStein()`. Den kjører `spill("stein")`, og inni `spill` er `mittValg` nå `"stein"`.

**Siden ser helt lik ut som i steg 4.** Det er meningen! Vi har bare ryddet i koden, slik at den blir lettere å bygge videre på. Det kalles å *refaktorere*. Hele filen ligger i [steg-5/script.js](steg-5/script.js).

> **Hvorfor ikke bare `addEventListener("click", spill("stein"))`?**
> Det ser fristende ut, men det virker ikke. Parentesene gjør at `spill("stein")` kjøres **med en gang** siden lastes, ikke når vi klikker. Derfor har vi de små funksjonene `velgStein`, `velgSaks` og `velgPapir` imellom.
>
> Du vil ofte se denne kortere skrivemåten også. Den gjør akkurat det samme, men lager funksjonen rett der den brukes:
>
> ```js
> bildeStein.addEventListener("click", function () {
>     spill("stein");
> });
> ```

---

## Steg 6: Hvem vant?

Nå gjenstår det viktigste: å **sammenligne** valget ditt med datamaskinens, og finne ut hvem som vant.

### 🧪 Prøv selv først: på papir

Før du skriver kode, må du vite nøyaktig hva programmet skal gjøre. Det er 3 × 3 = 9 mulige kombinasjoner. Tegn av tabellen og fyll inn **Du vant**, **Datamaskinen vant** eller **Uavgjort** i hver rute.

| Du ↓ / Datamaskinen → | stein | saks | papir |
|---|---|---|---|
| **stein** | ? | ? | ? |
| **saks** | ? | ? | ? |
| **papir** | ? | ? | ? |

<details>
<summary>Fasit og det vi kan lære av den</summary>

| Du ↓ / Datamaskinen → | stein | saks | papir |
|---|---|---|---|
| **stein** | Uavgjort | **Du vant** | Datamaskinen vant |
| **saks** | Datamaskinen vant | Uavgjort | **Du vant** |
| **papir** | **Du vant** | Datamaskinen vant | Uavgjort |

Legg merke til at:

- Det blir **uavgjort** når begge har valgt det samme. Det er én enkel sjekk: `mittValg == datamaskin`.
- Det er nøyaktig **tre** måter du kan vinne på.
- **Alt annet** betyr at datamaskinen vant. Det trenger vi ikke sjekke, det blir `else` til slutt.

</details>

### To betingelser på én gang: `&&`

For å vinne må to ting være sant **samtidig**. For eksempel: du valgte stein, **og** datamaskinen valgte saks. «Og» skrives `&&` i JavaScript:

```js
if (mittValg == "stein" && datamaskin == "saks") {
    // Begge deler er sant: du vant!
}
```

### 🧪 Prøv selv

Utvid funksjonen `spill`, slik at den skriver ut hvem som vant. Bruk tabellen over. Du trenger én `if`, flere `else if` og én `else`.

<details>
<summary>💡 Hint: Hvordan ser if-ene ut?</summary>

```js
if (mittValg == datamaskin) {
    // uavgjort
} else if (mittValg == "stein" && datamaskin == "saks") {
    // du vant
} else if ( ... ) {
    // du vant
} else if ( ... ) {
    // du vant
} else {
    // datamaskinen vant
}
```

Det kan være lurt å lagre resultatet i en variabel, for eksempel `let resultat = "";`, og skrive alt ut på én gang til slutt.

</details>

<details>
<summary>✅ Vis løsning</summary>

**script.js**, bare funksjonen `spill` er endret:

```js
function spill(mittValg) {
    let datamaskin = datamaskinVelger();
    let resultat = "";

    // Sammenlign valgene og finn ut hvem som vant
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
```

Hele filen ligger i [steg-6/script.js](steg-6/script.js).

</details>

![Du valgte stein, datamaskinen valgte saks: du vant](skjermbilder/steg-6-vinn.png)

![Du valgte saks, datamaskinen valgte stein: datamaskinen vant](skjermbilder/steg-6-tap.png)

**Gratulerer, du har laget stein, saks, papir!** 🎉

> **Kortere med `||`:** De tre `else if`-ene for seier kan slås sammen til én. `||` betyr «eller», altså at *minst én* av dem må være sann:
>
> ```js
> } else if (mittValg == "stein" && datamaskin == "saks" ||
>            mittValg == "saks" && datamaskin == "papir" ||
>            mittValg == "papir" && datamaskin == "stein") {
>     resultat = "Du vant!";
> }
> ```
>
> Det er kortere, men ikke nødvendigvis lettere å lese. Velg den måten du forstår best.

---

## Videre på egen hånd

Prøv deg på noen av disse før du ser på den flashy versjonen. De er sortert fra lettest til vanskeligst.

1. **Farge på resultatet.** Gjør teksten grønn når du vinner og rød når du taper. Tips: `utskrift.style.color = "green";`
2. **Poengtavle.** Lag to variabler, `poengDeg` og `poengDatamaskin`. Øk den riktige når noen vinner, og skriv ut stillingen, for eksempel «Du 3 – 2 Datamaskinen».
3. **Vis datamaskinens valg som bilde.** Legg til en `<img id="datamaskinBilde">` i HTML-en. Fordi filene heter det samme som valgene, kan du skrive `datamaskinBilde.src = "bilder/" + datamaskin + ".svg";`.
4. **Avslutt spillet.** Den som først får 3 poeng, vinner. Skriv ut en vinnermelding, og la klikk slutte å virke etterpå.
5. **Stein, saks, papir, øgle, Spock.** En variant med fem valg. Hvor mange kombinasjoner blir det nå? Hva må du endre i `datamaskinVelger`?

---

## Bonus: Flashy versjon – best av 3, 5 eller 7

Her er det samme spillet, med litt mer stæsj. Du velger hvor lang kampen skal være. Hendene rister mens det telles «Stein ... saks ... papir!», og den som vinner hele kampen får en vinnerskjerm.

![Den flashy versjonen i bruk](skjermbilder/flashy.gif)

> **Se det live:** [Den flashy versjonen](https://www.hausnes.no/webutvikling/guider/javascript/stein-saks-papir/flashy/index.html). Koden ligger i [flashy-mappen](flashy/).

Hjertet i spillet er **akkurat det samme som i steg 6**: `datamaskinVelger()` og den samme sammenligningen med `if`, `else if` og `&&`. Alt det nye er bygget rundt.

**🧪 Prøv gjerne selv først.** Ta utgangspunkt i din egen kode fra steg 6, og bygg den ut én ting om gangen:

1. Poengtavle (oppgave 2 over)
2. Kampen er over når noen har vunnet mer enn halvparten av rundene
3. La spilleren velge antall runder
4. Pynt: animasjoner, farger og en vinnerskjerm

Under går vi gjennom de viktigste nye bitene.

### Tre «skjermer» på én side

Siden har tre deler: oppsett, selve spillet og sluttskjermen. Bare én av dem vises om gangen. Det styrer vi med HTML-attributtet `hidden`:

```html
<section id="oppsett"> ... </section>
<section id="spillet" hidden> ... </section>
<section id="slutt" hidden> ... </section>
```

I JavaScript kan vi skru `hidden` av og på:

```js
oppsett.hidden = true;   // skjul oppsettet
spillet.hidden = false;  // vis spillet
```

> **Obs!** Gir du et element `display: flex` i CSS, overstyrer det `hidden`. Derfor står denne regelen i CSS-filen: `[hidden] { display: none !important; }`

### Velg antall runder

![Oppsett: velg hvor lang kampen skal være](skjermbilder/flashy-oppsett.png)

```html
<select id="antallRunder">
    <option value="3">Best av 3</option>
    <option value="5">Best av 5</option>
    <option value="7">Best av 7</option>
</select>
```

`.value` gir oss verdien til det valgte alternativet. Den er alltid **tekst** (`"3"`), så vi gjør den om til et tall med `Number()`:

```js
antallRunder = Number(velgAntallRunder.value);
```

### Når er kampen over?

Best av 3 betyr at den som først vinner **2** runder, har vunnet. Best av 5: først til 3. Med andre ord: den som har vunnet **mer enn halvparten** av rundene, har vunnet kampen.

```js
if (poengDeg > antallRunder / 2 || poengDatamaskin > antallRunder / 2) {
    setTimeout(visSlutt, 1500); // Vent litt, så vi rekker å se siste runde
}
```

Best av 3 gir `3 / 2 = 1.5`, og 2 poeng er mer enn 1,5. Best av 5 gir 2,5, og da må man ha 3. Det virker for alle oddetall!

**Uavgjort teller ikke.** Da spiller vi bare en ny runde. Derfor kan en kamp «best av 3» godt vare i fem runder.

### «Stein ... saks ... papir!» med `setTimeout`

`setTimeout` kjører en funksjon **etter** et visst antall millisekunder (1000 ms = 1 sekund):

```js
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
```

Alle tre startes samtidig, men de venter ulikt lenge. Resultatet er at teksten bygges opp bit for bit, og resultatet vises etter 1,5 sekunder.

Mens vi venter, skal det ikke gå an å trykke på et nytt valg. Derfor har vi variabelen `venter`. Den er `true` mens hendene rister, og `spill()` avslutter med en gang hvis den er det:

```js
if (venter == true) {
    return; // Hopp ut av funksjonen, gjør ingenting
}
venter = true;
```

### Animasjoner med CSS-klasser

Alle animasjonene ligger i CSS. JavaScript gjør bare én ting: legger til og tar bort **klasser**.

```css
.hand.rist {
    animation: rist 0.5s ease-in-out 3; /* 3 ganger à 0,5 sekunder = 1,5 sekunder */
}

@keyframes rist {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-25px); }
}
```

```js
dinHand.classList.add("rist");     // start ristingen
dinHand.classList.remove("rist");  // stopp ristingen
```

På samme måte får hånden som vant klassen `vinner` (grønn ring), og teksten får klassen `seier`, `tap` eller `uavgjort` (farge og en liten sprett). Vil du lære mer om animasjoner, kan du lese [animasjonsguiden](../../html-og-css/animasjon/README.md).

### Et lite triks: navnet er id-en

Id-ene til bildene er `stein`, `saks` og `papir`. Filnavnene er `stein.svg`, `saks.svg` og `papir.svg`. Og `mittValg` er `"stein"`, `"saks"` eller `"papir"`. Fordi alt heter det samme, kan vi spare mye kode:

```js
// Marker bildet vi trykket på
document.getElementById(mittValg).classList.add("valgt");

// Vis riktig bilde i hånden
dinHandBilde.src = "bilder/" + mittValg + ".svg";
```

Uten dette trikset måtte vi hatt en `if` for hvert av de tre valgene, to steder. Lure navn gjør koden kortere!

### Hvem vant, som en funksjon

Sammenligningen fra steg 6 er flyttet til en egen funksjon. I stedet for å skrive ut tekst, **returnerer** den hvem som vant:

```js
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
```

Da kan resten av koden bestemme hva som skal skje: gi poeng, sette farger og legge til ✅, ❌ eller ➖ i historikken.

![Siste runde: du vant 2–1](skjermbilder/flashy-siste-runde.png)

![Sluttskjermen](skjermbilder/flashy-slutt.png)

### Noen blir uvel av bevegelse

Nederst i CSS-filen slår vi av animasjonene for dem som har bedt om det i innstillingene på maskinen sin:

```css
@media (prefers-reduced-motion: reduce) {
    .hand.rist { animation: none; }
    /* ... og de andre animasjonene */
}
```

Les mer om dette i [del 9 av animasjonsguiden](../../html-og-css/animasjon/README.md#9-gode-vaner).

---

## Hva har du lært?

| Begrep | Hvor |
|---|---|
| Midtstille med flexbox | Steg 1 |
| `getElementById`, `addEventListener` og `innerText` | Steg 2 |
| Variabler som husker noe mellom klikk | Steg 3 |
| `Math.random()`, `Math.floor()` og `return` | Steg 4 |
| Funksjoner med parameter | Steg 5 |
| `if`, `else if`, `else` og `&&` | Steg 6 |
| `setTimeout`, `classList`, `hidden` og `<select>` | Flashy versjon |

Og det viktigste: **steg 1 til 3 var nøyaktig det samme som du trenger for en kakeklikker.** Prøv [kakeklikker-guiden](../kakeklikker/README.md) hvis du ikke har gjort det ennå!

---

*Ikonene er fra [Lucide](https://lucide.dev) og brukes under [ISC-lisensen](https://lucide.dev/license).*
