# Løsningsforslag – animasjon

Her er løsningsforslag til oppgave 4 til 8 i [guiden](../README.md#oppgaver). Prøv selv først!

Vi viser bare det som er **nytt eller endret** i [style.css](../style.css). Legg koden nederst i CSS-filen, men **over** sikkerhetsnettet for `prefers-reduced-motion`, hvis ikke noe annet står.

---

## Oppgave 4: Vrikk på kontaktinfo

```css
.info a:hover .ikon {
    animation: vrikk 0.5s ease-in-out;
}
```

`@keyframes vrikk` finnes allerede, så vi bare tar den i bruk på et nytt element. Ikonet er en SVG inni en flexboks, så det trenger ikke `display: inline-block`, slik kaken gjorde.

Denne regelen treffer både telefonen og e-posten, siden begge er lenker i `.info`. Vil du bare ha telefonen, kan du bruke `.info a[href^="tel:"]:hover .ikon`. `^=` betyr «begynner med».

---

## Oppgave 5: Pulserende melding

```css
@keyframes puls {
    50% {
        scale: 1.05;
    }
}

.nyhet {
    animation: puls 0.6s ease-in-out 1s 2;
}
```

Som lik-knappen i guiden, trenger vi bare steget i midten. Start og slutt er `scale: 1`, slik meldingen er til vanlig.

`1.05` er bare 5 % større, og det er nok. Prøv `1.3`, så ser du hvorfor: Da dekker meldingen over teksten rundt.

---

## Oppgave 6: Kortene glir inn fra venstre

Hvis vi bare bytter `scale: 0.8` med `translate: -60px 0` i `@keyframes dukk-opp`, glir kortene fint inn. Men da slutter de å løfte seg på hover, fordi **animasjonen vinner over vanlige regler**, også over `.kort:hover`.

Løsningen er å bruke den «gamle» `transform` i stedet for `translate`. `transform` og `translate` er to *forskjellige* egenskaper, og nettleseren legger dem sammen. Animasjonen eier `transform`, og hoveren eier `translate`:

```css
@keyframes dukk-opp {
    from {
        opacity: 0;
        transform: translateX(-60px);   /* ENDRET: før var det scale: 0.8 */
    }
}
```

---

## Oppgave 7: Menyen tones inn

Bytt ut de tre reglene under «Del 5: menyen glir inn» i `style.css` (de for `#meny`, `#meny:popover-open` og `@starting-style`) med disse. Reglene for bakgrunnen og lenkene kan stå som før.

```css
#meny {
    transition: opacity 0.3s, scale 0.3s, display 0.3s allow-discrete, overlay 0.3s allow-discrete;
    translate: none;                  /* ikke flytt den ut til siden lenger */
    opacity: 0;
    scale: 0.9;
}

#meny:popover-open {
    opacity: 1;
    scale: 1;
}

@starting-style {
    #meny:popover-open {
        opacity: 0;
        scale: 0.9;
    }
}
```

Det er lett å glemme én ting: **På store skjermer er menyen ikke en popover som åpnes**, den vises bare. Den får aldri `:popover-open`, så den blir stående med `opacity: 0`, altså usynlig! Derfor må vi legge til dette i media queryen for store skjermer:

```css
@media (min-width: 800px) {
    #meny {
        /* ... det som var der fra før ... */
        opacity: 1;                   /* NY */
        scale: none;                  /* NY */
    }
}
```

---

## Oppgave 8: Snillere mot dem som vil ha mindre bevegelse

Med sikkerhetsnettet får de som har bedt om mindre bevegelse, ingen scroll-animasjon i det hele tatt. Men å tone inn er ikke bevegelse, så det kan de få:

```css
@keyframes tone-inn {
    from {
        opacity: 0;
    }
}

@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: reduce) {
        .dukk-opp {
            animation: tone-inn linear both;
            animation-timeline: view();
            animation-range: entry 0% cover 30%;
        }
    }
}
```

Det er nesten det samme som i del 6. Forskjellene er:

- `reduce` i stedet for `no-preference`.
- En egen `@keyframes` som bare endrer `opacity`, og ikke `scale`.

Men stopper ikke sikkerhetsnettet dette, med `animation-duration: 0.01ms !important`? Nei. En scroll-animasjon er styrt av scrollingen, ikke av tid. Har den bare én runde, varer den hele veien fra `entry 0%` til `cover 30%`, uansett hva `animation-duration` er.
