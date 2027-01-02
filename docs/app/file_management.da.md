---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Filhåndtering { #file-management }

Send en mappe med filer fra din computer til en eller flere agenter.

1. **Åbn Filoverførsel.** Åbn **Filoverførsel** under **Data** i menuen til venstre.
2. **Vælg mappen.** Klik på **Gennemse** for at angive **Filplacering**.
3. **Angiv downloadstien.** Indtast **Downloadsti på agenten**, og indstil **Automatisk oprettelse af sti** og **Bevar filer** efter behov.
4. **Vælg agenterne.** Vælg agenterne under **Vælg agenter til masseoverførsel:**.
5. **Start overførslen.** Klik på **Start masseoverførsel af filer**. Et kort med teksten **Upload sat i kø** tæller ned fra 3 sekunder, og derefter begynder uploaden.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "placeholder": "Filplacering"},
    {"t": "field", "placeholder": "Downloadsti på agenten"},
    {"t": "switch", "label": "Automatisk oprettelse af sti", "on": false},
    {"t": "switch", "label": "Bevar filer", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "placeholder": "Filplacering"},
    {"t": "buttons", "items": [{"label": "Gennemse", "hl": true}]},
    {"t": "field", "placeholder": "Downloadsti på agenten"}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "label": "Filplacering", "value": "/home/operator/packages"},
    {"t": "field", "label": "Downloadsti på agenten", "value": "/opt/scurid/packages", "hl": true},
    {"t": "switch", "label": "Automatisk oprettelse af sti", "on": true},
    {"t": "switch", "label": "Bevar filer", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "text", "text": "Vælg agenter til masseoverførsel:"},
    {"t": "field", "placeholder": "Søg efter agent via DID eller navn"},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "text", "text": "Vælg agenter til masseoverførsel:"},
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false},
    {"t": "buttons", "items": [{"label": "Start masseoverførsel af filer", "primary": true, "hl": true}]}]}
]}
</script>

Med Scurid kan du håndtere filer på enheden, herunder hente, uploade og slette filer. API'erne til filhåndtering er designet til at være enkle og effektive, så du kan arbejde gnidningsfrit med filer på enheden.
Scurid Edge Agent henter automatisk filer fra serveren til enheden, styret af en synkroniseringsfrekvens.

Med følgende indstillinger kan du styre konfigurationen af filhåndteringen:

1. Automatisk oprettelse af sti (standard er `false`): Hvis stien ikke findes, oprettes den automatisk. Det sikrer, at agenten kan hente filen til en given sti, selvom stien ikke findes. Hvis stien ikke kan oprettes, logges en fejl, som kan ses i App-loggen.
2. Bevar filer (standard er `false`): Hvis den er sat til `true`, bevares filen på serveren, og agenten synkroniserer løbende filen med serveren. Hvis den er sat til `false`, hentes filen kun én gang og synkroniseres ikke med serveren.
3. Downloadsti på agenten (`required`): Den sti, som filen hentes til på agenten. 
4. Filplacering (`required`): Placeringen af filen på den enhed, som filerne uploades fra med Scurid App.

!!! note "Aktuelle begrænsninger"

    - Undermapper under den valgte sti understøttes ikke. Hvis de skal overføres, skal de zippes først.
    - Tomme filer understøttes ikke.


## Upload af filer { #uploading-files }
Trinnene står i guiden øverst på denne side.

![Logge](../img/v26-1-3/da/file-transfer-dark.png#only-dark) ![Logge](../img/v26-1-3/da/file-transfer-light.png#only-light)

Når uploaden går i gang, kan forløbet følges både i loggene og visuelt i brugerfladen.

![Logge](../img/v25-1-2-x/page3.png)

Alle indstillinger og meddelelser på siden **Filoverførsel** er beskrevet i [Send filer til mange agenter](../operations/bulk-file-transfer.md).

## Hvordan ændrer adfærden sig med forskellige konfigurationer? { #how-does-the-behaviour-change-with-different-configurations }

### Adfærd for flaget Bevar filer { #file-persistence-flag-behaviour }
| Bevar filer | Beskrivelse                                                                                                                                                                                                                                                                                        |
|------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Slået til        | Filerne gemmes på serveren, så længe der er plads. Agenten kan beholde filerne på den angivne sti og opdatere dem, når filerne uploades til serveren igen. Hvis filerne slettes på enheden, henter agenten dem desuden igen, forudsat at de findes på serveren. |
| Slået fra        | Filerne slettes fra serveren, straks efter at de er hentet.                                                                                                                                                                                                                           |

**Tip:** Hvis du vil have, at filerne på agenten altid findes og opdateres, når filerne på serveren uploades igen, skal du slå flaget Bevar filer til.

!!! note "Kendte problemer med upålidelige netværk"
    - På meget upålidelige netværk anbefales det at slå flaget Bevar filer til. Det sikrer, at filer – især store filer – hentes pålideligt og ikke går tabt på grund af netværksafbrydelser.
    - Når appen mister forbindelsen under en upload, bliver det ikke vist tydeligt for brugeren. En forbedring af dette er undervejs og forventes udgivet med v25.1.2.1.

## Håndtering af filtilstand { #file-state-handling }
- Mens filer uploades, har de suffikset `.upload`. Suffikset bliver stående, indtil Scurid-serveren har verificeret filens integritet, og fjernes derefter.
- Mens agenten henter filer, har de suffikset `.download`, indtil hentningen er gennemført, hvorefter det fjernes.

## Filsynkronisering { #file-synchronization }
Agenten synkroniserer filer ud fra hashes, der genereres på serveren. Det sikrer, at kun ændrede filer opdateres, så agent og server forbliver konsistente.

## Håndtering af uoverensstemmelser ved filoverførsel { #handling-of-file-transfer-inconsistencies }

For at sikre dataintegritet og en tydelig statusangivelse bruger Scurid filsuffikser under filoverførsler:

- Filer, der er ved at blive uploadet, får suffikset `.upload`. Det angiver, at uploaden er i gang og endnu ikke er gennemført.
- Filer, der er ved at blive hentet, får suffikset `.download`. Det angiver, at hentningen er i gang og endnu ikke er gennemført.
- Suffikserne fjernes automatisk, når uploaden eller hentningen er gennemført, og filen er verificeret.

Mekanismen hjælper med at forhindre uoverensstemmelser og sikrer, at kun fuldt overførte filer er tilgængelige til brug på agenten eller serveren.
