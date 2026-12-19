# MQTT topics

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The topic layout for customer data delivery. To connect and subscribe, see [Connect an MQTT client](../data/mqtt/connect-client.md).

## Customer data topics

Every record is published on a topic with this layout:

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

For example:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

One topic carries one stream: the records of one agent for one version of a data structure, in `seq` order.

## Topic segments

| Segment | Value |
|---|---|
| `scurid/v1/data` | Fixed prefix. |
| `<organization>` | The subscriber's organization. `_` for agents that belong to no organization. |
| `<agent DID>` | The DID of the agent that produced the record, for example `did:scurid:0x…`. |
| `<schema alias>` | The name of the data structure the record follows. |
| `<schema version>` | The version of that data structure, as a number. |

If a DID or schema alias contains `/`, `+` or `#`, each of those characters is replaced by `_` in the topic. The record itself carries the unchanged values.

## Wildcards

A subscriber can only subscribe inside its own organization. The filter must start with `scurid/v1/data/<organization>/` and name at least one more level.

| Filter | Receives |
|---|---|
| `scurid/v1/data/<organization>/#` | Every record the subscriber is allowed to receive. |
| `scurid/v1/data/<organization>/<agent DID>/#` | Every stream of one agent. |
| `scurid/v1/data/<organization>/+/<schema alias>/#` | One data structure, from every agent and in every version. |
| `scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>` | One stream. |

These filters are refused:

| Filter | Why |
|---|---|
| `#` | It reaches outside the organization. |
| `scurid/v1/data/#` | It reaches other organizations. |
| `scurid/v1/data/<organization>` | It names no level below the organization. |
| `scurid/v1/data/<another organization>/#` | It belongs to another organization. |
| `$share/<group>/…` | Shared subscriptions are not available. |

A filter only selects among the agents assigned to the subscriber. Subscribing to `#` under your organization does not deliver data of agents the administrator did not assign to you.

Records on topics you have not subscribed to wait on the server, within the [retention period](../data/mqtt/delivery-and-retention.md).

Other rules:

| Rule | Value |
|---|---|
| Publishing | Refused. The connection is read-only. |
| Maximum QoS | 1 |
| Retained messages | Not used. |

## User properties

With MQTT 5, each message carries these user properties and a content type.

| Property | Value |
|---|---|
| `agent` | The agent's DID as text. |
| `schema` | The schema alias. |
| `schemaVersion` | The schema version. |
| `seq` | The record's sequence number. |
| `signed` | `true` when the record carries a signature, otherwise `false`. |

| Subscriber's message format | Content type |
|---|---|
| Protobuf | `application/x-protobuf` |
| JSON | `application/json` |

## See also

- [Message format](../data/mqtt/message-format.md)
- [Delivery and retention](../data/mqtt/delivery-and-retention.md)
- [Event catalogue](events.md), for the internal events Scurid components exchange
