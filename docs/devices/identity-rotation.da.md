---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Rotér enheds&shy;identiteter { #rotate-device-identities }

Opsæt en rotationspolitik, så en agent giver sin identitet en ny nøgle efter en tidsplan, og følg identitetens nøgler fra den første til den, der er i brug.

1. **Åbn agenten.** Gå til **Agenter**, og åbn agenten.
2. **Find rotationsindstillingerne.** Vælg fanen **Generelle oplysninger**, og rul ned til **IDENTITETSROTATION**.
3. **Angiv tidsplanen.** Indtast antallet af dage for **Rotér hver**, **Start rotation før** og **Gennemtving rotation efter overskridelse**.
4. **Behold algoritmen.** Lad **Algoritme** stå på **ECDSA**.
5. **Angiv acceptperioden.** Indtast antallet af dage for **Acceptér erstattet identitet i**.
6. **Gem politikken.** Klik på gem-ikonet ved siden af overskriften **IDENTITETSROTATION**. Appen viser "Identitetsrotation gemt".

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
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Kontekst"], "on": 1, "hl": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agentidentitet", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agentversion", "value": "v26.1.3.0"}]},
    {"t": "text", "text": "IDENTITETSROTATION", "muted": true},
    {"t": "rows", "chevron": false, "items": [{"label": "Næste rotation", "value": "Ikke angivet"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "text", "text": "IDENTITETSROTATION", "muted": true},
    {"t": "field", "label": "Rotér hver", "value": "90", "hl": true},
    {"t": "field", "label": "Start rotation før", "value": "7"},
    {"t": "field", "label": "Gennemtving rotation efter overskridelse", "value": "3"}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "field", "label": "Gennemtving rotation efter overskridelse", "value": "3"},
    {"t": "text", "text": "Algoritme"},
    {"t": "chips", "items": ["ECDSA", "Post-kvante - Kommer snart"], "on": 0, "hl": 0},
    {"t": "field", "label": "Acceptér erstattet identitet i", "placeholder": "0"}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "text", "text": "Algoritme"},
    {"t": "chips", "items": ["ECDSA", "Post-kvante - Kommer snart"], "on": 0},
    {"t": "field", "label": "Acceptér erstattet identitet i", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [{"label": "Næste rotation", "value": "Ikke angivet"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "text", "text": "IDENTITETSROTATION", "muted": true, "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Rotér hver", "value": "90 days"},
      {"label": "Start rotation før", "value": "7 days"},
      {"label": "Gennemtving rotation efter overskridelse", "value": "3 days"}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i v26.1.3 beta-builds. Detaljer kan ændre sig inden den generelle udgivelse.

## Sådan fungerer rotation { #how-rotation-works }

En rotationspolitik tilhører én agent og gælder for agentens egen identitet. En agent uden politik beholder sin nøgle og roterer aldrig.

En rotation ændrer nøglen til agentens identitet, ikke identiteten. Agenten beholder sin DID og dermed sin plads på listen **Godkendt**, sin organisation, sine dataindstillinger og strømme og sin plads på hver abonnents liste over agenter.

Når en politik er gemt, sker følgende, uden at du skal foretage dig mere:

1. Serveren leverer politikken til agenten. Agenten modtager den, når den forbinder, og igen hver gang du ændrer den.
2. Når rotationen skal begynde, opretter agenten en ny nøgle og beder serveren om at føje den til sin identitet.
3. Serveren accepterer kun den nye nøgle fra den agent, der har identitetens aktuelle nøgle. Den føjer den nye nøgle til identitetens DID-dokument og markerer den forrige nøgle som erstattet.
4. Serveren genstarter tidsplanen fra tidspunktet for rotationen og sender agenten dens politik igen.
5. Agenten signerer med den nye nøgle fra da af.

Du skal ikke godkende noget manuelt.

Tidsplanen regnes fra det tidspunkt, hvor politikken første gang blev gemt for den aktuelle identitet. Hvis du redigerer politikken senere, flytter det ikke startpunktet. Efter en rotation regnes tidsplanen fra rotationen.

Politikken giver tre datoer:

| Dato | Hvornår | Hvad sker der |
|---|---|---|
| Starter | **Rotér hver** minus **Start rotation før** | Agenten begynder udskiftningen. |
| Forfalder | **Rotér hver** | Identiteten har nået sin tilsigtede levetid. |
| Tvunget | **Rotér hver** plus **Gennemtving rotation efter overskridelse** | Udskiftningen gennemtvinges, hvis den ikke er sket endnu. |

Hvis f.eks. **Rotér hver** er sat til 90 dage, **Start rotation før** til 7 dage og **Gennemtving rotation efter overskridelse** til 3 dage, giver en politik gemt den 1. januar: start 25. marts, forfald 1. april, tvungen rotation 4. april.

## Før du begynder { #before-you-begin }

- Du skal være logget ind som administrator for at gemme en politik.
- Agenten skal være godkendt. Politikken leveres kun til godkendte agenter.
- Agenten skal kunne nå serverens MQTT-port, som standard `8883`. Politikken leveres over den forbindelse. Se [Porte](../reference/ports.md).

## Opsæt en rotationspolitik { #set-a-rotation-policy }

Trinnene står i guiden øverst på denne side.

Appen viser "Identitetsrotation gemt". **Næste rotation** viser de tre datoer, for eksempel `Starter 25/03/2027 · Forfalder 01/04/2027 · Tvunget 04/04/2027`, og panelet **Identitetens historik** vises under felterne.

Hvis du ændrer politikken senere, kontrollerer agenten med det samme, om en rotation nu skal ske ifølge de nye værdier.

Hver ændring af en politik registreres i identitetsloggen.

## Politikkens felter { #policy-fields }

Alle varigheder angives i hele dage.

| Felt | Betydning | Tilladte værdier |
|---|---|---|
| **Rotér hver** | Hvor længe en identitet bruges, før agenten udskifter den. | 1 eller mere |
| **Start rotation før** | Hvor tidligt agenten begynder udskiftningen, så den nye identitet er klar i tide. | 0 eller mere og mindre end **Rotér hver** |
| **Gennemtving rotation efter overskridelse** | Hvor længe en identitet må forblive i brug efter sin forfaldsdato, før udskiftningen gennemtvinges. | 0 eller mere |
| **Algoritme** | Nøglealgoritmen for den nøgle, der oprettes ved næste rotation. | **ECDSA** |
| **Acceptér erstattet identitet i** | Hvor længe serveren stadig accepterer signaturer, der er lavet med den erstattede nøgle, efter en rotation. | 0 eller mere |
| **Næste rotation** | Skrivebeskyttet. Start-, forfalds- og tvangsdatoen, regnet fra det tidspunkt, hvor politikken første gang blev gemt for denne identitet. Datoer i fortiden betyder, at rotationen allerede skal ske. Viser "Ikke angivet", når der ikke er gemt en politik. | |

Appen viser disse fejl ved siden af et felt:

| Meddelelse | Årsag |
|---|---|
| "Mindst 1 dag" | **Rotér hver** er tomt eller 0. |
| "Kortere end Rotér hver" | **Start rotation før** er lig med eller større end **Rotér hver**. |
| "Hele dage" | Feltet er tomt eller ikke et helt tal. |

Hvis det ikke lykkes at gemme, og du får meddelelsen "Kun en administrator kan ændre identitetsrotation", skal du logge ind med en administratorkonto.

## Se identitetshistorikken { #view-identity-lineage }

Panelet **Identitetens historik** viser agentens identitet, dens nøgler, og hvornår den næste rotation skal ske.

1. Gå til **Agenter**, og åbn agenten.
2. Vælg fanen **Generelle oplysninger**, og rul ned under felterne i **IDENTITETSROTATION**.

Panelet vises, når en politik er gemt. Under titlen viser det agentens DID. Efter den første rotation viser det også antallet af rotationer, og hvornår den seneste fandt sted, for eksempel `2 rotationer · Sidst roteret 01/04/2027 10:00 UTC`.

Det indeholder op til fire bokse:

| Boks | Viser |
|---|---|
| **POLITIK** | Rotationsintervallet, hvornår politikken blev gemt, og af hvem. |
| **FORRIGE IDENTITETSNØGLE** | Den nøgle, som den aktuelle har erstattet, markeret **Erstattet**, med tidspunktet, hvor den blev erstattet, og tidspunktet, indtil hvilket dens signaturer accepteres. Vises kun, efter at en rotation har fundet sted. |
| **AKTUEL IDENTITETSNØGLE** | Den nøgle, identiteten signerer med nu, markeret **Aktiv**, og siden hvornår. |
| **NÆSTE ROTATION** | Forfaldsdatoen for den næste rotation, markeret **Planlagt**, med dens start- og tvangsdato. Vises kun, mens startdatoen ligger i fremtiden. |

Nøgler vises forkortet i panelet. Hold markøren over en af dem for at se den i sin helhed.

### DID-dokument { #did-document }

Under boksene viser **DID-DOKUMENT** identitetens nøgler, som serveren har registreret dem.

| Element | Viser |
|---|---|
| **Opdateret** | Hvornår dokumentet senest blev ændret. |
| `id`, `controller` | Agentens DID. |
| `created` | Hvornår identiteten blev oprettet. |
| Nøgletabel | De seneste nøgler med de nyeste først og kolonnerne **NØGLE**, **BRUG**, **TILFØJET**, **ERSTATTET** og **ACCEPTERES INDTIL**. **BRUG** viser **Aktiv** for den nøgle, der er i brug, og **Erstattet** for tidligere nøgler. |

Klik på **Kopiér JSON** for at kopiere dokumentet.

Hvis identiteten har flere nøgler, end tabellen viser, skal du klikke på **Vis alle** *N* **nøgler**. Dialogboksen **IDENTITETSNØGLER** viser dem. Skriv i **Søg nøgleadresse** for at finde en.

Poster, som agenten signerede med en erstattet nøgle før rotationen, kan stadig verificeres. Serveren accepterer sådanne poster, indtil perioden **Acceptér erstattet identitet i** udløber. Se [Verificér postsignaturer](../data/mqtt/verify-signatures.md#after-a-key-rotation), hvis du vil kontrollere signaturer i dit eget system efter en rotation.

## Rotation efter en kompromittering { #rotation-after-a-compromise }

En planlagt rotation udskifter en sund identitet. Hvis du mener, at en enheds private nøgle er blevet eksponeret, skal du ikke vente på tidsplanen. Med serverens API kan en administrator markere identiteten som kompromitteret med `MarkDIDCompromised`, gennemgå, hvad den har signeret, med `GetCompromisedDIDReport` og godkende en erstatning med `ApproveNewDIDAfterCompromise`. Disse handlinger er ikke tilgængelige i appen.

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.

## Hvad ældre agenter gør { #what-older-agents-do }

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.
