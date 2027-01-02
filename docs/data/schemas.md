---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Define data structures

Create a data structure that describes the fields a device sends.

1. **Open Storage Metadata.** Open **Data > Storage Metadata**.
2. **Start a structure.** Click **New data structure**.
3. **Name it.** Enter a **Name**. The App has no way to rename a structure later.
4. **Add the fields.** In **Fields**, add your fields to the template. Leave it unchanged for a free-form structure.
5. **Create it.** Click **Create**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [
    {"t": "select", "label": "Data structure", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "New data structure", "primary": true}]}]},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [
    {"t": "select", "label": "Data structure", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "New data structure", "primary": true, "hl": true}]}]},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [
    {"t": "text", "text": "New data structure"},
    {"t": "field", "label": "Name", "value": "my_sensor", "hl": true},
    {"t": "text", "text": "Fields", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", …}", "mono": true}]},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [
    {"t": "text", "text": "New data structure"},
    {"t": "field", "label": "Name", "value": "my_sensor"},
    {"t": "text", "text": "Fields", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true, "hl": true},
    {"t": "text", "text": "INT · STRING · DECIMAL · BOOL · FLOAT", "muted": true}]},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [
    {"t": "text", "text": "New data structure"},
    {"t": "field", "label": "Name", "value": "my_sensor"},
    {"t": "text", "text": "Fields", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true},
    {"t": "buttons", "items": [{"label": "Cancel"}, {"label": "Create", "primary": true, "hl": true}]}]}
]}
</script>

You create a data structure once in the Scurid App, assign it to agents, and save a new version when the fields change.

In the App, data structures are on the **Storage Metadata** page.

## Typed and free-form structures

A data structure is a JSON object that maps each field name to a type:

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

The first four fields are reserved. Scurid fills them for every stored row, so a device must not send them. If you list them, keep the types shown above.

| Kind | Fields | What a device can send |
|---|---|---|
| **Typed** | The reserved fields plus your own. | A flat JSON object with only your fields. Each value must fit its type. Fields can be left out. |
| **Free-form** | Only the reserved fields. | Any JSON object without the reserved fields. |

### Field types

| Type | Accepted values |
|---|---|
| `INT` | A whole number in the 64-bit integer range. |
| `FLOAT` | A number. |
| `DECIMAL` | A number, or a string holding a decimal number, to keep precision. |
| `STRING` | A string. |
| `BOOL` | `true` or `false`. |

`null` is accepted for every type.

### Field names

A field name starts with a letter or `_` and contains only letters, digits, `_` and `$`. Two names must not differ only in case.

## Create a structure

The steps are in the guide at the top of this page.

The template in **Fields** already holds the four reserved fields.

The App confirms that the structure was saved as version 1 and shows it with a **Typed** or **Free-form** badge.

## Edit fields and save a new version

A saved version never changes. Editing the fields creates the next version under the same name.

1. Open **Data > Storage Metadata**.
2. Choose the structure in **Data structure**.
3. Click **Edit fields**.
4. Change the fields.
5. Click **Save as new version**.

The **Versions** list shows every version, newest first, and what each one added (`+`), removed (`−`) or retyped (`~`). Choose an entry in **Version** to see the fields of an earlier version and how many agents use it.

Agents keep the version they were assigned. A new version does not reach an agent until you assign it.

## Assign a structure to an agent

You assign a structure when you set the agent's data destination.

1. Open **Devices > Agents** and select the agent.
2. Open the **Data Storage** tab.
3. Under **Data Schema Template**, select the structure. For an MQTT destination, also choose its **Version**.
4. Click **Update**.

See [Choose where device data goes](storage-destinations.md) for the other settings on this tab.

For an MQTT destination you can come back and choose another structure or version later. Each record carries the name and version of the structure it was sent under, so subscribers can tell them apart. For a database destination the structure cannot be changed after you save it.

## How strictly structures are checked

| Destination | Rows that do not fit the structure |
|---|---|
| MQTT | Refused. The agent rejects the call, so the device sees the error. |
| SQL or NoSQL database | Stored and reported in the app log. Start the server with `-strict-data-schemas` to refuse them, and to refuse structures with invalid field names or types. |

See [Server flags](../server/flags.md).
