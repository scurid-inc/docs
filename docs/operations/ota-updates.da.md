---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Opdatér agenter over the air { #update-agents-over-the-air }

Udrul en ny Edge Agent-udgivelse til enheder fra appen.

1. **Åbn opdateringssiden.** Gå til **Indstillinger > OTA-opdatering**.
2. **Vælg agenterne.** Markér afkrydsningsfeltet for hver agent, der skal opdateres. Klik på **Vælg alle** for at vælge alle agenter på listen.
3. **Vælg udgivelsen.** Valgfrit: vælg udgivelsen til en agent i **Målversion**. Hvis du ikke vælger, bruger appen den nyeste udgivelse, der passer til agenten.
4. **Anvend.** Klik på **Anvend**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Over the air update", "body": [
    {"t": "text", "text": "Seneste agentudgivelse: v26.1.3.0"},
    {"t": "table", "mono": false, "head": ["Agentnavn", "Version", "Målversion"], "rows": [
      ["Line 01 Rover", "v26.1.2.0", "v26.1.3.0"],
      ["Inspection arm", "v26.1.2.0", "v26.1.3.0"],
      ["Ground station", "v26.1.3.0", "Opdateret"]]}]},
  {"nav": "Over the air update", "body": [
    {"t": "buttons", "items": [{"label": "Vælg alle"}], "note": "2 agenter valgt"},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "Over the air update", "body": [
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "select", "label": "Målversion", "value": "v26.1.3.0", "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "select", "label": "Målversion", "value": "v26.1.3.0"}]},
  {"nav": "Over the air update", "body": [
    {"t": "text", "text": "Udrulningsforløb"},
    {"t": "text", "text": "Udrulning: Straks", "muted": true},
    {"t": "buttons", "items": [{"label": "Planlæg"}, {"label": "Anvend", "primary": true, "hl": true}], "note": "2 agenter valgt"}]}
]}
</script>

!!! warning "Eksperimentel"
    Denne funktion er eksperimentel og kan ændre sig uden varsel.

Du vælger agenterne og måludgivelsen, og hver agent henter udgivelsen, erstatter sin egen binærfil og genstarter.

## Før du begynder { #before-you-begin }

- Agenterne kører i standardtilstanden, `-mode auto`. I denne tilstand starter agenten en upgrade manager ved siden af sig selv, som udfører opdateringen.
- Agentens `-store`-, `-pkg`- og `-log`-stier ligger på et lager, der er skrivbart og overlever en genstart.
- Agenterne er forbundet til serveren. En agent, der er offline, modtager opdateringen, næste gang den synkroniserer.

## Sådan fungerer over-the-air-opdateringer { #how-over-the-air-updates-work }

1. I appen tildeler du en måludgivelse til en eller flere agenter. Serveren gemmer den som agentens opdateringskonfiguration.
2. Agenten læser opdateringskonfigurationen, når den synkroniserer med serveren.
3. Hvis du har planlagt udrulningen, venter agenten til det tidspunkt.
4. Agenten henter udgivelsen gennem Scurid Server og klargør den under sin `-pkg`-sti.
5. Agenten sikkerhedskopierer sit datalager, sine logge og sine opdateringsfiler til en `upgrade-backups`-mappe ved siden af `-store`-stien.
6. Agenten stopper, arkiverer den version, der kører, lægger den nye binærfil på plads og starter igen.
7. Agenten rapporterer sin status til serveren, og appen viser den.

Hvis opdateringen mislykkes, mens den bliver anvendt, forsøger agenten at gå tilbage til den version, den arkiverede i trin 6.

Hvis en opdatering ikke bliver gennemført, forsøger agenten igen, når den synkroniserer. Den venter længere efter hvert forsøg, op til 30 minutter mellem forsøgene.

Efter den første opdatering kører agenten fra `<pkg>/managed/<binary name>`. Start agenten med `-managedbin` for at bruge en anden placering.

På alle operativsystemer undtagen Windows:

- Når enheden starter den fil, du installerede agenten med, for eksempel efter en genstart, skifter agenten til den administrerede binærfil, hvis en opdatering har lagt en nyere version dér.
- Når en opdatering er bekræftet, erstatter agenten også den fil, du installerede den med, hvis den fil indeholder en ældre version. Den beholder den gamle fil i `<pkg>/archive/launcher`.

På Windows bliver den fil, du installerede agenten med, ikke erstattet.

## Kontrollér agentversioner { #check-agent-versions }

1. Gå til **Indstillinger > OTA-opdatering** i appen.

    **Seneste agentudgivelse** øverst viser den nyeste udgivelse, serveren kender til. Klik på **Opdater** for at indlæse udgivelseslisten igen.

2. Læs tabellen. Hver række er én agent.

    | Kolonne | Viser |
    |---|---|
    | **Agentnavn** | Agentens navn. |
    | **Organisation** | Den organisation, agenten tilhører. |
    | **Version** | Den version, agenten kører nu, og den version, den registrerede sig med. |
    | **Sidst set** | Hvornår agenten sidst var forbundet. |
    | **Målversion** | De udgivelser, du kan udrulle til denne agent, eller dens opdateringsstatus. |

3. Brug **Find og afgræns** for at indsnævre listen. Skriv i **Søg på agent, DID, organisation eller version**, eller filtrér efter **Organisationer**. Klik på **Nulstil filtre** for at fjerne alle filtre.

**Målversion** viser et af følgende:

| Værdi | Betydning |
|---|---|
| **Opdateret** | Der findes ingen nyere udgivelse til denne agent. |
| En liste over versioner | Nyere udgivelser, der passer til agentens operativsystem og arkitektur. |
| **Konfigureret** | En opdatering er tildelt, og agenten har endnu ikke startet den. |
| **OTA i gang** | Agenten er ved at anvende en opdatering eller gå tilbage til den forrige version. |

Et statusmærke i rækken viser, hvad agenten senest har rapporteret: **OTA konfigureret**, **OTA anvendes**, **OTA anvendt**, **OTA rulles tilbage**, **OTA rullet tilbage** eller **OTA mislykkedes**. Hold markøren over **OTA mislykkedes** for at læse fejlen.

Hvis appen ikke kan afgøre, hvilket operativsystem og hvilken arkitektur en agent kører på, viser den alle nyere udgivelser og beder dig selv vælge den rigtige. **Vælg alle** vælger ikke en sådan agent.

## Udrul en udgivelse { #deploy-a-release }

Trinnene står i guiden øverst på denne side.

For en agent, hvis operativsystem og arkitektur appen ikke kan afgøre, skal du selv vælge udgivelsen i **Målversion**.

Appen bekræfter med **OTA-konfigurationen er anvendt på N agenter.** og rapporterer derefter status, efterhånden som agenterne starter, bliver færdige eller fejler.

Agenter, der allerede har fået tildelt en opdatering eller er midt i en, springes over. Agenter uden en passende udgivelse springes også over, og det samme gælder agenter, hvis operativsystem og arkitektur appen ikke kan afgøre, når du ikke har valgt en udgivelse til dem. Appen melder dem med **N agenter blev sprunget over, fordi binærfilen ikke passer.**

Når en agent er færdig, viser dens række **OTA anvendt**, og **Version** viser den nye version.

## Planlæg en udrulning { #schedule-a-deployment }

Som standard viser **Udrulningsforløb** **Udrulning: Straks**, og agenterne starter opdateringen, så snart de læser den.

1. Klik på **Planlæg** i **Udrulningsforløb**.
2. Vælg en dato og derefter et klokkeslæt.
3. Vælg agenterne, og klik på **Anvend**.

Agenterne modtager opdateringskonfigurationen nu og starter opdateringen på det planlagte tidspunkt.

Klik på **Ryd** ved siden af **Planlæg** for at gå tilbage til en øjeblikkelig udrulning, før du klikker på **Anvend**.

## Ryd en opdateringskonfiguration { #clear-an-update-configuration }

Du kan trække en opdatering tilbage, som en agent ikke har startet. Rækken viser **Konfigureret**.

1. Klik på rydningsikonet ved siden af **Konfigureret** i agentens række.
2. Klik på **Ryd** i **Ryd OTA-konfiguration**.

Agenten modtager ikke længere opdateringsinstruktionen. Du kan ikke rydde en opdatering, mens rækken viser **OTA i gang**.

## Rollback { #rollback }

**Rul tilbage til forrige version** vises i **Udrulningsforløb**, men er midlertidigt utilgængelig. Du kan ikke starte et rollback fra appen.

En agent går stadig tilbage af sig selv, når en opdatering mislykkes, mens den bliver anvendt. Rækken viser derefter **OTA rullet tilbage** eller **OTA mislykkedes**.

Hvis du selv vil flytte en agent til en ældre udgivelse, skal du installere den udgivelse på enheden. Se [Installér Edge Agent](../devices/install-edge-agent.md).

## Relateret { #related }

- [Agentflag](../agent/flags.md)
