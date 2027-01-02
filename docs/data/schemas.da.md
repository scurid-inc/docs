---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Definér datastrukturer { #define-data-structures }

Opret en datastruktur, der beskriver de felter, en enhed sender.

1. **Åbn Lagermetadata.** Åbn **Data > Lagermetadata**.
2. **Start en struktur.** Klik på **Ny datastruktur**.
3. **Giv den et navn.** Indtast et **Navn**. Appen giver ikke mulighed for at omdøbe en struktur senere.
4. **Tilføj felterne.** Tilføj dine felter til skabelonen i **Felter**. Lad den være uændret for en struktur i fri form.
5. **Opret den.** Klik på **Opret**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Storage Metadata", "title": "Lagermetadata", "body": [
    {"t": "select", "label": "Datastruktur", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "Ny datastruktur", "primary": true}]}]},
  {"nav": "Storage Metadata", "title": "Lagermetadata", "body": [
    {"t": "select", "label": "Datastruktur", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "Ny datastruktur", "primary": true, "hl": true}]}]},
  {"nav": "Storage Metadata", "title": "Lagermetadata", "body": [
    {"t": "text", "text": "Ny datastruktur"},
    {"t": "field", "label": "Navn", "value": "my_sensor", "hl": true},
    {"t": "text", "text": "Felter", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", …}", "mono": true}]},
  {"nav": "Storage Metadata", "title": "Lagermetadata", "body": [
    {"t": "text", "text": "Ny datastruktur"},
    {"t": "field", "label": "Navn", "value": "my_sensor"},
    {"t": "text", "text": "Felter", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true, "hl": true},
    {"t": "text", "text": "INT · STRING · DECIMAL · BOOL · FLOAT", "muted": true}]},
  {"nav": "Storage Metadata", "title": "Lagermetadata", "body": [
    {"t": "text", "text": "Ny datastruktur"},
    {"t": "field", "label": "Navn", "value": "my_sensor"},
    {"t": "text", "text": "Felter", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true},
    {"t": "buttons", "items": [{"label": "Annuller"}, {"label": "Opret", "primary": true, "hl": true}]}]}
]}
</script>

Du opretter en datastruktur én gang i Scurid App, tildeler den til agenter og gemmer en ny version, når felterne ændres.

I appen findes datastrukturer på siden **Lagermetadata**.

## Typebestemte strukturer og strukturer i fri form { #typed-and-free-form-structures }

En datastruktur er et JSON-objekt, der knytter hvert feltnavn til en type:

```json
{
  "agent_did": "STRING",
  "agent_timestamp": "INT",
  "agent_signature": "STRING",
  "agent_raw_data": "STRING",
  "temperature": "FLOAT",
  "status": "STRING"
}
```

De første fire felter er reserverede. Scurid udfylder dem for hver gemt række, så en enhed må ikke sende dem. Hvis du angiver dem, skal du beholde de typer, der er vist ovenfor.

| Slags | Felter | Hvad en enhed kan sende |
|---|---|---|
| **Typebestemt** | De reserverede felter plus dine egne. | Et fladt JSON-objekt med kun dine felter. Hver værdi skal passe til sin type. Felter kan udelades. |
| **Fri form** | Kun de reserverede felter. | Ethvert JSON-objekt uden de reserverede felter. |

### Felttyper { #field-types }

| Type | Accepterede værdier |
|---|---|
| `INT` | Et heltal inden for 64-bit-heltalsområdet. |
| `FLOAT` | Et tal. |
| `DECIMAL` | Et tal eller en streng med et decimaltal, så præcisionen bevares. |
| `STRING` | En streng. |
| `BOOL` | `true` eller `false`. |

`null` accepteres for alle typer.

### Feltnavne { #field-names }

Et feltnavn begynder med et bogstav eller `_` og indeholder kun bogstaver, cifre, `_` og `$`. To navne må ikke kun adskille sig ved store og små bogstaver.

## Opret en struktur { #create-a-structure }

Trinnene står i guiden øverst på denne side.

Skabelonen i **Felter** indeholder allerede de fire reserverede felter.

Appen bekræfter, at strukturen er gemt som version 1, og viser den med mærkatet **Typebestemt** eller **Fri form**.

## Redigér felter, og gem en ny version { #edit-fields-and-save-a-new-version }

En gemt version ændres aldrig. Når du redigerer felterne, oprettes den næste version under samme navn.

1. Åbn **Data > Lagermetadata**.
2. Vælg strukturen i **Datastruktur**.
3. Klik på **Rediger felter**.
4. Ændr felterne.
5. Klik på **Gem som ny version**.

Listen **Versioner** viser alle versioner med den nyeste først, og hvad hver enkelt har tilføjet (`+`), fjernet (`−`) eller givet en ny type (`~`). Vælg en post i **Version** for at se felterne i en tidligere version, og hvor mange agenter der bruger den.

Agenter beholder den version, de har fået tildelt. En ny version når ikke ud til en agent, før du tildeler den.

## Tildel en struktur til en agent { #assign-a-structure-to-an-agent }

Du tildeler en struktur, når du angiver agentens datadestination.

1. Åbn **Enheder > Agenter**, og vælg agenten.
2. Åbn fanen **Datalagring**.
3. Vælg strukturen under **Dataskemaskabelon**. For en MQTT-destination skal du også vælge dens **Version**.
4. Klik på **Opdater**.

Se [Vælg hvor enhedsdata sendes hen](storage-destinations.md) for de øvrige indstillinger på denne fane.

For en MQTT-destination kan du senere vende tilbage og vælge en anden struktur eller version. Hver post indeholder navnet og versionen på den struktur, den blev sendt under, så abonnenter kan skelne dem fra hinanden. For en databasedestination kan strukturen ikke ændres, efter at du har gemt den.

## Hvor strengt strukturer kontrolleres { #how-strictly-structures-are-checked }

| Destination | Rækker, der ikke passer til strukturen |
|---|---|
| MQTT | Afvises. Agenten afviser kaldet, så enheden ser fejlen. |
| SQL- eller NoSQL-database | Gemmes og rapporteres i app-loggen. Start serveren med `-strict-data-schemas` for at afvise dem og for at afvise strukturer med ugyldige feltnavne eller typer. |

Se [Serverflag](../server/flags.md).
