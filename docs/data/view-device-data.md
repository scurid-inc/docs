---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# View stored device data

See how many records are stored in the database for an agent, and which ones failed signature verification.

1. **Open Device Data.** Open **Data > Device Data**.
2. **Open Database entries.** Select the **Database entries** tab.
3. **Choose the agent.** Choose the agent from the list on the right.
4. **Choose the period.** Choose the period with the date range picker on the left.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 0, "hl": 1}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true}]},
    {"t": "select", "value": "Line 01 Rover", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Total Database Entries:", "value": "1204"},
      {"label": "Valid Entries:", "value": "1204"}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true, "hl": true}]},
    {"t": "select", "value": "Line 01 Rover"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Total Database Entries:", "value": "1204"},
      {"label": "Valid Entries:", "value": "1204"}]}]}
]}
</script>

This page covers agents that store data in a SQL or NoSQL database. For agents that deliver to MQTT, see [Monitor data flow](monitor-data-flow.md).

## Open Device Data

The steps are in the guide at the top of this page.

To load new entries, click the refresh button next to the agent list.

## Database entries

The counters cover the chosen agent and period.

| Counter | Meaning |
|---|---|
| **Total Database Entries** | All rows stored for the agent. |
| **Valid Entries** | Rows whose signature verifies against the agent's identity. |
| **Invalid Entries** | Rows whose signature does not verify. |

## Invalid entries

When there are invalid entries, they are listed under **Invalid Entries**. Expand an entry to see its details.

| Field | Meaning |
|---|---|
| **Row Number** | The row's number in the database. |
| **Full Entry Data** | The data as stored. |
| **Signature** | The signature sent with the row. |
| **Data Collection Timestamp** | When the agent collected the data. |
| **Time Updated on Server** | When the server stored the row. |

An invalid entry means the stored data does not match what the agent signed, or the row was signed with a different key. By default the server stores such rows and reports them in the app log. To refuse them, start the server with `-data-reject-invalid-signatures`. See [Server flags](../server/flags.md).

## See also

- [Choose where device data goes](storage-destinations.md)
- [App and identity logs](../app/logs.md)
