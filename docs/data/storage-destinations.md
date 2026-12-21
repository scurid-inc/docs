# Choose where device data goes

Each agent sends its data to one destination: a SQL database, a NoSQL database, or MQTT subscribers. You set the destination per agent in the Scurid App.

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

1. [Define a data structure](schemas.md) for the agent's data. InfluxDB does not use one.
2. Open **Devices > Agents** and select the agent.
3. Open the **Data Storage** tab.
4. Under **Data Destination**, choose **SQL**, **NoSQL** or **MQTT**.
5. Fill in the fields for your choice:

    | Destination | Fields |
    |---|---|
    | **SQL** | **Database Name**: CockroachDB. **Hosted Location**: **Cloud** or **On Premise**. **Data Schema Template**: one structure. **Data Storage Name**: the table name. |
    | **NoSQL**, MongoDB | **Database Name**: MongoDB. **Data Schema Template**: one or more structures. **Data Storage Name**: one or more names, separated by commas. |
    | **NoSQL**, InfluxDB | **Database Name**: InfluxDB. **Configuration Name**: the InfluxDB configuration to write to. |
    | **MQTT** | **Data Schema Template**: one structure and its **Version**. **Sign records**: on by default. |

6. Click **Update**.

A **Data Storage Name** can contain letters, digits and `_`.

For a database destination, the settings cannot be changed after you click **Update**. For MQTT, you can later choose another structure or version and turn **Sign records** on or off. The agent picks up the change without a restart.

After you set an agent to MQTT, [add a subscriber](mqtt/add-subscriber.md) to receive its data.

## Signed and unsigned records

**MQTT.** With **Sign records** on, the agent signs every record with the key of its DID, and subscribers can [verify the signature](mqtt/verify-signatures.md). The server refuses unsigned records from that agent. Turn the switch off to deliver records without a signature. They still carry the digest of their payload, a sequence number and the capture time, but they do not prove which device sent them.

**Databases.** The agent signs every row. The server checks the signature when it stores the row, except for rows stored in InfluxDB, which it does not check. A row whose signature does not verify is stored, counted as an invalid entry and reported in the app log, at most once a day for each agent. See [View stored device data](view-device-data.md). To refuse such rows instead, start the server with `-data-reject-invalid-signatures`. See [Server flags](../server/flags.md).
