---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# SSH-funktionen i Scurid { #ssh-feature-in-scurid }

Åbn en SSH-terminal på en enhed fra dens agentside i Scurid App.

1. **Åbn agenten.** Åbn en godkendt agent i **Agenter**. Kontrollér, at den er online: Agentsiden viser, hvornår den sidst var forbundet.
2. **Start SSH.** Klik på SSH-ikonet i agentens sidehoved. App'en starter SSH-forbindelsen og åbner en dialogboks, der viser den aktuelle tilstand.
3. **Brug terminalen.** Når tilstanden er **Forbundet**, åbnes terminalen i dialogboksen.
4. **Skjul dialogboksen.** Klik på **Skjul** for at lukke dialogboksen og beholde SSH-forbindelsen. Klik på SSH-ikonet for at åbne terminalen igen.
5. **Afbryd forbindelsen.** Klik på **Afbryd** for at lukke SSH-forbindelsen.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Ikke forbundet", "hl": true}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 0}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Forbundet"}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "SSH-terminal - Line 01 Rover   ·   Skriftstørrelse: 16", "muted": true},
     {"t": "text", "text": "Åbner terminal...", "mono": true, "hl": true}],
    "actions": [{"label": "Skjul"}, {"label": "Tjek status"}, {"label": "Afbryd"}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Forbundet"}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "Åbner terminal...", "mono": true},
     {"t": "text", "text": "Skjul bevarer forbindelsen. Afbryd lukker den.", "muted": true}],
    "actions": [{"label": "Skjul", "hl": true}, {"label": "Tjek status"}, {"label": "Afbryd"}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Forbundet"}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "Åbner terminal...", "mono": true},
     {"t": "text", "text": "Skjul bevarer forbindelsen. Afbryd lukker den.", "muted": true}],
    "actions": [{"label": "Skjul"}, {"label": "Tjek status"}, {"label": "Afbryd", "hl": true}]}}
]}
</script>

Scurid har en indbygget SSH-funktion, der kan startes direkte fra agenten. Funktionen er en integreret del af Scurid og afhænger ikke af tredjepartsintegrationer, hvilket giver en sikker og enkel oplevelse.


!!! info "Oplysninger om forbindelse og autentificering"
    - Med dynamisk administrerede porte behøver brugerne ikke bekymre sig om, hvilken port der vælges; Scurid App håndterer det automatisk, så forbindelsen fungerer gnidningsfrit.
    - Autentificering af SSH-adgang er baseret på den bruger, der aktuelt er logget ind i Scurid App.
    - Autentificeringen mellem agenten og Scurid Server håndteres med Scurid Identity og det SSH-nøglepar, som agenten genererer. Det sikrer, at kun autoriserede og godkendte agenter kan oprette SSH-forbindelser.

## SSH-tilstandsforløb { #ssh-state-flow }
SSH-dialogboksen og etiketten ved siden af SSH-ikonet viser SSH-forbindelsens tilstand.

### Ved start { #when-started }

| Tilstand | Betydning |
|---|---|
| **Kontrollerer status** | App'en kontrollerer den aktuelle tunnel, før den opretter forbindelse. |
| **Anmoder om SSH** | App'en anmoder Scurid Server om en tunnel. |
| **Venter på agent** | App'en venter på, at agenten åbner sin tunnel. |
| **Opretter forbindelse** | App'en opretter forbindelse til SSH-gatewayen. |
| **Godkender** | SSH-forbindelsen bliver autentificeret. |
| **Åbner terminal** | Terminalens shell bliver åbnet. |
| **Forbundet** | Terminalen er åben. |

Mens App'en opretter forbindelse, viser dialogboksen tilstanden og det antal sekunder, den har varet.

### Ved stop { #when-stopping }
- **Afbryder forbindelse**: App'en venter på, at Scurid Server bekræfter afbrydelsen.
- **Afbrudt**: SSH-forbindelsen er lukket.

### Når forbindelsen mislykkes { #when-the-connection-fails }
Tilstanden er **Forbindelsen mislykkedes** eller **Timeout**. Klik på **Tjek status** og derefter på **Prøv igen**.

### Før du opretter forbindelse { #before-you-connect }
Før du starter en forbindelse fra denne App, viser etiketten den tilstand, som Scurid Server rapporterer for agentens tunnel: **Ikke forbundet**, **Anmodet**, **Starter**, **Tunnel klar**, **Lukker**, **Afbrudt** eller **Forbindelsen mislykkedes**.

- **Anmodet**: Angiver, at agenten har modtaget en anmodning om at starte en SSH-forbindelse.
- **Starter**: Scurid Server og agenten begynder at forhandle om porten og opsætte reverse SSH.
- **Tunnel klar**: Tunnelen på serveren er klar. Klik på **Forbind** for at åbne en terminal.
- **Lukker**: Når brugeren anmoder om at lukke SSH-forbindelsen, sætter interne workflows og tilstandsopdateringer nedlukningen i gang.

## Sikkerhed og kontrol { #security-and-control }
Selvom brugerne starter SSH-anmodninger fra agenten, er det agenten, der opretter reverse SSH-forbindelsen til serveren. Denne tilgang giver fuld kontrol og sikkerhed, da enhedens IP-adresse aldrig eksponeres på internettet.

## Sådan starter du en SSH-tunnel { #how-to-start-an-ssh-tunnel }
Trinnene står i guiden øverst på denne side.

![page4](../img/v26-1-3/da/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/da/agents-card-light.png#only-light)

![page5](../img/v25-1-2-x/img5.png)

![page6](../img/v25-1-2-x/img6.png)

![page7](../img/v25-1-2-x/img7.png)

SSH-ikonet vises kun for godkendte agenter.

Mens App'en opretter forbindelse, eller terminalen er åben, har dialogboksen knappen **Skjul**. **Skjul** bevarer forbindelsen, så du kan lukke og genåbne agentkortet uden at lukke SSH-forbindelsen. **Afbryd** lukker den.

## Yderligere konfiguration og notifikationer { #additional-configuration-and-notifications }

### Notifikation { #notification }
- Se live-notifikationer om SSH-tunnelens status ved at klikke på notifikationsklokken. Det åbner et sidepanel, der opdateres i realtid og viser alle forbindelsestilstande. ![page7](../img/v25-1-2-x/img8.png)

### Justering af tekststørrelse { #text-size-adjustment }
* Den indbyggede SSH-terminal gør det muligt at forstørre eller formindske teksten.
* Brug panelet øverst i SSH-vinduet ![page7](../img/v25-1-2-x/img9.png)

## Fejlfinding af SSH-forbindelser { #troubleshooting-ssh-connections }
- Hvis det tager lang tid at oprette SSH-forbindelsen, kan det skyldes, at agenten ikke er tilgængelig, at agenten er offline, eller at netværksforbindelsen er ustabil.
- Klik blot på **Afbryd**, og prøv at oprette forbindelsen igen.
