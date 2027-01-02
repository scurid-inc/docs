# Send data from a device

Call the Edge Agent's local API to send device data. The agent signs it and forwards it to the Scurid Server, which stores it in a database or delivers it to MQTT subscribers.

## Before you begin

- [Install the Edge Agent](../devices/install-edge-agent.md) on the device and [approve it](../devices/approve-devices.md).
- [Define a data structure](schemas.md) for the data the device sends.
- [Choose where the agent's data goes](storage-destinations.md).
- Have the agent's DID at hand, as shown for the agent in the Scurid App.

Your application talks to the agent over gRPC on the device itself. By default the agent listens on `localhost:4040`. The `-address` and `-port` [agent flags](../agent/flags.md) change this.

## Send a record

Call `SendDeviceDataWithCustomFields` on the `ScuridEdgeAgentAPI` service. Each entry of `data` is one row: a JSON object, sent as a string.

| Field | Description |
|---|---|
| `agentDID` | The DID of the agent on this device. |
| `data` | One or more rows. Each row is a JSON object in a string. |
| `influxData` | For an InfluxDB destination only: `tags` and `fields` instead of `data`. |

This example sends one row with [grpcurl](https://github.com/fullstorydev/grpcurl#installation). On macOS, install it with `brew install grpcurl`:

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

A successful call returns:

```json
{
  "result": true
}
```

To call the API from your own code, generate a client from the [Edge Agent API](../api/grpc/edgeAgent.md) definition.

### Rules for a row

A row must fit the agent's [data structure](schemas.md):

- It is one JSON object.
- It must not contain `agent_did`, `agent_timestamp`, `agent_signature` or `agent_raw_data`. Scurid sets these.
- For a typed structure, it can only contain fields the structure defines, and each value must fit the type of its field. Fields can be left out, and `null` fits every type. Nested objects and arrays are not supported.
- For a free-form structure, any JSON object without the four reserved fields is accepted.

### Send to InfluxDB

For an agent that stores its data in InfluxDB, send `influxData` instead of `data`. Tags are strings. A field value is one of `intValue`, `doubleValue`, `stringValue` or `boolValue`.

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "influxData": {
    "tags": {"line": "a1"},
    "fields": {"temperature": {"doubleValue": 21.5}}
  }
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

## What the agent does with it

What happens next depends on the agent's destination.

| Destination | What the agent does | When the call returns |
|---|---|---|
| SQL or NoSQL database | Signs each row with the agent's identity key and sends it to the server. The server stores it in the database. | After the server answers. |
| MQTT | Checks each row against the data structure, builds a [data record](mqtt/message-format.md) with a sequence number and capture time, signs it, and writes it to an outbox on the device's disk. It then uploads the records and removes each one once the server confirms it is stored. | As soon as the rows are on disk. |

For MQTT, one call stores all of its rows or none of them.

## When the device is offline

**MQTT destination.** The agent keeps accepting data. Records wait in the outbox on disk and survive a restart of the agent or the device. When the connection returns, the agent uploads them in order, and the server drops any record it already has.

The agent must have connected to the server once after you set its destination to MQTT. It receives its data structure from the server and keeps it for use offline.

**Database destination.** There is no outbox. The call fails when the agent cannot reach the server, and your application has to send the row again.

## When the outbox is full

The outbox holds up to 256 MiB for each data structure version. When a call does not fit, the agent stores nothing from that call and returns an error.

| gRPC status | Meaning | What to do |
|---|---|---|
| `RESOURCE_EXHAUSTED` | The outbox is full. | Keep the data and retry after the agent has uploaded its backlog. |
| `INVALID_ARGUMENT` | A row does not fit the data structure. The message names the row and the field. | Fix the row, or [save a new version](schemas.md#edit-fields-and-save-a-new-version) of the structure and assign it to the agent. |

You can see how full an agent's outbox is in [Monitor data flow](monitor-data-flow.md).

## See also

- [Define data structures](schemas.md)
- [Choose where device data goes](storage-destinations.md)
- [Receive device data over MQTT](mqtt/index.md)
- [Edge Agent API reference](../api/grpc/edgeAgent.md)
