# SSH-funktionen i Scurid { #ssh-feature-in-scurid }

Scurid har en indbygget SSH-funktion, der kan startes direkte fra agenten. Funktionen er en integreret del af Scurid og afhænger ikke af tredjepartsintegrationer, hvilket giver en sikker og enkel oplevelse.


!!! info "Oplysninger om forbindelse og autentificering"
    - Med dynamisk administrerede porte behøver brugerne ikke bekymre sig om, hvilken port der vælges; Scurid App håndterer det automatisk, så forbindelsen fungerer gnidningsfrit.
    - Autentificering af SSH-adgang er baseret på den bruger, der aktuelt er logget ind i Scurid App.
    - Autentificeringen mellem agenten og Scurid Server håndteres med Scurid Identity og det SSH-nøglepar, som agenten genererer. Det sikrer, at kun autoriserede og godkendte agenter kan oprette SSH-forbindelser.

## SSH-tilstandsforløb { #ssh-state-flow }
Når SSH anmodes om eller stoppes, gennemløber forbindelsen følgende tilstande:

### Ved start { #when-started }
- **Requested**: Angiver, at agenten har modtaget en anmodning om at starte en SSH-forbindelse.
- **Starting**: Scurid Server og agenten begynder at forhandle om porten og opsætte reverse SSH.
- **Tunnel ready**: Forhandlingerne er afsluttet, og SSH-forbindelsen er oprettet.

### Ved stop { #when-stopping }
- **Closing**: Når brugeren anmoder om at lukke SSH-forbindelsen, sætter interne workflows og tilstandsopdateringer nedlukningen i gang.
- **Disconnected**: SSH-forbindelsen er helt lukket.

## Sikkerhed og kontrol { #security-and-control }
Selvom brugerne starter SSH-anmodninger fra agenten, er det agenten, der opretter reverse SSH-forbindelsen til serveren. Denne tilgang giver fuld kontrol og sikkerhed, da enhedens IP-adresse aldrig eksponeres på internettet.

## Sådan starter du en SSH-tunnel { #how-to-start-an-ssh-tunnel }
1. Start Scurid App.
2. Gå til agentkortet ![page4](../img/v26-1-3/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/agents-card-light.png#only-light)
3. Sørg for, at agenten er online og forbundet til Scurid Server. Det kan du se på agentkortet, som viser den seneste forbindelsestilstand.
4. Klik på SSH-ikonet øverst. App'en starter SSH-forbindelsen og åbner en dialogboks, der viser den aktuelle tilstand. ![page5](../img/v25-1-2-x/img5.png)
5. Når SSH-tunnelen er klar, får du vist en CLI. ![page6](../img/v25-1-2-x/img6.png)
6. Du kan lukke og genåbne agentkortet uden at lukke SSH-forbindelsen.
7. Klik på **Disconnect** for at lukke SSH-forbindelsen korrekt.![page7](../img/v25-1-2-x/img7.png)

## Yderligere konfiguration og notifikationer { #additional-configuration-and-notifications }

### Notifikation { #notification }
- Se live-notifikationer om SSH-tunnelens status ved at klikke på notifikationsklokken. Det åbner et sidepanel, der opdateres i realtid og viser alle forbindelsestilstande. ![page7](../img/v25-1-2-x/img8.png)

### Justering af tekststørrelse { #text-size-adjustment }
* Den indbyggede SSH-terminal gør det muligt at forstørre eller formindske teksten.
* Brug panelet øverst i SSH-vinduet ![page7](../img/v25-1-2-x/img9.png)

## Fejlfinding af SSH-forbindelser { #troubleshooting-ssh-connections }
- Hvis det tager lang tid at oprette SSH-forbindelsen, kan det skyldes, at agenten ikke er tilgængelig, at agenten er offline, eller at netværksforbindelsen er ustabil.
- Klik blot på **Disconnect**, og prøv at oprette forbindelsen igen.
