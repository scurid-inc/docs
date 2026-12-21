# Definér datastrukturer { #define-data-structures }

En datastruktur beskriver de felter, en enhed sender. Du opretter den én gang i Scurid App, tildeler den til agenter og gemmer en ny version, når felterne ændres.

I appen findes datastrukturer på siden **Storage Metadata**.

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
| **Typed** | De reserverede felter plus dine egne. | Et fladt JSON-objekt med kun dine felter. Hver værdi skal passe til sin type. Felter kan udelades. |
| **Free-form** | Kun de reserverede felter. | Ethvert JSON-objekt uden de reserverede felter. |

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

1. Åbn **Data > Storage Metadata**.
2. Klik på **New data structure**.
3. Indtast et **Name**. Appen giver ikke mulighed for at omdøbe en struktur senere.
4. Tilføj dine felter til skabelonen i **Fields**. Skabelonen indeholder allerede de fire reserverede felter. Lad den være uændret for en struktur i fri form.
5. Klik på **Create**.

Appen bekræfter, at strukturen er gemt som version 1, og viser den med mærkatet **Typed** eller **Free-form**.

## Redigér felter, og gem en ny version { #edit-fields-and-save-a-new-version }

En gemt version ændres aldrig. Når du redigerer felterne, oprettes den næste version under samme navn.

1. Åbn **Data > Storage Metadata**.
2. Vælg strukturen i **Data structure**.
3. Klik på **Edit fields**.
4. Ændr felterne.
5. Klik på **Save as new version**.

Listen **Versions** viser alle versioner med den nyeste først, og hvad hver enkelt har tilføjet (`+`), fjernet (`−`) eller givet en ny type (`~`). Vælg en post i **Version** for at se felterne i en tidligere version, og hvor mange agenter der bruger den.

Agenter beholder den version, de har fået tildelt. En ny version når ikke ud til en agent, før du tildeler den.

## Tildel en struktur til en agent { #assign-a-structure-to-an-agent }

Du tildeler en struktur, når du angiver agentens datadestination.

1. Åbn **Devices > Agents**, og vælg agenten.
2. Åbn fanen **Data Storage**.
3. Vælg strukturen under **Data Schema Template**. For en MQTT-destination skal du også vælge dens **Version**.
4. Klik på **Update**.

Se [Vælg hvor enhedsdata sendes hen](storage-destinations.md) for de øvrige indstillinger på denne fane.

For en MQTT-destination kan du senere vende tilbage og vælge en anden struktur eller version. Hver post indeholder navnet og versionen på den struktur, den blev sendt under, så abonnenter kan skelne dem fra hinanden. For en databasedestination kan strukturen ikke ændres, efter at du har gemt den.

## Hvor strengt strukturer kontrolleres { #how-strictly-structures-are-checked }

| Destination | Rækker, der ikke passer til strukturen |
|---|---|
| MQTT | Afvises. Agenten afviser kaldet, så enheden ser fejlen. |
| SQL- eller NoSQL-database | Gemmes og rapporteres i app-loggen. Start serveren med `-strict-data-schemas` for at afvise dem og for at afvise strukturer med ugyldige feltnavne eller typer. |

Se [Serverflag](../server/flags.md).
