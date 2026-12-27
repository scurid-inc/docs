---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Monitor data flow

See whether each agent's data is reaching the server and its subscribers, and where it is held up when it is not.

1. **Open Device Data.** Open **Data > Device Data**.
2. **Open Data flow.** Select the **Data flow** tab.
3. **Filter by agent.** To show one agent only, choose it under **Agent**. The default is **All agents**.
4. **Open a stream.** Click a stream to follow its records from the agent to each subscriber.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 0, "hl": 3}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 3},
    {"t": "select", "label": "Agent", "value": "All agents", "hl": true},
    {"t": "text", "text": "Streams", "muted": true},
    {"t": "rows", "items": [
      {"label": "Line 01 Rover · my_sensor v1", "value": "Flowing"},
      {"label": "Inspection arm · my_sensor v1", "value": "Idle"}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [
    {"t": "tabs", "items": ["Video batches", "Database entries", "MQTT delivery", "Data flow"], "on": 3},
    {"t": "select", "label": "Agent", "value": "All agents"},
    {"t": "text", "text": "Streams", "muted": true},
    {"t": "rows", "items": [
      {"label": "Line 01 Rover · my_sensor v1", "value": "Flowing", "hl": true},
      {"label": "Inspection arm · my_sensor v1", "value": "Idle"}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Data flow covers agents whose destination is MQTT. A **stream** is one agent's records for one version of a data structure. For agents that store data in a database, see [View stored device data](view-device-data.md).

## Open Data flow

You need to be an administrator.

The steps are in the guide at the top of this page.

The view refreshes while it is open. The tiles at the top summarize the streams shown:

| Tile | Meaning |
|---|---|
| **Streams** | The number of streams, and how many are flowing, buffering or idle. |
| **Need attention** | Streams in a state that needs action: stalled, outbox full, rejecting, lagging, offline or expiring. |
| **Stored · 24 h** | Records and payload bytes the server stored in the last 24 hours. |
| **Waiting on agents** | Records in the agents' outboxes that the server has not confirmed yet. |

## Stream states

Each stream in the **Streams** list has one state. When several apply, the App shows the first one in this table.

| State | Meaning | What to do |
|---|---|---|
| **Outbox full** | The agent's outbox is at least 95% full. The agent refuses new data from the device. | Restore the agent's connection to the server so it can upload its backlog. |
| **Stalled at agent** | Records wait on the agent and the server confirmed none of them for 5 minutes, or the agent stopped reporting with records waiting. | Check that the agent is running and can reach the server. |
| **Rejecting** | Records were refused in the last 5 minutes: by the server (signature, data structure, or unsigned when signing is required), or by the agent because rows did not fit the data structure. | Compare what the device sends with the agent's [data structure](schemas.md) and its **Sign records** setting. |
| **Retention at risk** | A subscriber's oldest waiting record has used 80% of the retention period. It expires unread unless the subscriber catches up. | Bring the subscriber back online, or [extend the retention period](mqtt/delivery-and-retention.md#set-the-retention-period) for new records. |
| **Subscriber offline** | A subscriber is disconnected and records wait for it. | Reconnect the subscriber's MQTT client. |
| **Subscriber lagging** | A connected subscriber is more than 5 minutes behind. | Check that the client acknowledges messages and keeps up with the rate. |
| **Buffering on agent** | Records wait in the agent's outbox and uploads are progressing. | Nothing. This is normal after an outage. |
| **Flowing** | Records arrived in the last 5 minutes and nothing above applies. | Nothing. |
| **Idle** | Nothing is waiting and nothing arrived for 5 minutes. | Nothing, unless you expect data. |

States are worked out from what the server and the agent report. An agent reports the state of its outbox about every 30 seconds.

## Stream detail

Click a stream to follow its records from the agent to each subscriber. The header shows the state, since when, and the reason.

| Tile | Meaning |
|---|---|
| **Agent** | Records waiting in the agent's outbox, the age of the oldest one, and how full the outbox is. Shows *no report from this agent* for an agent that does not report its outbox. |
| **Server** | Records stored per second over the last 5 minutes, records stored in the last 24 hours, and records refused. |
| **Data log** | Records the server currently keeps for subscribers, the age of the oldest one, and the retention period. |
| **Subscribers** | The number of subscribers of this agent, how many are up to date and how many are offline. |

The **Subscribers** card lists each subscriber of the stream with a badge:

| Badge | Meaning |
|---|---|
| **Up to date** | Connected, and it has acknowledged every stored record. |
| **Behind** | Connected, with records it has not acknowledged yet. The row shows how many, and when the oldest one expires. |
| **Offline** | Not connected. |

Each row also shows the highest `seq` the subscriber acknowledged, its delivery rate, and how many records were sent again because they were not acknowledged.

The **Records stored** chart shows records stored over the last **2 days**, **7 days** or **30 days**. Below it are the totals for the last 24 hours: records stored, refused and sent twice. Records sent twice are duplicates an agent uploaded again after a reconnect. The server drops them.

## Subscriber delivery

The **MQTT delivery** tab shows the same data from a subscriber's point of view.

1. Open **Data > Device Data**.
2. Select the **MQTT delivery** tab.
3. Choose the subscriber under **Subscriber**.

The header shows whether the subscriber is connected, the state of its certificate, and for a connected subscriber its address and MQTT version.

| Tile | Meaning |
|---|---|
| **Last delivered** | When the subscriber last acknowledged a record. |
| **Waiting** | Records stored for the subscriber that it has not acknowledged. |
| **Today** | Records and payload bytes acknowledged since midnight UTC. |
| **Rate** | Records per second over the last 5 minutes. |
| **Skipped** | Records the subscriber did not receive because they expired first or were refused at upload, counted since the server started. |

**Recent data** lists the latest records of the subscriber's agents, newest first. Each record shows its capture time, agent, data structure, `seq` and payload, with two badges:

| Badge | Meaning |
|---|---|
| **Verified**, **Unsigned** or **Signature invalid** | The result of checking the record's signature. |
| **Delivered** or **Waiting** | Whether the subscriber has acknowledged the record. |

Click a record to see its full payload and topic.

## One agent's delivery

For an agent whose data destination is MQTT, the agent's **Overview** tab follows its records from the device to each subscriber. The tab calls subscribers **Customer systems**.

1. Open **Devices > Agents** and select the agent.
2. Select the **Overview** tab.

The tab refreshes every 10 seconds while it is open. It shows one of three views:

| Heading | Shown when | What you see |
|---|---|---|
| **Data is flowing.** or **Online, no new data.** | The agent is online: the server stored a record from it in the last minute, or the agent reported its outbox in the last 90 seconds. | **Now**, the records stored per second. **Delivered today**. **Waiting**, the records on the agent and on the server together. Below, the path from the agent through the server to each subscriber, the **Streams** list and **Stored · last 24 hours**. |
| *N* **records not yet delivered.** | The agent is offline and records wait on the agent or on the server. | **On the device** and **On the server**, the records waiting in each place. **Expires**, the time until the first waiting record expires. Below, where the records wait, for the agent and for each subscriber. |
| **All caught up.** | The agent is offline and no record waits. | **Stored · last 24 hours**, **Last record stored**, **Customer systems** and **Kept for customers**, the retention period. |

The two offline views also show the number of records **lost**. A record is lost when the agent dropped it before the server confirmed it, when the agent refused it because its outbox was full, or when a subscriber can no longer receive it because it expired first or the server refused it at upload.

## Alerts

The server raises an alert when a stream enters one of these conditions and clears it when the condition ends. Each change appears once as a notification in the Scurid App, with **Device Data** as its source.

| Notification | Raised when | Cleared with |
|---|---|---|
| *Agent* stopped uploading | Records wait on the agent and none was confirmed for 5 minutes. | *Agent* is uploading again |
| *Agent* data refused | Records are being refused. | *Agent* data accepted again |
| *Agent* outbox nearly full | The agent's outbox is at least 80% full. | *Agent* outbox has room again |
| *Subscriber* is behind on *agent* | A connected subscriber is more than 5 minutes behind. | *Subscriber* caught up on *agent* |
| *Agent* records expire unread | A subscriber's oldest waiting record has used 80% of the retention period. | *Agent* records no longer at risk |

A disconnected subscriber shows as **Subscriber offline** in the view but raises no notification of its own. If it stays away, you get the *records expire unread* notification before its data is lost.

See [Notifications](../operations/notifications.md).

## Prometheus metrics

The server exposes these metrics on its `/metrics` endpoint. See [Server metrics](../monitoring.md) for how to scrape it.

| Metric | Type | Labels | Description |
|---|---|---|---|
| `scurid_data_ingest_records_total` | Counter | `result` | Records uploaded by agents, by result: `stored`, or why they were refused (`invalid`, `signature`, `schema`, `unsigned`, `duplicate`). |
| `scurid_data_ingest_bytes_total` | Counter | | Payload bytes of stored records. |
| `scurid_data_delivered_records_total` | Counter | | Records acknowledged by MQTT subscribers. |
| `scurid_data_delivered_bytes_total` | Counter | | Payload bytes of records acknowledged by MQTT subscribers. |
| `scurid_data_streams` | Gauge | `state` | Streams by flow state, for example `FLOW_STATE_FLOWING`. |
| `scurid_data_agent_outbox_pending_records` | Gauge | | Records waiting in agents' outboxes, as last reported. |
| `scurid_data_subscriber_lag_records` | Gauge | `subscriber` | Records stored and not yet acknowledged, by subscriber ID. |
| `scurid_data_stage_seconds` | Histogram | `stage` | Time spent per stage on the server: `signature`, `schema`, `commit` and `send`. |

Useful alert conditions:

- `scurid_data_streams{state="FLOW_STATE_STALLED_AT_AGENT"} > 0`
- `scurid_data_streams{state="FLOW_STATE_RETENTION_AT_RISK"} > 0`
- `scurid_data_subscriber_lag_records` rising for a subscriber over time
