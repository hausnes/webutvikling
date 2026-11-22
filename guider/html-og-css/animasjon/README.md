# Animasjon med CSS – gi siden liv

En knapp som løfter seg litt når du holder musen over den. En meny som glir inn fra siden. Kort som dukker opp mens du scroller. Små animasjoner som dette gjør en nettside hyggeligere å bruke, og de hjelper deg å forstå hva som skjer på siden.

Her er Kaffekroken fra [hamburgermeny-guiden](../hamburgermeny/README.md) og [ikon-guiden](../ikoner/README.md), nå med animasjoner. Det er samme HTML som før. Nesten alt det nye står i CSS-filen:

![Kaffekroken med animasjoner](skjermbilder/ferdig.gif)

> **Se det live:** [Kaffekroken med animasjoner](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/index.html) · [Animasjonslekeplassen](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/lekeplass.html), med alle de små eksemplene i guiden
>
> Åpne dem gjerne ved siden av guiden mens du leser. Høyreklikk og velg **Inspiser** for å se koden bak det som skjer.

Du trenger det du har lært fra før: selektorer og `:hover` fra [CSS-guiden](../guide%20-%20css.md#når-musen-holdes-over-hover), og gjerne `popover` fra [hamburgermeny-guiden](../hamburgermeny/README.md). Du trenger ikke JavaScript. Bare ett eksempel helt mot slutten bruker litt JavaScript, og det er valgfritt.

**Denne guiden er lang med vilje.** Du trenger ikke å gjøre alt. Les del 1 til 4 først, for der er det grunnleggende. Velg så det du synes passer til din egen nettside.

| Del | Hva du lærer | Vanskelighetsgrad |
|---|---|---|
| [1. Hvorfor animere?](#1-hvorfor-animere) | Når animasjon hjelper, og når den er i veien | ⭐ |
| [2. `transition`](#2-transition-myke-overganger) | Myke overganger på knapper og lenker | ⭐ |
| [3. `transform`](#3-transform-flytt-vri-og-skaler) | Flytt, vri og skaler elementer | ⭐ |
| [4. `@keyframes`](#4-keyframes-animasjoner-med-flere-steg) | Animasjoner med flere steg: intro, vrikk, laste-snurr | ⭐⭐ |
| [5. Åpne og lukke](#5-ting-som-åpnes-og-lukkes) | Menyen og spørsmål som glir opp | ⭐⭐⭐ |
| [6. Scroll](#6-animasjon-når-du-scroller) | Ting som dukker opp når du scroller | ⭐⭐ |
| [7. Mellom sider](#7-myke-overganger-mellom-sider) | Myk overgang når du klikker deg til en ny side | ⭐ |
| [8. Bare for moro skyld](#8-bare-for-moro-skyld) | Damp, hoppende ball, skrivemaskin og 3D-kort | ⭐⭐ |
| [9. Gode vaner](#9-gode-vaner) | Ytelse, varighet og hensyn til dem som blir uvel | ⭐ |

> **Tips:** Lagre og oppdater nettleseren etter hvert steg. Animasjoner må du *se*, ikke bare lese om.

---

## 1. Hvorfor animere?

Det er lett å tenke at animasjon bare er pynt. Men brukt riktig, gjør animasjon en side **lettere å forstå**:

| Animasjonen ... | Eksempel |
|---|---|
| **gir tilbakemelding**, slik at du vet at noe skjedde | Knappen trykkes ned når du klikker. Et felt rister når du har skrevet feil. |
| **viser hvor ting kommer fra** | Menyen glir inn fra høyre. Da skjønner du at den ligger «ved siden av» siden, og at den kan gli ut igjen. |
| **leder blikket** til det viktige | En liten kake vrikker på seg ved siden av en melding om bursdagstilbud. |
| **gjør ventetiden lettere** | En laste-snurr viser at siden jobber, og ikke har hengt seg. |
| **gir siden personlighet** | Damp som stiger fra kaffekoppen. Ikke nødvendig, men hyggelig. |

Men animasjon kan også gjøre siden **verre**:

- **Den kan være treg.** En meny som bruker ett sekund på å åpne seg, er irriterende den tredje gangen du åpner den.
- **Den kan ta fokus.** Ting som blinker og spretter hele tiden gjør det vanskelig å lese resten av siden.
- **Den kan gjøre folk uvel.** Noen blir svimle eller kvalme av store bevegelser på skjermen. Det skal vi ta hensyn til (se [del 9](#9-gode-vaner)).

**Tommelfingerregel:** En god animasjon er *kort*, den har en *grunn*, og du legger nesten ikke merke til den.

### Tre verktøy

I CSS er det tre måter å animere på. Vi går gjennom alle:

| Verktøy | Brukes når | Eksempel |
|---|---|---|
| `transition` | Noe skal gå **mykt fra A til B** når noe endrer seg (hover, klikk, åpen/lukket) | Knappen skifter farge |
| `@keyframes` og `animation` | Noe skal bevege seg i **flere steg**, eller av seg selv | Laste-snurr, intro når siden lastes |
| Scroll- og side-animasjoner | Animasjonen skal styres av **scrollingen**, eller skje **mellom to sider** | Kort som dukker opp, myk overgang til ny side |

---

## 2. `transition`: myke overganger

### Uten og med `transition`

Du har sikkert laget en knapp som skifter farge med `:hover`. Fargen skifter med en gang, som et lysbryter-klikk. Legg til **én linje**, så går det mykt:

```css
.knapp {
    background-color: #c4621b;
    transition: background-color 0.2s;   /* ny linje */
}

.knapp:hover {
    background-color: #a14f14;
}
```

`transition: background-color 0.2s` betyr: «Når `background-color` endrer seg, skal det ta 0,2 sekunder.»

### Gjør knappen levende

Én egenskap er fint, men en god knapp reagerer litt mer. På Kaffekroken løfter knappen seg når musen er over den, og den trykkes ned når du klikker:

```css
.knapp {
    transition: background-color 0.2s, translate 0.2s, box-shadow 0.2s;
}

.knapp:hover,
.knapp:focus-visible {
    background-color: #a14f14;
    translate: 0 -2px;                /* knappen løfter seg litt */
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
}

.knapp:active {
    translate: 0 0;                   /* ... og trykkes ned når du klikker */
    box-shadow: none;
}
```

![Knappen og kortene reagerer på musen](skjermbilder/knapp.gif)

Legg merke til:

- **Flere egenskaper skilles med komma.** Hver av dem kan ha sin egen tid.
- **`translate: 0 -2px`** flytter knappen 2 piksler opp. Vi går nærmere inn på `translate` i [del 3](#3-transform-flytt-vri-og-skaler). Skyggen under gjør at det ser ut som knappen faktisk løfter seg fra siden.
- **`:focus-visible`** er når du har kommet til knappen med **Tab**-tasten. De som bruker tastatur, skal også se at knappen er valgt. Gjør det til en vane å skrive `:focus-visible` sammen med `:hover`.
- **`:active`** er mens museknappen holdes nede. Den lille «trykk ned»-effekten gjør at du *føler* at du klikket.

> **Vanlig feil: `transition` på `:hover`**
>
> Skriver du `transition` inni `.knapp:hover`, gjelder den bare *mens* musen er over knappen. Da går det mykt den ene veien, men fargen hopper tilbake med en gang når du flytter musen bort.
>
> Huskeregel: **`transition` skal stå på elementet slik det er til vanlig**, ikke på `:hover`.

### De fire delene av en `transition`

```css
transition: background-color 0.3s ease-out 0.1s;
/*          egenskap         tid  fart     forsinkelse */
```

| Del | Hva den betyr | Vanlige verdier |
|---|---|---|
| **Egenskap** | Hva skal endre seg mykt? | `background-color`, `color`, `translate`, `opacity`, `box-shadow` ... |
| **Tid** | Hvor lang tid skal det ta? | `0.2s` (sekunder) eller `200ms` (millisekunder). |
| **Fart** (*timing-funksjon*) | Hvordan fordeles farten underveis? | `ease` (standard), `ease-out`, `ease-in`, `linear` |
| **Forsinkelse** | Hvor lenge skal det vente før det starter? | Som regel ingenting. Vi bruker det i [del 5](#lenkene-kommer-inn-én-etter-én). |

Bare egenskap og tid må være med.

### Fart: `ease`, `ease-in`, `ease-out` og de andre

Ingenting i virkeligheten starter og stopper brått. En bil akselererer og bremser. Timing-funksjonen bestemmer hvordan farten fordeles. Her bruker alle ballene **like lang tid**:

![Kappløp mellom timing-funksjoner](skjermbilder/kapplop.gif)

[Se kappløpet live](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/lekeplass.html#timing)

| Timing | Slik oppfører den seg | Passer til |
|---|---|---|
| `linear` | Samme fart hele veien. Virker litt «maskinaktig». | Ting som går rundt og rundt, som en laste-snurr |
| `ease` | Rask start, myk slutt. Standard hvis du ikke skriver noe. | Det meste |
| `ease-out` | Kommer fort, og bremser mykt inn. | Ting som **kommer inn** på skjermen, og hover-effekter |
| `ease-in` | Starter rolig, og blir raskere. | Ting som **forsvinner** ut av skjermen |
| `ease-in-out` | Rolig start og rolig slutt. | Ting som flytter seg fra ett sted til et annet |
| `cubic-bezier(...)` | Din egen kurve. Kan til og med «sprette» forbi målet og tilbake. | Leken stil, med måte |

Du trenger ikke å skrive tallene i `cubic-bezier` selv. I utviklerverktøyene (**F12**) er det et lite kurve-ikon ved siden av alle timing-funksjoner. Klikk på det, så kan du dra i kurven og prøve deg fram. Siden [easings.net](https://easings.net) har også mange ferdige kurver du kan kopiere.

### Hva kan animeres?

Nesten alt som har en **verdi i mellom**: farger, størrelser, avstander, skygger, gjennomsiktighet (`opacity`) og flytting (`translate`, `rotate`, `scale`). Fra rød til blå finnes det mange farger i mellom, og fra `0px` til `10px` finnes det mange tall i mellom.

Det som **ikke** kan animeres, er ting som bare har «av» eller «på», som `font-family` eller `display: none`. Det finnes ingen skrifttype som er halvveis mellom Arial og Georgia. (`display` *kan* faktisk animeres med et triks. Det ser du i [del 5](#5-ting-som-åpnes-og-lukkes).)

> **Hva med `transition: all`?** Du vil se `transition: all 0.3s` mange steder på nettet. Det animerer *alt* som endrer seg, også ting du ikke hadde tenkt å animere. Det kan gi rare overraskelser, og det er tyngre for nettleseren. Skriv heller opp de egenskapene du faktisk vil animere.

---

## 3. `transform`: flytt, vri og skaler

Du har allerede sett `translate`. Det er en av tre egenskaper som flytter, vrir eller skalerer et element:

| Egenskap | Hva den gjør | Eksempel |
|---|---|---|
| `translate` | **Flytter** elementet bortover og nedover | `translate: 20px -10px;` (20 px til høyre, 10 px opp) |
| `rotate` | **Vrir** elementet | `rotate: 45deg;` (45 grader med klokka) |
| `scale` | **Skalerer** elementet, altså gjør det større eller mindre | `scale: 1.2;` (20 % større), `scale: 0.5;` (halvparten så stort) |

![translate, rotate og scale](skjermbilder/transform.gif)

[Prøv selv på lekeplassen](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/lekeplass.html#transform)

### Hvorfor ikke bare endre `margin`, `width` eller `top`?

Du kan flytte en knapp med `margin-top: -2px` også. Men da flytter du **alt som kommer etter den** også, fordi siden må regne ut plasseringen på nytt. Med `translate` lever elementet sitt eget liv: Det flyttes «oppå» siden, og resten av siden merker ingenting.

Det samme gjelder `scale`: Et kort som blir 10 % større med `scale: 1.1`, dytter ikke de andre kortene til side. Det gjør det hvis du endrer `width`.

Og så er det **mye lettere for nettleseren**. `translate`, `rotate`, `scale` og `opacity` kan maskinen animere uten å regne ut hele siden på nytt, så animasjonen blir jevn, også på en gammel mobil. Mer om det i [del 9](#9-gode-vaner).

### Kortene løfter seg

På Kaffekroken løfter kortene seg når musen er over dem, og ikonet vipper litt:

```css
.kort {
    transition: translate 0.2s ease-out, box-shadow 0.2s ease-out;
}

.kort:hover {
    translate: 0 -6px;
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.15);   /* større, mykere skygge */
}

.kort .ikon {
    transition: rotate 0.3s, scale 0.3s;
}

.kort:hover .ikon {
    rotate: -10deg;
    scale: 1.1;
}
```

`.kort:hover .ikon` betyr «ikonet inni et kort som musen er over». Musen trenger altså ikke å være over selve ikonet.

### Hvor er hengslet? `transform-origin`

Når noe vris eller skaleres, skjer det rundt **midten** av elementet. Det kan du endre med `transform-origin`. Tenk på det som hvor hengslet sitter på en dør:

```css
.logo .ikon {
    transform-origin: bottom center;  /* vipp rundt bunnen av koppen */
}
```

Nederst i GIF-en over ser du tre bokser som vris like mye. Den eneste forskjellen er `transform-origin`.

> **Du vil også se `transform: translateX(...)`.** Før 2022 skrev alle `transform: translateX(20px) rotate(45deg) scale(1.2)`, alt på én linje. Det virker fortsatt, og du vil se det i mange eksempler på nettet. `translate`, `rotate` og `scale` hver for seg er nyere, og lettere å lese og å animere hver for seg. Det er dem vi bruker her.

---

## 4. `@keyframes`: animasjoner med flere steg

En `transition` går fra A til B, og trenger at noe *endrer seg*, som `:hover`. Men hva om noe skal bevege seg av seg selv, med en gang siden lastes? Eller gå gjennom flere steg, som å vri seg fram og tilbake? Da bruker vi `@keyframes`.

Det er to deler:

1. **`@keyframes`** beskriver *hva* som skal skje, steg for steg. Den får et navn som du finner på selv.
2. **`animation`** sier *hvilket* element som skal animeres, og hvor lenge.

### Teksten glir inn når siden lastes

```css
@keyframes inn-nedenfra {
    from {
        opacity: 0;                   /* usynlig ... */
        translate: 0 20px;            /* ... og litt for langt ned */
    }
    to {
        opacity: 1;
        translate: 0 0;               /* på plass */
    }
}

.hero h1 {
    animation: inn-nedenfra 0.6s ease-out;
}
```

`from` er starten, og `to` er slutten. Overskriften starter usynlig og litt for langt ned, og glir på plass i løpet av 0,6 sekunder.

Det blir enda finere hvis overskriften, teksten og knappen kommer **etter hverandre**. Det gjør vi med en forsinkelse (`animation-delay`):

```css
.hero h1,
.hero p,
.hero .knapp {
    animation: inn-nedenfra 0.6s ease-out backwards;
}

.hero p {
    animation-delay: 0.15s;
}

.hero .knapp {
    animation-delay: 0.3s;
}
```

![Teksten glir inn, og kaken vrikker](skjermbilder/intro.gif)

**Hva er `backwards`?** Uten det ser du knappen et lite øyeblikk, før den forsvinner og glir inn. Det er fordi den venter i 0,3 sekunder før animasjonen starter, og *mens* den venter, ser den ut som vanlig. `backwards` betyr «bruk det første steget (`from`) mens du venter».

### Alle delene av `animation`

```css
animation: vrikk 0.6s ease-in-out 1s 3;
/*         navn  tid  fart        forsinkelse  antall ganger */
```

| Egenskap | Hva den betyr | Eksempel |
|---|---|---|
| `animation-name` | Navnet på `@keyframes` | `vrikk` |
| `animation-duration` | Hvor lang tid **én runde** tar | `0.6s` |
| `animation-timing-function` | Fart, akkurat som for `transition` | `ease-in-out` |
| `animation-delay` | Hvor lenge den skal vente før den starter | `1s` |
| `animation-iteration-count` | Hvor mange ganger den skal gå | `3`, eller `infinite` (uendelig) |
| `animation-direction` | Hvilken vei den skal gå | `alternate` (fram, så tilbake, så fram ...) |
| `animation-fill-mode` | Hvordan den ser ut før start og etter slutt | `backwards`, `forwards` eller `both` |

Du kan skrive alt på én linje, slik som over. Nettleseren skjønner hva som er hva. Det første tallet med `s` er alltid tiden, og det andre er forsinkelsen.

### Kaken vrikker: bruk prosent for flere steg

I stedet for `from` og `to` kan du bruke prosent. `0%` er starten, `100%` er slutten, og du kan ha så mange steg du vil i mellom:

```css
@keyframes vrikk {
    0%, 100% {
        rotate: 0deg;
    }
    25% {
        rotate: -15deg;
    }
    75% {
        rotate: 15deg;
    }
}

.nyhet span {
    display: inline-block;            /* transform virker ikke på inline-elementer */
    animation: vrikk 0.6s ease-in-out 1s 3;
}
```

Kaken venter i ett sekund, og vrikker seg tre ganger. Så står den stille. Det er nok til at du legger merke til meldingen, uten at den forstyrrer etterpå.

> **Vanlig feil: Ingenting skjer med `<span>`**
>
> `rotate`, `scale` og `translate` virker ikke på *inline*-elementer som `<span>`, `<a>` og `<strong>`. Gi dem `display: inline-block`, så virker det.

> **Hvorfor ikke `infinite`?** En kake som vrikker for alltid, blir fort irriterende, og den trekker blikket bort fra alt annet på siden. Det er også en regel om dette i kravene til universell utforming: Ting som beveger seg i mer enn fem sekunder, skal kunne stoppes. Bruk `infinite` på ting som *skal* gå hele tiden, som en laste-snurr.

### Laste-snurr og prikker

En laste-snurr er et klassisk eksempel på en animasjon som skal gå `infinite`. Det er en rund ramme der bare én av fire sider har farge, og som snurrer rundt:

```css
.snurr {
    width: 48px;
    height: 48px;
    border: 6px solid #f6e3cc;
    border-top-color: #c4621b;        /* bare én fjerdedel har farge */
    border-radius: 50%;
    animation: snurr 0.8s linear infinite;
}

@keyframes snurr {
    to {
        rotate: 360deg;
    }
}
```

Legg merke til at vi bare har `to`. Da starter animasjonen fra slik elementet ser ut til vanlig, altså `rotate: 0deg`. Og her bruker vi `linear`, for en snurr skal ikke bremse opp for hver runde.

De tre hoppende prikkene bruker én og samme animasjon, men med ulik forsinkelse:

```css
.prikker span {
    animation: hopp 0.5s ease-in-out infinite alternate;
}

.prikker span:nth-child(2) {
    animation-delay: 0.15s;
}

.prikker span:nth-child(3) {
    animation-delay: 0.3s;
}

@keyframes hopp {
    to {
        translate: 0 -12px;
    }
}
```

![Laste-snurr og hoppende prikker](skjermbilder/laster.gif)

`alternate` betyr at animasjonen går fram og så tilbake, så prikken hopper opp og lander igjen.

> **Husk skjermleseren:** En snurr sier ingenting til en som ikke ser den. Gi den `role="status"` og `aria-label="Laster"`, så leser skjermleseren opp at noe laster:
>
> ```html
> <div class="snurr" role="status" aria-label="Laster"></div>
> ```

### Feltet rister når noe er feil

Her er en animasjon som virkelig gir tilbakemelding. Skriv noe som ikke er en e-postadresse, og klikk utenfor feltet:

![Feltet rister ved feil](skjermbilder/rist.gif)

```css
input:user-invalid {
    border-color: #c0392b;
    background-color: #fdecea;
    animation: rist 0.4s ease-in-out;
}

@keyframes rist {
    0%, 100% {
        translate: 0 0;
    }
    20%, 60% {
        translate: -8px 0;
    }
    40%, 80% {
        translate: 8px 0;
    }
}
```

`:user-invalid` er en pseudoklasse som slår til når brukeren har skrevet noe som ikke er gyldig, og er ferdig med feltet. HTML-en er et helt vanlig felt med `type="email"` og `required`. Animasjonen starter av seg selv **i det øyeblikket** feltet blir ugyldig.

### Lik-knapp som popper

```css
.lik input:checked + span {
    color: #d6336c;
    animation: pop 0.4s ease-out;
}

@keyframes pop {
    50% {
        scale: 1.6;
    }
}
```

![Lik-knapp](skjermbilder/lik.gif)

Her har vi bare ett steg: `50%`. Start og slutt er som elementet ser ut til vanlig (`scale: 1`), så hjertet vokser og krymper tilbake. Bak hjertet ligger en vanlig `<input type="checkbox">`, så knappen virker med tastaturet også. Se hele koden i [lekeplass.html](lekeplass.html) og [lekeplass.css](lekeplass.css).

---

## 5. Ting som åpnes og lukkes

Det er særlig nyttig å animere ting som dukker opp og forsvinner. Hvis en meny bare plutselig er der, må du bruke et lite øyeblikk på å skjønne hva som skjedde. Glir den inn fra siden, skjønner du det med en gang.

Men dette har lenge vært vanskelig. Ting som er skjult, har `display: none`, og `display` har bare «av» og «på». Nå finnes det to nye verktøy som løser det. Begge virker i alle de store nettleserne siden 2024.

### Menyen glir inn

I [hamburgermeny-guiden, steg 7](../hamburgermeny/README.md#steg-7-la-menyen-gli-inn-fra-høyre) fikk menyen en animasjon. Nå som du kjenner `transition` og `translate`, kan vi se nærmere på hvordan den virker:

```css
#meny {
    transition: translate 0.3s, display 0.3s allow-discrete, overlay 0.3s allow-discrete;
    translate: 100% 0;                /* lukket: utenfor skjermen til høyre */
}

#meny:popover-open {
    translate: 0 0;                   /* åpen: på plass */
}

@starting-style {
    #meny:popover-open {
        translate: 100% 0;            /* hvor den skal starte når den åpnes */
    }
}
```

| Kode | Hvorfor |
|---|---|
| `translate: 100% 0` | Flytter menyen 100 % av **sin egen bredde** mot høyre, altså akkurat ut av skjermen. |
| `@starting-style` | Når menyen åpnes, gikk den fra `display: none` til `display: flex`. Den var altså ikke på skjermen et øyeblikk før, og da vet ikke nettleseren hvor den skal gli *fra*. `@starting-style` sier: «Lat som du startet her.» |
| `display 0.3s allow-discrete` | Når menyen lukkes, får den `display: none` med en gang, og forsvinner før den har fått gli ut. Dette sier «vent med `display` til slutten av animasjonen». |
| `overlay 0.3s allow-discrete` | Det samme, men for det egne laget popoveren ligger i, over resten av siden. |

Det er mye nytt på én gang. Men du trenger ikke huske det utenat. Det er en oppskrift: **Kopier de tre reglene, og bytt ut `translate` med det du vil animere.**

### Bakgrunnen tones inn

Den mørke bakgrunnen (`::backdrop`) kan animeres på samme måte, så den ikke bare blir mørk med et smell:

```css
#meny::backdrop {
    background-color: rgba(0, 0, 0, 0);       /* gjennomsiktig */
    transition: background-color 0.3s, display 0.3s allow-discrete, overlay 0.3s allow-discrete;
}

#meny:popover-open::backdrop {
    background-color: rgba(0, 0, 0, 0.5);     /* halvveis mørk */
}

@starting-style {
    #meny:popover-open::backdrop {
        background-color: rgba(0, 0, 0, 0);
    }
}
```

Samme oppskrift: vanlig, åpen, og `@starting-style`.

### Lenkene kommer inn én etter én

Til slutt en liten detalj som gjør menyen *levende*: Lenkene glir inn én etter én, litt etter menyen.

![Menyen på mobil](skjermbilder/meny.gif)

```css
#meny a {
    transition:
        opacity 0.3s var(--forsinkelse, 0s),
        translate 0.3s var(--forsinkelse, 0s),
        background-color 0.2s;
}

@starting-style {
    #meny:popover-open a {
        opacity: 0;
        translate: 30px 0;
    }
}

#meny a:nth-of-type(1) { --forsinkelse: 0.10s; }
#meny a:nth-of-type(2) { --forsinkelse: 0.15s; }
#meny a:nth-of-type(3) { --forsinkelse: 0.20s; }
#meny a:nth-of-type(4) { --forsinkelse: 0.25s; }
#meny a:nth-of-type(5) { --forsinkelse: 0.30s; }
```

Her er det to nye ting:

- **`--forsinkelse` er en CSS-variabel.** Du kan finne på egne egenskaper som starter med `--`, og bruke dem med `var()`. Her får hver lenke sin egen forsinkelse. `var(--forsinkelse, 0s)` betyr «bruk `--forsinkelse`, eller `0s` hvis den ikke finnes».
- **Hvorfor ikke bare `transition-delay`?** Da ville hover-fargen (`background-color`) også blitt forsinket, og den skal komme med en gang. Med variabelen får bare `opacity` og `translate` forsinkelse.

### Spørsmål som åpnes: `<details>`

`<details>` og `<summary>` lager en boks du kan åpne og lukke, uten JavaScript. Det passer perfekt til ofte stilte spørsmål:

```html
<details class="faq">
    <summary>Kan jeg sitte her og gjøre lekser?</summary>
    <p>Så klart! Vi har gratis wifi og stikkontakter ved vinduet. ...</p>
</details>
```

Vi bytter ut den vanlige trekanten med et `+` som vris til et `×` når spørsmålet er åpent:

```css
.faq summary {
    display: flex;
    justify-content: space-between;   /* spørsmål til venstre, + til høyre */
    list-style: none;                 /* fjern trekanten */
}

.faq summary::after {
    content: "+";
    transition: rotate 0.3s;
}

.faq[open] summary::after {
    rotate: 45deg;                    /* + vridd 45 grader blir × */
}
```

`[open]` er en attributt-selektor. Nettleseren setter attributtet `open` på `<details>` når den er åpen, og fjerner det når den lukkes.

![Spørsmål som åpnes](skjermbilder/faq.gif)

**Bonus: Svaret glir ned.** Det er overraskende vanskelig å animere noe fra `height: 0` til `height: auto`, fordi nettleseren ikke vet hvor høy `auto` er før den har regnet det ut. Med to helt nye ting i CSS går det:

```css
:root {
    interpolate-size: allow-keywords; /* gjør det mulig å animere til height: auto */
}

.faq::details-content {
    height: 0;
    overflow: hidden;
    transition: height 0.3s, content-visibility 0.3s allow-discrete;
}

.faq[open]::details-content {
    height: auto;
}
```

`::details-content` er alt inni `<details>` bortsett fra `<summary>`. Dette virker foreløpig **bare i Chrome og Edge**. I andre nettlesere åpnes svaret bare uten animasjon, og det er helt greit. Siden virker like godt.

---

## 6. Animasjon når du scroller

### Myk scrolling til lenker på siden

Knappen «Se hva vi serverer» lenker til `#serverer` lenger ned på siden. Til vanlig hopper siden dit med en gang. Med én linje glir den dit:

```css
@media (prefers-reduced-motion: no-preference) {
    html {
        scroll-behavior: smooth;
    }
}
```

`@media (prefers-reduced-motion: no-preference)` betyr «bare hvis brukeren ikke har bedt om mindre bevegelse». Det forklarer vi i [del 9](#mindre-bevegelse-for-dem-som-vil-ha-det).

### Ting som dukker opp når du scroller

Du har sikkert sett nettsider der ting dukker opp mens du scroller nedover. Før trengte man JavaScript til dette. Nå kan CSS gjøre det:

```css
@keyframes dukk-opp {
    from {
        opacity: 0;
        scale: 0.8;
    }
}

.dukk-opp {
    animation: dukk-opp linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 30%;
}
```

Gi en klasse `dukk-opp` til det du vil skal dukke opp. På Kaffekroken er det kortene og spørsmålene:

```html
<article class="kort dukk-opp">
```

![Kort som dukker opp når du scroller](skjermbilder/ferdig.gif)

| Kode | Hva den gjør |
|---|---|
| `animation-timeline: view()` | Animasjonen styres ikke av **tid**, men av hvor elementet er **på skjermen**. Scroller du sakte, går animasjonen sakte. Scroller du tilbake, går den baklengs. |
| `animation-range: entry 0% cover 30%` | Animasjonen starter når elementet så vidt kommer inn nederst på skjermen (`entry 0%`), og er ferdig når det har kommet et stykke opp (`cover 30%`). |
| `both` | Elementet er usynlig før animasjonen har startet, og blir stående synlig etterpå. |

Legg merke til at `@keyframes` bare har `from`. Slutten er slik kortet ser ut til vanlig, så den trenger vi ikke skrive.

> **Hvorfor `scale` og ikke `translate`?** Kortene bruker allerede `translate` til å løfte seg på hover. **En animasjon vinner alltid over vanlige regler**, så hvis `dukk-opp` brukte `translate` også, ville kortene sluttet å løfte seg. Derfor bruker vi `scale` her. Det er lurt å huske på hvis en hover-effekt plutselig slutter å virke.

### Ikke alle nettlesere kan det ennå

Scroll-animasjoner virker i Chrome, Edge og Safari, men **ikke i Firefox** når dette skrives (sjekk [caniuse.com](https://caniuse.com/mdn-css_properties_animation-timeline_view)). Firefox skjønner `animation`, men ikke `animation-timeline`. Da kjører den animasjonen på vanlig måte, styrt av tid i stedet for scrolling, og det kan gi rare resultater. Linjen øverst på siden, som du ser lenger ned, ville for eksempel vært full bredde hele tiden.

Derfor pakker vi det inn i `@supports`. Det betyr «bare hvis nettleseren skjønner dette»:

```css
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .dukk-opp {
            animation: dukk-opp linear both;
            animation-timeline: view();
            animation-range: entry 0% cover 30%;
        }
    }
}
```

I Firefox er kortene bare der, helt vanlig. Siden virker like godt, den er bare litt mindre fancy. Det kalles **progressive enhancement**: Siden virker for alle, og de med nyere nettlesere får litt ekstra.

> **Vanlig feil: `animation-timeline` før `animation`.** `animation` er en samleegenskap, som nullstiller alle `animation-...`-egenskapene, også `animation-timeline`. Skriver du `animation-timeline` *over* `animation`, blir den overskrevet. Den må stå **etter**.

### Linje som viser hvor langt du har lest

Øverst på Kaffekroken er det en tynn oransje linje som vokser når du scroller nedover. Du ser den i GIF-en øverst på siden. Den er nyttig på lange sider, som artikler og guider:

```html
<div class="fremdrift" aria-hidden="true"></div>
```

```css
.fremdrift {
    position: fixed;                  /* alltid øverst i vinduet */
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background-color: #c4621b;
    scale: 0 1;                       /* 0 % bred til å begynne med */
    transform-origin: left;           /* voks fra venstre */
}

@keyframes fyll {
    to {
        scale: 1 1;                   /* 100 % bred */
    }
}

@supports (animation-timeline: scroll()) {
    .fremdrift {
        animation: fyll linear both;
        animation-timeline: scroll(); /* scrollingen av hele siden styrer animasjonen */
    }
}
```

- `scale: 0 1` betyr «0 ganger så bred, og 1 gang så høy». Linjen er altså usynlig til å begynne med.
- `scroll()` betyr at animasjonen følger scrollingen av hele siden. Øverst er den 0 % ferdig, og helt nederst er den 100 % ferdig.
- I Firefox blir linjen stående usynlig, så der skjer det ingenting galt.

---

## 7. Myke overganger mellom sider

Når du klikker på en lenke til en annen side, blinker skjermen: Den gamle siden forsvinner, og den nye tegnes opp. Med **View Transitions** tones den gamle siden mykt over til den nye. Og det er bare **tre linjer** CSS:

```css
@view-transition {
    navigation: auto;
}
```

Legg det i CSS-filen som brukes av **alle sidene** dine. Det er alt! Klikk deg mellom «Hjem» og «Om oss» på [Kaffekroken](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/index.html):

![Myk overgang mellom sidene](skjermbilder/sidebytte.gif)

### Toppen står stille

Toppen med logo og meny er lik på begge sidene, så det er litt dumt at den også tones over. Gi den et navn med `view-transition-name`, så forstår nettleseren at det er «samme ting» på begge sidene, og lar den stå i ro:

```css
header {
    view-transition-name: topp;       /* navnet finner du på selv */
}
```

Navnet må være **unikt** på siden: Bare ett element kan hete `topp`.

### Dette må du vite

- **Det virker bare mellom sider på samme nettsted.** Det er nettopp det du lager: flere HTML-filer som lenker til hverandre.
- **Det virker ikke når du åpner filen direkte** (`file:///C:/...` i adressefeltet). Bruk **Live Server** i VS Code, eller publiser siden på GitHub Pages.
- **Det virker i Chrome, Edge og Safari**, men ikke i Firefox når dette skrives. I Firefox bytter siden bare som før.
- Vi legger det inn i `@media (prefers-reduced-motion: no-preference)`, så de som har bedt om mindre bevegelse, slipper:

```css
@media (prefers-reduced-motion: no-preference) {
    @view-transition {
        navigation: auto;
    }
}
```

---

## 8. Bare for moro skyld

Ikke alt trenger en god grunn. Litt lek gjør at siden føles som *din*. Her er noen ideer du kan låne. Bruk dem med måte: **én** artig detalj på en side er sjarmerende, mens fem er slitsomt.

### Damp fra koppen

![Damp som stiger fra koppen](skjermbilder/damp.gif)

Husker du fra [ikon-guiden](../ikoner/README.md) at SVG er *tekst*? Det betyr at du kan skrive CSS **inni** en SVG-fil, og den fungerer selv om bildet vises med en vanlig `<img>`. Åpne [bilder/hero.svg](bilder/hero.svg) i VS Code. Dampen er tre streker som har fått `class="damp"`:

```html
<path class="damp" d="M700 170 Q680 140 ..." />
<path class="damp damp-2" d="M760 170 Q740 140 ..." />
<path class="damp damp-3" d="M820 170 Q800 140 ..." />
```

Øverst i SVG-filen er det en `<style>`-tagg med vanlig CSS:

```css
.damp {
    animation: damp 3s ease-in-out infinite;
}

.damp-2 {
    animation-delay: 1s;
}

.damp-3 {
    animation-delay: 2s;
}

@keyframes damp {
    0% {
        translate: 0 20px;
        opacity: 0;
    }
    30% {
        opacity: 0.8;
    }
    100% {
        translate: 0 -40px;
        opacity: 0;
    }
}
```

Hver dampstripe stiger opp og forsvinner, og fordi de starter med ett sekunds mellomrom, kommer det hele tiden ny damp. Dette er en av få ganger `infinite` er greit: Bevegelsen er rolig, og den er en del av bildet.

### Koppen i logoen vrikker

![Logoen vrikker](skjermbilder/logo.gif)

Her gjenbruker vi `vrikk` fra kaken i del 4. Én `@keyframes` kan brukes på så mange elementer du vil:

```css
.logo .ikon {
    transform-origin: bottom center;  /* vipp rundt bunnen av koppen */
}

.logo:hover .ikon {
    animation: vrikk 0.5s ease-in-out;
}
```

Animasjonen starter når musen kommer over logoen, og når musen går bort og kommer tilbake, starter den på nytt.

### Hoppende ball

![Hoppende ball](skjermbilder/sprett.gif)

Dette er en klassisk øvelse for animatører. Ballen faller fortere og fortere (`ease-in`), klemmes flat mot bakken, og bremser opp på vei opp igjen (`ease-out`). Det at ballen klemmes og strekkes, kalles **squash and stretch**, og det er det som gjør at den virker myk og levende:

```css
@keyframes sprett {
    0%, 100% {
        translate: 0 -150px;
        scale: 1 1;
        animation-timing-function: ease-in;     /* faller fortere og fortere */
    }
    45% {
        translate: 0 0;
        scale: 0.9 1.1;                         /* strekkes litt i fart */
        animation-timing-function: linear;
    }
    55% {
        translate: 0 0;
        scale: 1.3 0.7;                         /* klemmes flat mot bakken */
        animation-timing-function: ease-out;    /* bremser opp på vei opp */
    }
    65% {
        scale: 1 1;
    }
}
```

Legg merke til at `animation-timing-function` kan stå **inni** et steg. Da gjelder den bare fra det steget til det neste. `scale: 1.3 0.7` betyr 1,3 ganger så bred og 0,7 ganger så høy. Skyggen under ballen har sin egen animasjon, som du finner i [lekeplass.css](lekeplass.css).

### Skrivemaskin

![Skrivemaskin](skjermbilder/skrivemaskin.gif)

```css
.skrivemaskin {
    width: 26ch;                      /* 26 tegn bred: like lang som teksten */
    font-family: "Courier New", monospace;
    white-space: nowrap;              /* ikke del teksten på flere linjer */
    overflow: hidden;                 /* skjul det som ikke er «skrevet» ennå */
    border-right: 3px solid;          /* markøren */
    animation:
        skriv 5s steps(26) infinite,
        blink 0.7s step-end infinite;
}

@keyframes skriv {
    0% {
        width: 0;
    }
    50%, 100% {
        width: 26ch;
    }
}

@keyframes blink {
    50% {
        border-color: transparent;
    }
}
```

Trikset er tre ting som virker sammen:

- **`ch`** er en enhet som er like bred som tegnet «0». I en `monospace`-skrift er alle tegn like brede, så `26ch` er nøyaktig 26 tegn. «Velkommen til Kaffekroken!» er 26 tegn, mellomrom og utropstegn medregnet.
- **`steps(26)`** er en timing-funksjon som hopper i 26 hakk, i stedet for å gli. Da kommer ett og ett tegn til syne, som om noen skriver.
- **To animasjoner på én gang**, skilt med komma: én som skriver, og én som får markøren til å blinke.

Her animerer vi `width`, som vi egentlig skulle unngå (se [del 9](#9-gode-vaner)). Det går fint her, fordi det er ett lite element. Teksten ligger i HTML-en hele tiden, så skjermlesere leser den helt vanlig.

### 3D-kort som følger musen (med litt JavaScript)

![3D-kort som følger musen](skjermbilder/tilt.gif)

[Prøv det live](https://www.hausnes.no/webutvikling/guider/html-og-css/animasjon/lekeplass.html#tilt). Det er mye morsommere å styre selv!

Dette er det eneste eksempelet som bruker JavaScript. JavaScript gjør bare én ting: Den finner ut hvor musen er over kortet, og sender det over til CSS som to variabler, `--x` og `--y`. De går fra `-0.5` (venstre/øverst) til `0.5` (høyre/nederst). Alt det andre gjør CSS.

```js
const kort = document.querySelector(".tilt-kort");

kort.addEventListener("mousemove", (e) => {
    const boks = kort.getBoundingClientRect();
    kort.style.setProperty("--x", (e.clientX - boks.left) / boks.width - 0.5);
    kort.style.setProperty("--y", (e.clientY - boks.top) / boks.height - 0.5);
});

kort.addEventListener("mouseleave", () => {
    kort.style.setProperty("--x", 0);
    kort.style.setProperty("--y", 0);
});
```

```css
.tilt-scene {
    perspective: 800px;               /* hvor langt unna «kameraet» står */
}

.tilt-kort {
    transform:
        rotateX(calc(var(--y, 0) * -25deg))
        rotateY(calc(var(--x, 0) * 25deg));
    transition: transform 0.15s ease-out;
}
```

- **`perspective`** står på *forelderen*, og gir 3D-dybde. Uten den ser det bare ut som kortet blir smalere. Lavere tall gir kraftigere 3D.
- **`rotateX` og `rotateY`** vrir kortet rundt den liggende og den stående aksen, som en dør eller en luke. Her bruker vi `transform`, for `rotate` alene kan bare vri rundt én akse om gangen.
- **`calc(var(--x, 0) * 25deg)`** gjør om et tall fra JavaScript til grader. Er musen helt til høyre (`0.5`), blir det `12.5deg`.
- **Lysrefleksen** er en `radial-gradient` som også bruker `--x` og `--y`. Se [lekeplass.css](lekeplass.css).

Dette er et fint eksempel på hvordan JavaScript og CSS kan jobbe sammen: **JavaScript regner, CSS tegner og animerer.**

---

## 9. Gode vaner

### Animer `translate`, `rotate`, `scale` og `opacity`

Når nettleseren tegner en side, gjør den det i tre trinn:

1. **Layout:** Den regner ut hvor stort alt er, og hvor det skal stå.
2. **Paint:** Den fargelegger alt.
3. **Composite:** Den setter lagene sammen til det du ser.

Animerer du `width`, `height`, `margin`, `top` eller `left`, må nettleseren gjøre **alle tre** trinnene på nytt, 60 ganger i sekundet. Det kan hakke, særlig på mobil.

Animerer du `translate`, `rotate`, `scale` eller `opacity`, holder det med trinn 3. Det klarer selv en gammel mobil uten problemer.

| Vil du ... | Bruk heller ... | Enn ... |
|---|---|---|
| flytte noe | `translate` | `margin`, `top`, `left` |
| gjøre noe større eller mindre | `scale` | `width`, `height` |
| få noe til å forsvinne | `opacity` | `display` alene, eller `visibility` |

Farger og skygger (`background-color`, `box-shadow`) er litt tyngre, men det går helt fint på små ting som knapper og kort.

### Hvor lang tid?

| Hva | Tid |
|---|---|
| Hover og klikk på knapper og lenker | 0,15–0,2 sekunder |
| Menyer og bokser som åpnes og lukkes | 0,25–0,35 sekunder |
| Ting som glir inn når siden lastes | 0,4–0,8 sekunder |
| Ting som går hele tiden, som laste-snurr og damp | Så lenge det ser rolig ut |

Er du i tvil: **Gjør det kortere.** En animasjon som føles litt for rask når du lager den, er som regel akkurat riktig når du har brukt siden noen ganger.

### Mindre bevegelse for dem som vil ha det

Noen blir svimle, kvalme eller får hodepine av bevegelse på skjermen. For eksempel gjelder det mange som har migrene, eller problemer med balansen. Derfor kan du slå på «redusert bevegelse» i Windows, macOS, Android og iPhone, og nettsiden kan lese det med en media query:

| Media query | Betyr |
|---|---|
| `@media (prefers-reduced-motion: no-preference)` | Brukeren **har ikke** bedt om mindre bevegelse. Legg store bevegelser her. |
| `@media (prefers-reduced-motion: reduce)` | Brukeren **har** bedt om mindre bevegelse. |

Vi har allerede pakket myk scrolling, scroll-animasjonene og sideovergangene inn i `no-preference`. I tillegg har vi et **sikkerhetsnett** helt nederst i CSS-filen, som skrur av resten:

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after,
    ::backdrop {
        animation-duration: 0.01ms !important;
        animation-delay: 0s !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        transition-delay: 0s !important;
    }
}
```

- `*` betyr alle elementer. `!important` gjør at disse reglene vinner over alt annet.
- Vi setter tiden til nesten null (`0.01ms`) i stedet for å skru animasjonene helt av. Da hopper alt rett til slutten, så ting som skulle tones inn, blir synlige.

Dampen i SVG-filen er et eget dokument, så der står det en egen `@media (prefers-reduced-motion: reduce)` inni `<style>`.

> **Test det selv:** Trykk **F12**, og deretter **Ctrl + Shift + P** (Cmd + Shift + P på Mac). Skriv `reduced motion`, og velg **Emulate CSS prefers-reduced-motion: reduce**. Nå ser du siden slik den ser ut for dem som har slått det på.

> **Redusert betyr ikke ingen.** Det er bevegelse, altså ting som flytter seg, vokser eller snurrer, som er problemet. En farge som skifter mykt, eller noe som tones inn, er som regel helt greit. Vil du være ekstra flink, kan du la `opacity` og farger være igjen, og bare fjerne bevegelsen. Det er en av [oppgavene](#oppgaver).

### Saktefilm i utviklerverktøyene

Det er vanskelig å se hva som skjer i en animasjon som tar 0,2 sekunder. I Chrome og Edge kan du sette ned farten:

1. Trykk **F12**, og deretter **Ctrl + Shift + P**.
2. Skriv `animations`, og velg **Show Animations**.
3. Velg **10 %** øverst i panelet. Nå går alle animasjonene ti ganger så sakte.

Panelet viser også alle animasjonene som har skjedd, og du kan dra i dem for å spole fram og tilbake.

### Tommelfingerregler

1. **Ha en grunn.** Tilbakemelding, vise hvor noe kommer fra, eller lede blikket. Litt moro er også en grunn, men med måte.
2. **Kort er bra.** De fleste animasjoner bør ta under et halvt sekund.
3. **Ikke stå i veien.** Brukeren skal aldri måtte *vente* på en animasjon for å komme videre.
4. **Ikke for mye på en gang.** Hvis alt beveger seg, legger man ikke merke til noe.
5. **Ikke `infinite` på ting som ikke må gå hele tiden.**
6. **Animer `translate`, `rotate`, `scale` og `opacity`.**
7. **Husk `prefers-reduced-motion`.**
8. **Siden skal virke uten animasjonen.** Hvis animasjonen ikke virker i en nettleser, skal siden fortsatt være helt fin.

---

## Oppsummering

| Hva | Kode |
|---|---|
| Myk overgang ved hover | `transition: background-color 0.2s;` på elementet, ikke på `:hover` |
| Flytte, vri, skalere | `translate: 0 -4px;` `rotate: 10deg;` `scale: 1.1;` |
| Flytte hengslet | `transform-origin: bottom center;` |
| Animasjon med flere steg | `@keyframes navn { 0% {...} 50% {...} 100% {...} }` |
| Ta i bruk animasjonen | `animation: navn 0.6s ease-out 1s 3;` |
| Usynlig mens den venter | `animation-fill-mode: backwards` (eller `backwards` i `animation`) |
| `transform` på `<span>` | `display: inline-block;` |
| Animere noe som åpnes | `@starting-style { ... }` og `display 0.3s allow-discrete` |
| Myk scrolling | `html { scroll-behavior: smooth; }` |
| Dukke opp ved scroll | `animation-timeline: view();` inni `@supports` |
| Lesefremdrift | `animation-timeline: scroll();` |
| Myke sidebytter | `@view-transition { navigation: auto; }` |
| Respektere brukeren | `@media (prefers-reduced-motion: reduce) { ... }` |

---

## Oppgaver

Oppgavene er sortert fra enkel til vanskelig. Gjør de som passer for deg!

1. **Saktefilm.** Endre tiden på knappen fra `0.2s` til `2s`. Hva skjer når du flytter musen raskt over og bort igjen? Sett tiden tilbake etterpå.
2. **Lenkene i «Besøk oss».** Få telefonnummeret og e-posten til å skyve seg 5 piksler mot høyre når musen er over dem, i tillegg til at fargen endres. *(Hint: Det er allerede en `transition` på `.info a`.)*
3. **Ny timing.** Prøv `ease-in`, `linear` og `cubic-bezier(0.3, 1.6, 0.6, 1)` på kortene som løfter seg. Hvilken liker du best, og hvorfor?
4. **Vrikk på kontaktinfo.** Få ikonet foran telefonnummeret til å vrikke når musen er over lenken. Gjenbruk `@keyframes vrikk`.
5. **Pulserende melding.** Lag en `@keyframes puls` som får «Har du bursdag?»-meldingen til å vokse litt og krympe tilbake, to ganger, når siden lastes.
6. **Ta det fra andre veien.** Få kortene til å gli inn fra venstre når du scroller, i stedet for å vokse. *(Hint: Husk det som står om `translate` i del 6.)*
7. **Ton inn i stedet for å gli.** Endre animasjonen på menyen slik at den tones inn (`opacity`) og vokser litt (`scale`), i stedet for å gli inn fra høyre. Sjekk at menyen fortsatt vises på en stor skjerm!
8. **Snillere mot dem som vil ha mindre bevegelse.** Endre sikkerhetsnettet i del 9 slik at kortene fortsatt *tones inn* når man scroller, men uten å vokse.
9. **Lag din egen laste-animasjon.** For eksempel en kaffekopp som fylles opp, tre streker som vokser og krymper, eller en sirkel som pulserer. Husk `role="status"` og `aria-label`.
10. **Din egen side.** Åpne en nettside du har laget tidligere, og legg til **tre** animasjoner: én som gir tilbakemelding, én som leder blikket og én bare for moro skyld. Bruk tommelfingerreglene. Har siden flere sider, legg til sideovergangene fra del 7 også!

Løsningsforslag til oppgave 4 til 8 finner du [her](losningsforslag/README.md).

---

## Ferdig kode

| Fil | Hva |
|---|---|
| [index.html](index.html) og [om-oss.html](om-oss.html) | Kaffekroken. Samme HTML som i ikon-guiden, med noen små tillegg: linjen øverst, spørsmålene og siden «Om oss». |
| [style.css](style.css) | All CSS for Kaffekroken. Animasjonene står samlet nederst, merket med hvilken del av guiden de hører til. |
| [bilder/hero.svg](bilder/hero.svg) | Bildet med kaffekoppen, med damp-animasjonen inni. |
| [lekeplass.html](lekeplass.html) og [lekeplass.css](lekeplass.css) | Alle de små eksemplene: kappløp, transform, laste-snurr, rist, lik-knapp, hoppende ball, skrivemaskin og 3D-kort. |

---

## Videre

- [Kevin Powell på YouTube](https://www.youtube.com/@KevinPowell) har mange korte og gode videoer om animasjon i CSS.
- [MDN: Using CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations) (grundig, på engelsk)
- [easings.net](https://easings.net): ferdige timing-funksjoner du kan kopiere
- [Animate.css](https://animate.style): en samling med ferdige animasjoner. Fint å se på for å få ideer, og for å se hvordan de er laget.
- [caniuse.com](https://caniuse.com): sjekk om nettleserne støtter noe nytt du vil bruke
