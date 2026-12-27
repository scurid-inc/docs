---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Overvåg enheder med Autonomous Edge { #monitor-devices-with-autonomous-edge }

Slå Autonomous Edge til for en organisation, så dens enheder rapporterer anomalier til Enhedsovervågning-dashboardet i appen.

1. **Åbn organisationen.** Gå til **Indstillinger > Organisationer** i appen, og åbn organisationen.
2. **Kontrollér enhederne.** Kontrollér på fanen **Enheder**, at de enheder, du vil overvåge, står på listen. Klik på **Tilføj enhed** for at tilføje en.
3. **Åbn AutonomousEdge.** Åbn fanen **AutonomousEdge**.
4. **Slå det til.** Slå **Autonomous Edge Intelligence** til.
5. **Gem.** Klik på **Gem**.
6. **Bekræft.** Klik på **Bekræft** i **Aktivér Autonomous Edge Intelligence**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Organizations", "title": "Organisationer", "body": [
    {"t": "rows", "items": [{"label": "Assembly floor", "hl": true}, {"label": "Test site"}]}]},
  {"nav": "Organizations", "crumb": "Organisationer", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Enheder", "Identitetsoversigt", "Indstillinger", "AutonomousEdge"], "on": 0},
    {"t": "buttons", "items": [{"label": "Tilføj enhed"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover", "hl": true}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "Organisationer", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Enheder", "Identitetsoversigt", "Indstillinger", "AutonomousEdge"], "on": 0, "hl": 3},
    {"t": "buttons", "items": [{"label": "Tilføj enhed"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover"}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "Organisationer", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Enheder", "Identitetsoversigt", "Indstillinger", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true, "hl": true},
    {"t": "buttons", "items": [{"label": "Gem", "primary": true}]}]},
  {"nav": "Organizations", "crumb": "Organisationer", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Enheder", "Identitetsoversigt", "Indstillinger", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true},
    {"t": "buttons", "items": [{"label": "Gem", "primary": true, "hl": true}]}]},
  {"nav": "Organizations", "crumb": "Organisationer", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Enheder", "Identitetsoversigt", "Indstillinger", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true}],
   "dialog": {"title": "Aktivér Autonomous Edge Intelligence", "body": [
     {"t": "text", "text": "Er du sikker på, at du vil aktivere Autonomous Edge Intelligence for organisationen \"Assembly floor\"?"}],
    "actions": [{"label": "Bekræft", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "Eksperimentel"
    Denne funktion er eksperimentel og kan ændre sig uden varsel.

Autonomous Edge kører på enheden og lærer, hvordan normal adfærd ser ud for netop den enhed. Når CPU-, hukommelses- eller netværksaktiviteten afviger fra det normale, rejser den en anomali, klassificerer den og rapporterer den til Enhedsovervågning-dashboardet i appen.

Detektionen kører på selve enheden. Resultaterne sendes over netværket, så dashboardet viser kun en enhed, mens enheden er forbundet.

## Krav { #requirements }

- En Linux-enhed, der kører Scurid Edge Agent. Autonomous Edge understøttes kun på agenter, der kører på Linux.
- Autonomous Edge installeret på enheden som tjenesten `autonomous-edge`. Agenten starter og stopper denne tjeneste.
- Agenten er tildelt en organisation. Du slår Autonomous Edge til for en hel organisation, ikke for en enkelt enhed.
- Scurid App på macOS for at læse dashboardet. På Linux og Windows er **Logge > Enhed** ikke tilgængelig.

### Installér Autonomous Edge på enheden { #install-autonomous-edge-on-the-device }

!!! note "Kladde"
    Dette afsnit er ved at blive skrevet.

## Sådan fungerer detektionen { #how-detection-works }

Autonomous Edge tager målinger på enheden med faste intervaller og bruger to detektorer sammen:

| Detektor | Sådan fungerer den | Dens anomalier diagnosticeres som |
|---|---|---|
| Autoencoder | En model, der er trænet på enheden. Den markerer målinger, den ikke kan genskabe. | CPU-, login- eller netværkskategorier |
| Glidende gennemsnit | Sammenligner hver ny værdi med et glidende gennemsnit af de seneste værdier. | Hukommelseskategorier |

En enkelt usædvanlig måling rejser ikke en anomali. Hver detektor ser på sine seneste målinger, og en anomali rejses, når andelen af usædvanlige målinger når detektorens tærskel. Dashboardet viser denne andel som anomaliratioen.

Når Autonomous Edge starter første gang, tager den målinger på enheden for at lære en baseline og begynder derefter at detektere. Den kan senere træne igen og skifte til den nye model uden at stoppe.

## Aktivér Autonomous Edge { #enable-autonomous-edge }

Trinnene står i guiden øverst på denne side.

Hver agent i organisationen henter indstillingen, næste gang den synkroniserer med serveren, og starter tjenesten `autonomous-edge` på sin enhed. Fanen **AutonomousEdge** viser nu organisationens enheder med deres **Genoptræn**- og **Nulstil**-kontroller.

!!! note "Enheder, du tilføjer senere"
    Indstillingen anvendes på de enheder, der er i organisationen, når du gemmer. Når du har tilføjet en enhed til en organisation, hvor Autonomous Edge allerede er slået til, skal du slå **Autonomous Edge Intelligence** fra og gemme og derefter slå den til og gemme igen.

### Slå Autonomous Edge fra { #turn-autonomous-edge-off }

1. Slå **Autonomous Edge Intelligence** fra på fanen **AutonomousEdge**.
2. Klik på **Gem** og derefter på **Bekræft**.

Hver agent i organisationen stopper tjenesten `autonomous-edge` på sin enhed.

## Læs dashboardet { #read-the-dashboard }

Dashboardet hostes af Scurid. Den computer, der kører appen, skal have internetadgang for at indlæse det.

1. Gå til **Logge > Enhed** i appen på macOS.
2. Første gang beder formularen **Grafana-login** om **Brugernavn** og **Adgangskode**. Angiv et brugernavn og en adgangskode efter eget valg. Serveren opretter dashboard-loginnet med dem og gemmer det.
3. Klik på **Indlæs dashboard**.
4. Vælg agenten i **agentDID**.

Næste gang bruges det gemte login, og du klikker blot på **Indlæs dashboard**.

Dashboardet åbner med den seneste time og opdateres hvert 5. sekund.

Klik på **Ryd op** og derefter på **Slet** for at slette det gemte login og dashboardet. Det kan ikke fortrydes. Derefter kan du oprette et nyt login.

### Current Status { #current-status }

| Panel | Viser |
|---|---|
| Monitoring Status | **Active**, når enheden har rapporteret inden for de seneste 20 sekunder, ellers **No connection** |
| Current Anomaly Risk Score | Den seneste risikoscore |
| Current System Diagnosis | **Normal** eller diagnosen for den igangværende anomali |

### Anomaly Overview { #anomaly-overview }

| Panel | Viser |
|---|---|
| Number of Detected Anomalies | Anomalier i det valgte tidsrum |
| Attack Categories | Anomalier efter kategori |
| Anomaly Risk Score | Risikoscore over tid |
| Summary | Hver anomali med start, slut og kategori |

### Resource Usage { #resource-usage }

| Panel | Viser |
|---|---|
| System Metrics | CPU, hukommelse, modtagne pakker og kontekstskift på enheden |
| Autonomous Edge Metrics | CPU og hukommelse, som Autonomous Edge selv bruger |

### Advanced Information from Detection Methods { #advanced-information-from-detection-methods }

Autoencoderens rekonstruktionsfejl, autoencoderens anomaliratio og anomaliratioen for det glidende gennemsnit, hver især sammenholdt med sin tærskel.

## Anomalikategorier { #anomaly-categories }

| Kategori | Rejses når |
|---|---|
| CPU Exhaustion | CPU-forbruget er over 60 %, ligger i gennemsnit over 50 % eller er usædvanligt ustabilt |
| Unauthorized Login Attempts | Mere end 5 mislykkede SSH-logins inden for de seneste 60 sekunder |
| Network Traffic Attack | En unormal rate af indgående TCP-forbindelsesforsøg |
| Memory Leak | Hukommelsesforbruget stiger støt |
| Memory Spike | Hukommelsesforbruget svinger i spidser |
| Uncategorized AE anomaly | Autoencoderen markerer adfærd, der ikke passer i nogen kategori ovenfor |
| Uncategorized MA anomaly | Det glidende gennemsnit markerer adfærd, der ikke passer i nogen kategori ovenfor |

Hver anomali får én kategori.

## Gentræn eller nulstil { #retrain-or-reset }

Gentræn en enhed, når dens normale adfærd har ændret sig, for eksempel efter at du har installeret ny software på den, og dashboardet bliver ved med at rapportere anomalier for adfærd, du forventer.

Gentræning og nulstilling træder i kraft med det samme på den valgte enhed, uden at du klikker på **Gem**. Brug dem kun, når det er nødvendigt.

### Gentræning { #retrain }

1. Gå til **Indstillinger > Organisationer**, åbn organisationen, og åbn fanen **AutonomousEdge**.
2. Slå **Genoptræn** til i enhedens række.
3. Klik på **Start genoptræning** i **Start genoptræning af enhed**.

Agenten sender anmodningen videre til Autonomous Edge, næste gang den synkroniserer med serveren. Autonomous Edge tager igen målinger på enheden og træner en ny model, mens den nuværende model fortsætter med at detektere. Derefter sammenligner den de to og skifter kun til den nye model, hvis den nye model accepteres. Ellers beholder den den nuværende.

Kontakten **Genoptræn** forbliver slået til. For at sende en ny anmodning senere skal du slå den fra, bekræfte med **Stop genoptræning** og slå den til igen.

### Nulstilling { #reset }

1. På fanen **AutonomousEdge** skal du i enhedens række vælge, hvad der skal nulstilles, ved siden af **Nulstil**: **Autoencoder**, **moving_average** eller **Both**.
2. Slå kontakten ved siden af til.
3. Klik på **Start nulstilling** i **Start nulstilling af enhed**.

Agenten sender anmodningen videre til Autonomous Edge, næste gang den synkroniserer med serveren.

!!! note "Kladde"
    Dette afsnit er ved at blive skrevet. Hvad hver nulstillingsmetode ændrer på enheden, er endnu ikke dokumenteret.

## Fejlfinding { #troubleshooting }

### Monitoring Status viser "No connection" { #monitoring-status-shows-no-connection }

Dashboardet har ikke modtaget data fra enheden inden for de seneste 20 sekunder. Kontrollér følgende:

1. **Autonomous Edge er slået til for organisationen.** På fanen **AutonomousEdge** er **Autonomous Edge Intelligence** slået til, og du har klikket på **Gem**.
2. **Enheden var i organisationen, da du gemte.** Hvis du tilføjede den senere, skal du slå indstillingen fra og til igen som beskrevet i [Aktivér Autonomous Edge](#enable-autonomous-edge).
3. **Agenten er forbundet.** Agenten henter kun indstillingen, når den synkroniserer med serveren.
4. **Tjenesten kører på enheden.** Kør følgende på enheden:

    ```shell
    systemctl is-active autonomous-edge.service
    ```

    Outputtet er `active`, når Autonomous Edge kører.

5. **Agenten kunne starte tjenesten.** Kig efter `autonomous-edge.service` i agentens log. Se [Indsaml logge fra en agent](agent-logs.md).
6. **Enheden kan nå netværket.** Autonomous Edge detekterer uden forbindelse, men dashboardet viser kun de data, der når frem.

### Logge > Enhed er nedtonet { #logs-device-is-greyed-out }

Enhedsovervågning i appen er kun tilgængelig på macOS. På Linux og Windows er menupunktet deaktiveret.

### Indlæs dashboard viser en fejl { #load-dashboard-shows-an-error }

| Meddelelse | Hvad du skal gøre |
|---|---|
| **Angiv både brugernavn og adgangskode.** | Udfyld begge felter. |
| **Der blev ikke fundet gemte Grafana-loginoplysninger. Indtast først brugernavn og adgangskode.** | Der findes endnu ikke noget dashboard-login. Angiv et brugernavn og en adgangskode, og klik på **Indlæs dashboard**. |
| **Den gemte Grafana-post er ufuldstændig. Indtast brugernavn og adgangskode, og prøv igen.** | Angiv et brugernavn og en adgangskode, og klik på **Indlæs dashboard** igen. |

### Gentræning eller nulstilling har ingen effekt { #retrain-or-reset-has-no-effect }

Agenten kan kun sende en anmodning videre til Autonomous Edge, mens Autonomous Edge kører på enheden. Kontrollér tjenesten som beskrevet ovenfor, og send derefter anmodningen igen.
