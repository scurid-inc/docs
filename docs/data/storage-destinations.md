---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Choose where device data goes

Set where an agent sends its data: a SQL database, a NoSQL database, or MQTT subscribers.

1. **Open an agent.** Open **Devices > Agents** and select the agent.
2. **Open Data Storage.** Open the **Data Storage** tab.
3. **Choose the destination.** Under **Data Destination**, choose **SQL**, **NoSQL** or **MQTT**.
4. **Fill in the fields.** Fill in the fields for your choice. For **MQTT**, select the **Data Schema Template** and its **Version**.
5. **Save.** Click **Update**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agents", "body": [{"t": "chips", "items": ["Approved   3", "Pending   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 0, "hl": 5}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 5}, {"t": "text", "text": "Data Destination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": -1, "hl": 2}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 5}, {"t": "text", "text": "Data Destination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Data Schema Template", "value": "my_sensor", "hl": true}, {"t": "select", "label": "Version", "value": "v1 · latest"}]},
  {"nav": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Data Schema Template", "value": "my_sensor"}, {"t": "switch", "label": "Sign records", "on": true}, {"t": "buttons", "items": [{"label": "Update", "primary": true, "hl": true}]}]}
]}
</script>

You set the destination per agent in the Scurid App.

## Destinations at a glance

| Destination | Database | Data goes to | Use it when |
|---|---|---|---|
| **SQL** | CockroachDB | A table in your database, one row per record. | You query device data with SQL. |
| **NoSQL** | MongoDB | Your MongoDB database, under one or more storage names. | You store documents of several structures. |
| **NoSQL** | InfluxDB | A bucket, as tagged time-series points. | You store measurements over time. |
| **MQTT** | None | Your own systems, over MQTT from the Scurid Server. | Another system consumes the data as it arrives. See [Receive device data over MQTT](mqtt/index.md). |

An agent has exactly one destination. An agent set to MQTT does not also write to a database, and the destination type cannot be changed after you save it.

## Configure storage on the server

A database destination needs a connection to that database first. MQTT needs no storage configuration.

1. Open **Settings > Storage**.
2. On the card of your database, click **Self-hosted** or **Cloud-hosted**.
3. Fill in the connection, as described below.

## CockroachDB

On the **CockroachDB** card, click **Self-hosted** and fill in:

| Field | Description |
|---|---|
| **Database Name** | The database to store device data in. |
| **Database Url** | The address of the database. |
| **Username** | The database user. |
| **Password** | The password of that user. |
| **Alias/Name** | A name for this connection in the App. |

Click **Save**.

## MongoDB

On the **MongoDB** card, click **Self-hosted** and fill in:

| Field | Description |
|---|---|
| **Database Name** | The database to store device data in. |
| **Database Url** | The address of the database. |
| **Username** | The database user. |
| **Password** | The password of that user. |
| **Alias/Name** | A name for this connection in the App. |
| **Max Pool Size** | The largest number of connections the server opens. |
| **ConnectTimeout (ms)** | How long the server waits for a connection, in milliseconds. |
| **Auth Source** | The database that holds the user, for example `admin`. |

Click **Save**.

## InfluxDB

InfluxDB connections are named configurations. An agent is assigned one configuration.

On the **InfluxDB** card, click **Self-hosted**, choose **Create new configuration** and fill in:

| Field | Description |
|---|---|
| **Database URL** | The address of the InfluxDB server. |
| **Server Token** | An InfluxDB API token. |
| **Config Name** | A name for this configuration. Names are unique. |
| **Bucket Name** | The bucket to write to. |
| **Organization** | The InfluxDB organization. |
| **Retention Period Hours** | How long InfluxDB keeps the data, in hours. |

Click **Add configuration**.

## Cloud-hosted databases

!!! note "Draft"
    This section is being written.

## Set the destination for an agent

The steps are in the guide at the top of this page.

Before you set the destination, [define a data structure](schemas.md) for the agent's data. InfluxDB does not use one.

The fields depend on the destination you choose:

| Destination | Fields |
|---|---|
| **SQL** | **Database Name**: CockroachDB. **Hosted Location**: **Cloud** or **On Premise**. **Data Schema Template**: one structure. **Data Storage Name**: the table name. |
| **NoSQL**, MongoDB | **Database Name**: MongoDB. **Data Schema Template**: one or more structures. **Data Storage Name**: one or more names, separated by commas. |
| **NoSQL**, InfluxDB | **Database Name**: InfluxDB. **Configuration Name**: the InfluxDB configuration to write to. |
| **MQTT** | **Data Schema Template**: one structure and its **Version**. **Sign records**: on by default. |

A **Data Storage Name** can contain letters, digits and `_`.

For a database destination, the settings cannot be changed after you click **Update**. For MQTT, you can later choose another structure or version and turn **Sign records** on or off. The agent picks up the change without a restart.

After you set an agent to MQTT, [add a subscriber](mqtt/add-subscriber.md) to receive its data.

## Signed and unsigned records

**MQTT.** With **Sign records** on, the agent signs every record with the key of its DID, and subscribers can [verify the signature](mqtt/verify-signatures.md). The server refuses unsigned records from that agent. Turn the switch off to deliver records without a signature. They still carry the digest of their payload, a sequence number and the capture time, but they do not prove which device sent them.

**Databases.** The agent signs every row. The server checks the signature when it stores the row, except for rows stored in InfluxDB, which it does not check. A row whose signature does not verify is stored, counted as an invalid entry and reported in the app log, at most once a day for each agent. See [View stored device data](view-device-data.md). To refuse such rows instead, start the server with `-data-reject-invalid-signatures`. See [Server flags](../server/flags.md).
