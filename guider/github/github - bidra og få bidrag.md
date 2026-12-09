# GitHub – bidra og få bidrag

> I denne guiden lærer du å samarbeide om kode slik utviklere gjør det i bransjen: med **branches**, **pull requests**, **issues** og **kodegjennomgang**. Du lærer både å bidra til andres prosjekter og å få hjelp med ditt eget.

Hvorfor bry seg om dette?
- **Du lærer mer.** Å lese og forbedre andres kode er en av de raskeste måtene å bli bedre på.
- **Prosjektet ditt blir bedre.** Fire øyne ser mer enn to. Medelever kan finne feil du ikke ser selv, eller lage noe du ikke kan ennå.
- **Det synes.** Hver pull request du får godkjent, vises på GitHub-profilen din. Det er bevis på at du kan samarbeide, og det er noe arbeidsgivere og opptaksteam ser etter.
- **Det er slik det gjøres i bransjen.** Nesten all programvare i verden lages på denne måten, også åpen kildekode som brukes av millioner.

Forutsetning: Du har gått gjennom [Kom i gang med GitHub og publiser din egen nettside](guide%20-%20github%20og%20github%20desktop.md), og har GitHub Desktop installert og innlogget.

---

## Meny

0. [Ordliste og to måter å samarbeide på](#ordliste)
1. [Din første pull request (testSamarbeid)](#1-din-første-pull-request-testsamarbeid)
2. [Sett opp Git i terminalen og lag en SSH-nøkkel](#2-sett-opp-git-i-terminalen-og-lag-en-ssh-nøkkel)
3. [Issues – si tydelig hva du trenger hjelp til](#3-issues--si-tydelig-hva-du-trenger-hjelp-til)
4. [Bidra til en medelev sitt prosjekt (fork og pull request)](#4-bidra-til-en-medelev-sitt-prosjekt-fork-og-pull-request)
5. [Samarbeid som collaborator – slik jobber proffene](#5-samarbeid-som-collaborator--slik-jobber-proffene)
6. [Kodegjennomgang (code review)](#6-kodegjennomgang-code-review)
7. [Merge-konflikter](#7-merge-konflikter)
8. [Jukselapp: GitHub Desktop og Git side om side](#8-jukselapp-github-desktop-og-git-side-om-side)

---

## Ordliste

| Ord | Betydning |
|---|---|
| **Repository** (repo) | En prosjektmappe med hele historikken, lagret på GitHub. |
| **Klone** (clone) | Laste ned en kopi av et repo til PC-en din. |
| **Commit** | Et lagret «øyeblikksbilde» av endringene dine, med en kort beskrivelse. |
| **Push** | Sende commitene dine fra PC-en opp til GitHub. |
| **Pull** / **Fetch** | Hente nye endringer fra GitHub ned til PC-en. |
| **Branch** (gren) | En egen «versjon» av prosjektet der du kan jobbe uten å påvirke hovedversjonen (`main`). |
| **Fork** | Din egen kopi av noen andres repo, på GitHub-kontoen *din*. Brukes når du ikke har lov til å endre originalen direkte. |
| **Pull request** (PR) | En forespørsel: «Jeg har gjort noen endringer. Vil du *hente* (pull) dem inn i prosjektet ditt?» |
| **Merge** | Å slå sammen endringer fra én branch inn i en annen, f.eks. når en pull request godkjennes. |
| **Issue** | En «sak» i et prosjekt: en feil, et ønske eller noe man trenger hjelp med. |
| **Collaborator** | En person som har fått skrivetilgang til repoet ditt. |
| **origin** / **upstream** | `origin` er repoet du klonet fra (ofte din fork). `upstream` er originalen du forket fra. |
| **Code review** | Når noen leser gjennom koden i en pull request og gir tilbakemelding før den merges. |

### To måter å samarbeide på

| | **Bidragsyter** (fork + pull request) | **Collaborator** (felles repo) |
|---|---|---|
| Når? | Du vil hjelpe til i et prosjekt du *ikke* har tilgang til. | Dere er et fast team som jobber på samme prosjekt. |
| Tilgang | Ingen. Du jobber i din egen kopi (fork). | Eieren gir deg skrivetilgang. |
| Slik kommer koden inn | Pull request fra din fork. Eieren bestemmer. | Pull request fra en branch i samme repo. Teamet ser over. |
| Eksempler | Åpen kildekode, en medelev sin portfolio. | Gruppeprosjekt, jobben din som utvikler. |

Felles for begge: **Du jobber aldri direkte i `main` i noen andres prosjekt.** Du lager en branch, gjør én avgrenset ting, og sender en pull request.

> 💡 **Gylden regel: små, fokuserte endringer.** Én pull request = én ting (én oppgave, én feilretting, én ny funksjon). Gjør du endringer i mange filer på en gang, blir det vanskelig for andre å forstå hva du har gjort, endringene dine kan bli avvist, og det blir lettere å få merge-konflikter.

---

## 1. Din første pull request (testSamarbeid)

Vi hopper rett ut i det! Læreren har et repo som heter [hausnes/testSamarbeid](https://github.com/hausnes/testSamarbeid). I filen `test.js` ligger 15 små programmeringsoppgaver. Du får et **nummer** av læreren, og du skal løse oppgaven med ditt nummer.

Du har **ikke** skrivetilgang til lærerens repo. Derfor gjør du slik:

```txt
hausnes/testSamarbeid          ← originalen («upstream»)
        │
        │ 1. Fork: lag din egen kopi på GitHub
        ▼
dittbrukernavn/testSamarbeid   ← din kopi («origin»)
        │
        │ 2. Clone: last ned kopien til PC-en
        ▼
   PC-en din:  3. ny branch → 4. skriv kode → 5. commit → 6. push
        │
        │ 7. Pull request: «Vil du hente endringene mine inn i originalen?»
        ▼
hausnes/testSamarbeid          ← læreren ser over og merger
```

### 1A. Med GitHub Desktop (gjør dette først)

**Steg 1 – Fork repoet (i nettleseren)**
1. Gå til [github.com/hausnes/testSamarbeid](https://github.com/hausnes/testSamarbeid) og sjekk at du er logget inn.
2. Klikk **Fork** øverst til høyre.
3. Under **Owner** skal ditt eget brukernavn stå. La navnet være `testSamarbeid`.
4. Klikk **Create fork**.
5. Nå er du på `github.com/dittbrukernavn/testSamarbeid`. Under navnet står det *«forked from hausnes/testSamarbeid»*. Dette er din kopi.

**Steg 2 – Klon forken din (i GitHub Desktop)**
1. Åpne GitHub Desktop og velg **File** > **Clone repository**.
2. I fanen **GitHub.com**, velg `dittbrukernavn/testSamarbeid` (ikke `hausnes/...`). Ser du det ikke, kan du trykke på 🔄-knappen eller søke i feltet øverst.
3. Klikk **Clone**.
4. Du får spørsmålet **«How are you planning to use this fork?»**. Velg **To contribute to the parent project** og klikk **Continue**.
    - Da vet GitHub Desktop at pull requestene dine skal gå til lærerens repo.

**Steg 3 – Lag en branch**
1. Klikk på **Current branch** øverst, og deretter **New branch**.
2. Gi branchen et navn som forteller hva du skal gjøre, f.eks. `oppgave-7` (bruk ditt eget nummer). Bruk små bokstaver og bindestrek, ikke mellomrom eller æøå.
3. Får du spørsmål om hva branchen skal baseres på, velg **upstream/main**.
4. Klikk **Create branch**.
5. Sjekk at det nå står `oppgave-7` under **Current branch**.

> Hvorfor branch? Det er slik det gjøres i bransjen. `main` i din fork forblir en ren kopi av originalen, og du kan ha flere pull requests på gang samtidig, én per branch.

**Steg 4 – Skriv koden**
1. Velg **Repository** > **Open in Visual Studio Code**.
2. Åpne `test.js` og finn oppgaven med ditt nummer.
3. Skriv løsningen din **rett under kommentaren for oppgaven din**. Står det allerede en linje som `console.log("Løyst oppgåve 7.");`, erstatter du den med din løsning.
4. **Ikke endre noe annet i filen.** Ikke rydd, ikke flytt på ting, ikke endre andres oppgaver. (Hvorfor? Se [merge-konflikter](#7-merge-konflikter).)
5. Lagre med **Ctrl+S** (Mac: **Cmd+S**).
6. Test gjerne koden: Har du Node.js installert, kan du åpne terminalen i VS Code (**Terminal** > **New Terminal**) og skrive `node test.js`.

Eksempel på løsning av oppgave 1:

```js
// 1. Write a function that takes in a number and returns the number times two. Then run the function and print the result.
function gangerTo(tall) {
  return tall * 2;
}
console.log(gangerTo(5)); // 10
```

**Steg 5 – Commit**
1. Gå tilbake til GitHub Desktop. Til venstre ser du `test.js` i listen over endrede filer, og til høyre ser du nøyaktig hvilke linjer du har endret (grønt = lagt til, rødt = fjernet).
2. **Se over endringene!** Er det bare din oppgave som er endret? Hvis ikke: gå tilbake og rett opp.
3. Skriv en kort, beskrivende melding i **Summary** nede til venstre, f.eks. `Løser oppgave 7: tall til tekst`.
4. Klikk **Commit to oppgave-7**.

**Steg 6 – Publiser branchen (push)**
1. Klikk **Publish branch** øverst. Branchen din lastes nå opp til *din fork* på GitHub.

**Steg 7 – Lag pull request**
1. Klikk **Preview Pull Request** (eller velg **Branch** > **Create Pull Request** i menyen). Her ser du en oppsummering av endringene.
2. Klikk **Create pull request**. Nettleseren åpnes.
3. Sjekk linjen øverst. Den skal se slik ut:
   `base repository: hausnes/testSamarbeid` `base: main` ← `head repository: dittbrukernavn/testSamarbeid` `compare: oppgave-7`
4. Skriv en tittel, f.eks. `Løser oppgave 7`, og en kort beskrivelse av hva du har gjort.
5. Klikk **Create pull request**.

🎉 Ferdig! Læreren ser nå pull requesten din på tavla. Du finner den under fanen **Pull requests** i [hausnes/testSamarbeid](https://github.com/hausnes/testSamarbeid/pulls).

**Hvis læreren ber deg endre noe:** Gjør endringen i VS Code, commit i GitHub Desktop (du står fortsatt i `oppgave-7`), og klikk **Push origin**. Pull requesten oppdateres automatisk – du skal *ikke* lage en ny.

### 1B. Plan B: Rett i nettleseren

Får du det ikke til med GitHub Desktop, kan du gjøre alt i nettleseren:
1. Gå til [test.js](https://github.com/hausnes/testSamarbeid/blob/main/test.js) og klikk på blyant-ikonet (**Edit this file**).
2. GitHub sier at du ikke har tilgang og tilbyr å forke. Klikk **Fork this repository**.
3. Skriv løsningen din, klikk **Commit changes...**, skriv en commit-melding og klikk **Propose changes**.
4. Klikk **Create pull request** to ganger.

GitHub lager da automatisk fork og en branch som heter `patch-1`. Dette er greit for små rettelser (f.eks. en skrivefeil i en README), men for ekte kode vil du teste på din egen PC først.

### 1C. Med Git i terminalen

> Krever at Git og SSH-nøkkel er satt opp. Se [del 2](#2-sett-opp-git-i-terminalen-og-lag-en-ssh-nøkkel).

Fork først i nettleseren (steg 1 over). Deretter, i terminalen (bytt ut `dittbrukernavn` og `7`):

```bash
# Last ned forken din og gå inn i mappen
git clone git@github.com:dittbrukernavn/testSamarbeid.git
cd testSamarbeid

# Fortell Git hvor originalen ligger (gjøres bare én gang)
git remote add upstream git@github.com:hausnes/testSamarbeid.git

# Lag en ny branch og bytt til den
git switch -c oppgave-7

# Åpne prosjektet i VS Code og skriv koden din
code .
```

Når koden er skrevet og lagret:

```bash
git status                     # Hvilke filer er endret?
git diff                       # Hva har jeg endret? (trykk q for å avslutte)
git add test.js                # Velg filen som skal være med i commiten
git commit -m "Løser oppgave 7: tall til tekst"
git push -u origin oppgave-7   # Last opp branchen til forken din
```

Git skriver ut en lenke etter `push`. Åpne den (eller gå til forken din på GitHub og klikk den gule **Compare & pull request**-knappen), og lag pull requesten som i steg 7 over.

> 💡 Bruk heller `git add test.js` enn `git add .`. Da får du med akkurat det du mener, og ikke tilfeldige filer du ikke visste at du hadde endret.

### 1D. Hva skjer hos læreren (den som mottar bidrag)?

Dette viser læreren på tavla:
1. Under **Pull requests** dukker det opp én pull request per elev.
2. Læreren åpner en pull request og ser på fanen **Files changed** for å se nøyaktig hva som er endret.
3. Læreren kan kommentere på linjer, be om endringer eller godkjenne (se [del 6](#6-kodegjennomgang-code-review)).
4. Læreren klikker **Merge pull request** > **Confirm merge**. Koden er nå en del av originalen, og du står oppført som bidragsyter!
5. Har to elever endret *de samme linjene*, får den siste en merge-konflikt. Det kan vi se på sammen (se [del 7](#7-merge-konflikter)).

### 1E. Etterpå: Oppdater forken din

Når læreren har merget alles bidrag, er forken din utdatert. Slik oppdaterer du den:
1. Gå til forken din på GitHub (`github.com/dittbrukernavn/testSamarbeid`).
2. Klikk **Sync fork** > **Update branch**.
3. I GitHub Desktop: Bytt til `main` under **Current branch**, klikk **Fetch origin** og deretter **Pull origin**.
4. Branchen `oppgave-7` er ferdig brukt og kan slettes: Høyreklikk den i **Current branch**-listen og velg **Delete**.

Med Git i terminalen:

```bash
git switch main
git pull upstream main       # Hent det nyeste fra originalen
git push origin main         # Oppdater forken din på GitHub
git branch -d oppgave-7      # Slett den ferdige branchen lokalt
```

---

## 2. Sett opp Git i terminalen og lag en SSH-nøkkel

GitHub Desktop tar seg av innlogging for deg. Når du bruker `git` i terminalen, må du logge inn på en annen måte: **GitHub godtar ikke passordet ditt for Git-kommandoer.** Den vanligste løsningen blant utviklere er en **SSH-nøkkel**.

En SSH-nøkkel er et nøkkelpar:
- En **privat nøkkel** som blir liggende på PC-en din. Den skal du **aldri** dele med noen.
- En **offentlig nøkkel** (slutter på `.pub`) som du gir til GitHub. Den er trygg å dele.

Når PC-en din kobler til GitHub, sjekker GitHub at du har den private nøkkelen som passer til den offentlige. Da slipper du å skrive brukernavn og passord.

> Dette gjør du **én gang per PC**.

### 2.1 Sjekk at Git er installert

Åpne en terminal (Mac: **Terminal**. Windows: **Git Bash** eller **PowerShell**, eventuelt terminalen i VS Code) og skriv:

```bash
git --version
```

- Får du et versjonsnummer, er alt i orden.
- **Mac:** Får du spørsmål om å installere «command line developer tools», klikk **Install**.
- **Windows:** Last ned og installer Git fra [git-scm.com](https://git-scm.com/downloads). Standardvalgene er fine. Start terminalen på nytt etterpå.

### 2.2 Fortell Git hvem du er

```bash
git config --global user.name "Fornavn Etternavn"
git config --global user.email "eposten-du-bruker-på-github@eksempel.no"
```

> ⚠️ **Personvern:** E-postadressen blir synlig i commitene dine i offentlige repoer. Vil du ikke det, finner du en anonym adresse (`...@users.noreply.github.com`) under **Settings** > **Emails** på GitHub. Bruk den i stedet.

### 2.3 Lag SSH-nøkkelen

```bash
ssh-keygen -t ed25519 -C "eposten-din@eksempel.no"
```

- **«Enter file in which to save the key»:** Trykk **Enter** (standardplassering).
- **«Enter passphrase»:** Du kan velge en passordfrase som beskytter nøkkelen, eller trykke **Enter** to ganger for å hoppe over. Uten passordfrase er det enklest, men da kan alle som får tilgang til brukeren på PC-en din, bruke nøkkelen. I bransjen er det vanlig å bruke passordfrase.

Nå har du to filer i mappen `.ssh` i hjemmemappen din: `id_ed25519` (privat – **del aldri denne!**) og `id_ed25519.pub` (offentlig).

### 2.4 Kopier den offentlige nøkkelen

| System | Kommando |
|---|---|
| Mac | `pbcopy < ~/.ssh/id_ed25519.pub` |
| Windows (PowerShell) | `Get-Content ~/.ssh/id_ed25519.pub \| Set-Clipboard` |
| Windows (Git Bash) | `clip < ~/.ssh/id_ed25519.pub` |

Kommandoen skriver ikke ut noe, men nøkkelen ligger nå i utklippstavlen. (Alternativ: skriv `cat ~/.ssh/id_ed25519.pub` og kopier hele linjen som starter med `ssh-ed25519`.)

### 2.5 Legg nøkkelen til på GitHub

1. På GitHub: Klikk på profilbildet ditt øverst til høyre > **Settings**.
2. Velg **SSH and GPG keys** i menyen til venstre.
3. Klikk **New SSH key**.
4. **Title:** Noe som forteller hvilken PC det er, f.eks. `Skole-PC`. **Key type:** `Authentication Key`.
5. Lim inn nøkkelen i **Key**-feltet og klikk **Add SSH key**.

### 2.6 Test at det virker

```bash
ssh -T git@github.com
```

Første gang spør den *«Are you sure you want to continue connecting?»*. Skriv `yes` og trykk Enter. Får du dette, er alt klart:

```txt
Hi dittbrukernavn! You've successfully authenticated, but GitHub does not provide shell access.
```

### 2.7 Bruk SSH-adressen

På GitHub, klikk den grønne **Code**-knappen og velg fanen **SSH**. Adressen ser slik ut: `git@github.com:brukernavn/repo.git`. Bruk den når du kloner.

Har du allerede klonet med en `https://`-adresse, kan du bytte:

```bash
git remote -v                                                  # Se hvilken adresse som brukes nå
git remote set-url origin git@github.com:brukernavn/repo.git   # Bytt til SSH
```

| Problem | Løsning |
|---|---|
| `Permission denied (publickey)` | Nøkkelen er ikke lagt til på GitHub, eller du har kopiert feil fil. Sjekk at du limte inn innholdet i `.pub`-filen. |
| Git spør om brukernavn og passord | Du bruker en `https://`-adresse. Bytt til SSH (se over). |
| `ssh-keygen: command not found` (Windows) | Bruk **Git Bash**, som følger med Git for Windows. |

Mer hjelp: [GitHubs egen guide til SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh).

---

## 3. Issues – si tydelig hva du trenger hjelp til

Vil du at andre skal bidra til prosjektet ditt, må de vite **hva** de kan hjelpe med. Det er det **issues** er til. I bransjen starter nesten alt arbeid som en issue: en feil som skal rettes, en funksjon som skal lages, eller en idé som skal diskuteres.

### Lag en issue i ditt eget prosjekt

1. Gå til repoet ditt på GitHub og klikk fanen **Issues**.
    - Ser du ikke fanen? Gå til **Settings** > **General** > **Features** og huk av for **Issues**.
2. Klikk **New issue**.
3. Skriv en tydelig **tittel** og en **beskrivelse** (se mal under).
4. Til høyre, under **Labels**, velg en eller flere merkelapper:
    - `good first issue` – passer for nybegynnere. Bruk denne flittig!
    - `help wanted` – du ønsker hjelp med dette.
    - `bug` – noe virker ikke som det skal.
    - `enhancement` – en forbedring eller ny funksjon.
5. Klikk **Create**/**Submit new issue**.

### En god issue

En god issue er så tydelig at en medelev kan begynne å jobbe uten å måtte spørre deg først.

```md
Tittel: Menyen dekker innholdet på mobil

**Hva er problemet?**
Når jeg åpner nettsiden på mobil, ligger menyen oppå overskriften,
slik at man ikke kan lese den.

**Hvordan se feilen:**
1. Åpne https://kari-n.github.io på mobil (eller smal nettleser)
2. Se på toppen av forsiden

**Hva skulle skjedd?**
Menyen skal ligge over overskriften, ikke oppå.

**Hvor i koden?**
Trolig i `style.css`, klassen `.meny`.

(Skjermbilde)
```

Flere eksempler på gode issues i en portfolio:
- `Legg til alt-tekst på alle bilder på forsiden` (`good first issue`)
- `Lag en «Til toppen»-knapp nederst på siden` (`enhancement`, `help wanted`)
- `Kontaktskjemaet sender ikke når man trykker Enter` (`bug`)
- `Trenger hjelp: Hvordan får jeg bildene til å ligge i et rutenett?` (`help wanted`)

Dårlige issues: `Fiks siden`, `Det funker ikke`, `Gjør den finere`. Ingen vet hva de skal gjøre.

### Når du vil ta en issue (som bidragsyter)

1. Les issuen. Er noe uklart, spør i en kommentar.
2. **Skriv en kommentar før du begynner**, f.eks. «Jeg tar denne!». Da unngår dere at to jobber med det samme. Eieren kan sette deg som **Assignee**.
3. Gjør jobben og lag en pull request (se [del 4](#4-bidra-til-en-medelev-sitt-prosjekt-fork-og-pull-request)).
4. Skriv `Closes #12` (bytt ut 12 med nummeret på issuen) i beskrivelsen av pull requesten. Da lenkes de sammen, og issuen lukkes automatisk når pull requesten blir merget.

---

## 4. Bidra til en medelev sitt prosjekt (fork og pull request)

Dette er nøyaktig samme fremgangsmåte som i [del 1](#1-din-første-pull-request-testsamarbeid), bare med en medelev sitt prosjekt. Slik bidrar folk til åpen kildekode over hele verden.

### Før du begynner

1. **Finn noe å gjøre.** Se under **Issues**, gjerne etter `good first issue` eller `help wanted`. Finner du en feil selv, lag en issue for den først.
2. **Les README.md og eventuelt CONTRIBUTING.md.** Mange prosjekter har regler for hvordan du skal bidra (kodestil, navn på branches osv.).
3. **Si fra** i issuen at du tar den.

### Fremgangsmåte

| Steg | GitHub Desktop | Git i terminalen |
|---|---|---|
| 1. Fork | Klikk **Fork** på GitHub | Klikk **Fork** på GitHub |
| 2. Klon forken | **File** > **Clone repository**. Velg **To contribute to the parent project** | `git clone git@github.com:deg/repo.git`<br>`git remote add upstream git@github.com:medelev/repo.git` |
| 3. Ny branch | **Current branch** > **New branch**, f.eks. `fiks-meny-mobil` | `git switch -c fiks-meny-mobil` |
| 4. Gjør endringen | **Open in Visual Studio Code**, lagre | `code .`, lagre |
| 5. Test! | Åpne siden i nettleseren og sjekk at alt virker | Samme |
| 6. Commit | Skriv melding, **Commit to fiks-meny-mobil** | `git add style.css`<br>`git commit -m "Fikser menyen på mobil"` |
| 7. Push | **Publish branch** | `git push -u origin fiks-meny-mobil` |
| 8. Pull request | **Preview Pull Request** > **Create pull request** | Åpne lenken Git skriver ut |

### En god pull request

```md
Tittel: Fikser menyen som dekket innholdet på mobil

Closes #12

**Hva har jeg gjort?**
La til `position: relative` og litt `margin-top` på `.meny` i style.css.

**Hvordan teste:**
Åpne siden i smal nettleser. Menyen skal nå ligge over overskriften.

(Skjermbilde før/etter)
```

### Etter at du har sendt pull requesten

- **Får du tilbakemelding?** Svar høflig, gjør endringene i *samme branch*, commit og push. Pull requesten oppdateres automatisk.
- **Blir den avvist?** Helt normalt, også for proffer! Kanskje eieren ville løse det annerledes. Spør gjerne hva du kan gjøre bedre neste gang.
- **Blir den merget?** Gratulerer, du har bidratt! Oppdater forken din (se [1E](#1e-etterpå-oppdater-forken-din)) før du begynner på noe nytt.

> 💡 **Begynn alltid nye bidrag fra en oppdatert `main`.** Har det skjedd endringer i originalen siden du forket, må du hente dem først (**Sync fork** på GitHub, eller `git pull upstream main`). Ellers kan du få merge-konflikter.

---

## 5. Samarbeid som collaborator – slik jobber proffene

Når dere er et fast team (f.eks. et gruppeprosjekt), er det mer praktisk at alle jobber i **samme repo**. Da legger eieren til de andre som **collaborators**, og ingen trenger å forke.

Men selv om alle har skrivetilgang, gjør ikke profesjonelle utviklere endringer direkte i `main`. De bruker en arbeidsflyt som kalles **GitHub flow**:

```txt
main ──●─────────────●───────────●──→  (alltid fungerende kode)
        \           / \         /
         ●──●──●───●   ●──●────●
         branch:        branch:
         ny-meny        kontaktskjema
              ↑ pull request + review før merge
```

1. Hent det nyeste fra `main`.
2. Lag en **branch** for én oppgave (gjerne knyttet til en issue).
3. Gjør endringer og commit ofte.
4. Push branchen og lag en **pull request** – i samme repo.
5. En annen på teamet **leser gjennom** (review) og godkjenner.
6. **Merge** inn i `main`, og **slett** branchen.
7. Alle henter det nyeste fra `main`, og dere starter på neste oppgave.

Fordelen: `main` fungerer alltid, alle ser hva de andre gjør, og ingen overskriver hverandres arbeid ved et uhell.

### 5.1 Legg til en collaborator (eieren gjør dette)

1. Gå til repoet ditt på GitHub og klikk **Settings**.
2. Velg **Collaborators** i menyen til venstre (under *Access*). Du kan bli bedt om å bekrefte passordet ditt.
3. Klikk **Add people**, søk opp brukernavnet til medeleven og klikk **Add ... to this repository**.
4. Medeleven får en invitasjon på e-post og som varsel på GitHub, og må klikke **Accept invitation**. Invitasjonen går ut etter 7 dager.

### 5.2 Klon repoet (collaboratoren gjør dette)

- **GitHub Desktop:** **File** > **Clone repository**. Repoet til medeleven dukker nå opp i listen din. Klikk **Clone**.
- **Terminalen:** `git clone git@github.com:eier/repo.git`

Merk: Du kloner originalen direkte. Ingen fork!

### 5.3 Daglig arbeidsflyt

**Med GitHub Desktop:**

1. **Hent det nyeste:** Velg `main` under **Current branch**, klikk **Fetch origin**, og **Pull origin** hvis knappen dukker opp.
2. **Ny branch:** **Current branch** > **New branch**, f.eks. `kontaktskjema`. Basér den på `main`.
3. **Jobb:** Gjør endringer i VS Code. Commit ofte, med gode meldinger.
4. **Push:** Klikk **Publish branch** (første gang) og deretter **Push origin**.
5. **Pull request:** **Preview Pull Request** > **Create pull request**. Skriv hva du har gjort, og `Closes #nummer` hvis det finnes en issue. Velg en medelev under **Reviewers** til høyre.
6. **Etter merge:** Bytt til `main`, klikk **Fetch origin** > **Pull origin**, og slett den gamle branchen.

**Med Git i terminalen:**

```bash
# 1. Hent det nyeste
git switch main
git pull

# 2. Ny branch
git switch -c kontaktskjema

# 3. Jobb og commit ofte
git add kontakt.html style.css
git commit -m "Legger til kontaktskjema med navn og e-post"

# 4. Push branchen
git push -u origin kontaktskjema

# 5. Lag pull request på GitHub (lenken skrives ut av git push)

# 6. Etter merge: Rydd opp og hent det nyeste
git switch main
git pull
git branch -d kontaktskjema
```

### 5.4 Gode vaner i et team

- **Én branch per oppgave**, med navn som forteller hva den gjør: `kontaktskjema`, `fiks-bildegalleri`, `mobilmeny`.
- **Fordel arbeidet med issues.** Lag en issue for hver oppgave og sett riktig person som **Assignee**. Da ser alle hvem som gjør hva. (Fanen **Projects** kan gi dere en oversiktstavle med «Å gjøre», «Pågår» og «Ferdig».)
- **Ikke jobb i de samme filene samtidig** hvis dere kan unngå det. Snakk sammen!
- **Pull ofte.** Hent det nyeste fra `main` hver gang du setter deg ned for å jobbe.
- **Små pull requests.** Heller tre små enn én gigantisk. De blir lest raskere og gir færre konflikter.
- **Gode commit-meldinger.** Skriv *hva* commiten gjør: `Legger til kontaktskjema` – ikke `endringer` eller `asdf`.
- **Ingen merger sin egen pull request** uten at noen andre har sett på den.

### 5.5 For de spesielt interesserte: Beskytt main

Eieren kan sette en regel om at ingen kan endre `main` direkte, kun via pull request:
1. **Settings** > **Branches** > **Add classic branch protection rule** (eller **Settings** > **Rules** > **Rulesets**).
2. **Branch name pattern:** `main`.
3. Huk av for **Require a pull request before merging** (og gjerne **Require approvals**).
4. Klikk **Create**.

Dette er standard i de fleste bedrifter. (Fungerer gratis for offentlige repoer.)

---

## 6. Kodegjennomgang (code review)

I bransjen blir nesten ingen kode merget uten at minst én annen person har lest den. Det handler ikke om å ta noen, men om å **lære av hverandre** og fange feil tidlig.

### Slik gjør du en review

1. Åpne pull requesten og klikk fanen **Files changed**.
2. Hold musepekeren over en linje og klikk den blå **+**-knappen for å kommentere akkurat den linjen.
3. Vil du foreslå en konkret endring, klikk **±**-ikonet (**Add a suggestion**) i kommentarfeltet. Da kan den som laget pull requesten godta forslaget med ett klikk (**Commit suggestion**).
4. Klikk **Start a review** for å samle kommentarene dine (i stedet for å sende én og én).
5. Når du er ferdig, klikk **Review changes** / **Submit review** øverst til høyre og velg:
    - **Comment** – generelle kommentarer.
    - **Approve** – «Dette ser bra ut, kan merges!»
    - **Request changes** – «Dette må fikses før det merges.»
6. Eieren (eller den som laget pull requesten, i et team) klikker **Merge pull request** > **Confirm merge**, og deretter **Delete branch**.

### Slik gir du god tilbakemelding

- **Vær snill og konkret.** Kommenter koden, ikke personen.
- **Spør heller enn å beordre:** «Kunne vi brukt en løkke her?» i stedet for «Dette er feil.»
- **Forklar hvorfor:** «Bruk `const` her, siden verdien aldri endres.»
- **Si også fra om det som er bra!** «Fin løsning, den hadde ikke jeg tenkt på 👏»
- **Små ting kan merkes som små:** «Pirk: Mangler semikolon.»

---

## 7. Merge-konflikter

En merge-konflikt oppstår når Git ikke klarer å avgjøre automatisk hvilke endringer som skal beholdes når to versjoner av samme fil skal slås sammen. Det skjer som regel når to personer har endret **de samme linjene** i en fil på hver sin branch.

Endrer to personer *forskjellige steder* i samme fil, klarer Git som regel å slå det sammen helt av seg selv. Det er derfor det er så viktig at du bare endrer din egen oppgave i `test.js`!

Det betyr ikke at noe er ødelagt. Det betyr bare at Git trenger hjelp fra et menneske til å avgjøre hva som er riktig sluttresultat.

Typiske årsaker til merge-konflikter er:
- To personer endrer samme tekstlinje i en fil.
- En person sletter kode som en annen person samtidig har endret.
- En person «rydder» i en fil (endrer innrykk, flytter kode), mens en annen jobber i den.

### Slik ser en konflikt ut

Git markerer konflikten direkte i filen:

```txt
<<<<<<< HEAD
const navn = "Ola";
=======
const navn = "Kari";
>>>>>>> ny-branch
```

- Mellom `<<<<<<< HEAD` og `=======` er versjonen som allerede ligger i branchen du står i.
- Mellom `=======` og `>>>>>>> ny-branch` er versjonen fra branchen du prøver å merge inn.

Du må så bestemme hva sluttresultatet skal være: den ene versjonen, den andre, eller en ny versjon som kombinerer begge.

### Eksempel: En person sletter, en annen endrer

Utgangspunkt:

```js
function visMelding() {
    console.log("Hei");
}
```

Person A sletter hele funksjonen fordi den ikke lenger brukes. Person B endrer funksjonen til:

```js
function visMelding() {
    console.log("Hei alle sammen");
}
```

Her må dere ta stilling til hva som faktisk er riktig: Skal funksjonen slettes, eller beholdes i oppdatert versjon? Git kan ikke vite dette, fordi begge endringene kan være logiske hver for seg. **Snakk sammen!**

### Løs konflikten i en pull request (på GitHub)

Står det *«This branch has conflicts that must be resolved»* i pull requesten:
1. Klikk **Resolve conflicts**.
2. Rett opp filen i nettleseren: Behold det som skal være med, og slett konfliktmarkeringene (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Klikk **Mark as resolved** og deretter **Commit merge**.

(For større konflikter er det bedre å løse dem på PC-en.)

### Løs konflikten på PC-en med GitHub Desktop

Den vanligste måten er å hente det nyeste fra `main` inn i branchen din:
1. Stå i branchen din. Velg **Branch** > **Update from main** (eller **Merge into current branch** og velg `main`, eventuelt `upstream/main` hvis du jobber i en fork).
2. GitHub Desktop sier fra om konflikter. Klikk **Open in Visual Studio Code** ved siden av filen.
3. I VS Code ser du konflikten markert med farger, og knapper over: **Accept Current Change**, **Accept Incoming Change** og **Accept Both Changes**. Velg det som er riktig, eller rett opp for hånd.
4. Lagre filen og test at alt virker.
5. Gå tilbake til GitHub Desktop og klikk **Continue merge**/**Commit merge**. Deretter **Push origin**.

### Løs konflikten på PC-en med Git i terminalen

```bash
git switch min-branch
git pull origin main          # (eller: git pull upstream main i en fork)
# CONFLICT (content): Merge conflict in test.js

# Åpne filen, rett opp og fjern konfliktmarkeringene. Lagre.

git add test.js
git commit -m "Løser merge-konflikt i test.js"
git push
```

### Kort oppsummert

1. Åpne filen Git sier har konflikt.
2. Finn konfliktmarkeringene: `<<<<<<<`, `=======` og `>>>>>>>`.
3. Les begge versjonene nøye, og snakk med den andre personen hvis du er usikker.
4. Bestem hva sluttresultatet skal være.
5. Slett konfliktmarkeringene og behold bare den ferdige koden.
6. Test at prosjektet fortsatt fungerer.
7. Commit (og push).

En merge-konflikt er ikke farlig, men et tegn på at to endringer må vurderes manuelt. Jo mindre og mer fokuserte endringer dere gjør om gangen, og jo oftere dere henter det nyeste fra `main`, desto sjeldnere får dere konflikter.

---

## 8. Jukselapp: GitHub Desktop og Git side om side

| Hva vil du gjøre? | GitHub Desktop | Git i terminalen |
|---|---|---|
| Laste ned et repo | **File** > **Clone repository** | `git clone git@github.com:bruker/repo.git` |
| Se hva som er endret | Fanen **Changes** | `git status` og `git diff` |
| Lage ny branch | **Current branch** > **New branch** | `git switch -c navn-på-branch` |
| Bytte branch | **Current branch** > velg branch | `git switch navn-på-branch` |
| Committe | Skriv **Summary** > **Commit to ...** | `git add fil` + `git commit -m "Melding"` |
| Laste opp (push) | **Publish branch** / **Push origin** | `git push -u origin navn-på-branch` (første gang), deretter `git push` |
| Hente nytt (pull) | **Fetch origin** > **Pull origin** | `git pull` |
| Hente nytt fra originalen (fork) | **Sync fork** på GitHub, deretter **Pull origin** | `git pull upstream main` |
| Lage pull request | **Preview Pull Request** > **Create pull request** | Lenken fra `git push`, eller **Compare & pull request** på GitHub |
| Slette branch | Høyreklikk branchen > **Delete** | `git branch -d navn-på-branch` |
| Se historikk | Fanen **History** | `git log --oneline` |

**Huskeliste for hvert bidrag:**
1. ☐ Hent det nyeste fra `main`
2. ☐ Lag en ny branch med beskrivende navn
3. ☐ Gjør *én* ting
4. ☐ Test at det virker
5. ☐ Se over endringene før du committer
6. ☐ Commit med god melding og push
7. ☐ Lag pull request med beskrivelse (og `Closes #nummer`)
8. ☐ Svar på tilbakemeldinger
