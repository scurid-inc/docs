# Event catalogue

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The events the Scurid Server, Edge Agents and the Scurid App exchange over MQTT.

!!! warning "Internal interface"
    These events are internal to Scurid components. They are listed for reference, for example to understand network traffic or log entries. They are not an integration surface: your systems cannot connect to this broker, and topics and payloads can change between releases. To receive device data in your own systems, use [customer data delivery](../data/mqtt/index.md).

## Two MQTT interfaces

The Scurid Server has two separate MQTT interfaces.

| | Customer data delivery | Internal events |
|---|---|---|
| Used by | Your systems | Edge Agents and the Scurid App |
| Carries | Device data records | Control and status events |
| Protocol | MQTT 3.1.1 or 5 over TLS | MQTT 5 over TLS |
| Port | The server's main port, usually 443 | 8883 by default (`-mqtt-listen`), and the server's main port |
| Authentication | Client certificate issued per subscriber | Credential issued to an agent or App user at login |
| Topics | `scurid/v1/data/…` | `scurid/<tenant>/<domain>/v<N>/…` |
| Documentation | [Receive device data over MQTT](../data/mqtt/index.md) | This page |

## Envelope

Every event has the same topic layout:

```
scurid/<tenant>/<domain>/v<N>/<entity>/<event>
```

| Segment | Value |
|---|---|
| `<tenant>` | The tenant of the publisher: a short lowercase name of up to 16 characters. |
| `<domain>`, `v<N>` | What the event is about, and the version of that domain. |
| `<entity>` | The DID the event concerns. `%`, `/`, `+` and `#` in it are percent-encoded. |
| `<event>` | The event name, in one or more segments. |

The MQTT payload is the event as a Protobuf message. Events use the CloudEvents binary mode for MQTT 5: the attributes travel as MQTT 5 properties.

| MQTT 5 property | Value |
|---|---|
| Content Type | `application/protobuf` |
| User property `specversion` | `1.0` |
| User property `id` | A ULID that identifies the event. |
| User property `source` | `/s/<tenant>` |
| User property `type` | `com.` followed by the full Protobuf message name, for example `com.scurid.events.ssh.v1.SshState`. |

Each event has exactly one publishing role. The broker enforces who can publish and subscribe:

| Role | Can reach |
|---|---|
| Server | Every event, in every tenant. |
| Agent | Only events about its own DID, in its own tenant. |
| App | Events of its own tenant. Server events go to administrators only. |

In the tables below, **Retained** means the broker keeps the latest message, so a new subscriber receives the current state at once.

## Agent events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `agent.v1.RuntimeFlags` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags` | Agent | Server | 1 | No | A snapshot of the agent's runtime flags, sent after they change and on reconnect until acknowledged. |
| `agent.v1.RuntimeFlagsAck` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/ack` | Server | Agent | 1 | No | Confirms that the server stored a runtime flags snapshot. |
| `agent.v1.RuntimeFlagsState` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/state` | Server | App | 1 | Yes | The latest stored runtime flags of an agent. |

## Identity events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `identity.v1.IdentityPending` | `scurid/{tenant_id}/identity/v1/{did}/pending` | Server | App | 1 | No | A device or agent identity is waiting for approval. |
| `identity.v1.IdentityStatus` | `scurid/{tenant_id}/identity/v1/{did}/status` | Server | App | 1 | No | The status of a device or agent identity changed, or its record was deleted. |

## Rotation events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `did.v1.RotationPolicy` | `scurid/{tenant_id}/did/v1/{did}/rotation-policy` | Server | Agent, App | 1 | Yes | The identity rotation policy of an agent identity. |
| `did.v1.RotationReported` | `scurid/{tenant_id}/did/v1/{did}/rotation-reported` | Agent | Server | 1 | No | The agent finished switching to a new identity. |
| `did.v1.IdentityRotated` | `scurid/{tenant_id}/did/v1/{did}/rotated` | Server | App | 1 | No | An agent now uses a new identity. |

## SSH events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `ssh.v1.SshState` | `scurid/{tenant_id}/ssh/v1/{agent_did}/state` | Server | Agent, App | 1 | Yes | The SSH session state the server stores for an agent. The agent starts or stops its tunnel from it. |
| `ssh.v1.SshReported` | `scurid/{tenant_id}/ssh/v1/{agent_did}/reported` | Agent | Server | 1 | No | The agent's report of its own SSH tunnel status. |

## Camera events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `camera.v1.StreamStarted` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/started` | Agent | Server | 1 | No | The agent started streaming one of its cameras. |
| `camera.v1.StreamEnded` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/ended` | Agent | Server | 1 | No | The agent stopped streaming one of its cameras, with the reason. |

## Data events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `data.v1.FlowAlert` | `scurid/{tenant_id}/data/v1/{agent}/flow-alert` | Server | App | 1 | No | A stream of an agent's device data needs attention, or no longer does. See [Monitor data flow](../data/monitor-data-flow.md#alerts). |

This event reports on data delivery. Device data records themselves do not travel as events: they use [customer data delivery](../data/mqtt/index.md).

## Log events

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `logs.v1.AgentlogRequest` | `scurid/{tenant_id}/logs/v1/{did}/agentlog-request` | Server | Agent | 1 | No | Asks an agent to send log entries from its running process. |

## Server events

Only administrators receive server events.

| Event | Topic | Publisher | Subscribers | QoS | Retained | Description |
|---|---|---|---|---|---|---|
| `server.v1.ServerInfo` | `scurid/{tenant_id}/server/v1/{platform}/info` | Server | App | 1 | Yes | The compute the server runs on and its version. |
| `server.v1.ServerTelemetry` | `scurid/{tenant_id}/server/v1/{platform}/telemetry` | Server | App | 0 | Yes | How the server is doing, every 10 seconds. |
| `server.v1.ServerAlert` | `scurid/{tenant_id}/server/v1/{platform}/alert` | Server | App | 1 | No | A threshold of the server was crossed, or no longer is. |

## See also

- [MQTT topics](mqtt-topics.md), for customer data delivery
- [Ports](ports.md)
