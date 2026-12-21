# API overview

Scurid's APIs are gRPC services defined with Protocol Buffers. The Edge Agent exposes a local API to software on the device, and the Scurid Server exposes the APIs the App and agents use.

Use the agent's local API when your software runs on the device and needs an identity, a signature, or a way to send data. Use the server API when you build a tool that manages agents, identities or data from outside the device.

## Endpoints

| API | Address | Transport | Authentication |
|---|---|---|---|
| Agent local API | `localhost:4040` on the device | gRPC without TLS | None |
| Server API | `<server host>:443` | gRPC over TLS | Token in the `authorization` metadata key. See [Authentication](authentication.md) |

The server's TLS certificate is issued by the Scurid CA. To verify it, your client needs the Scurid CA certificate. Download it in the Scurid App under **Settings > General**, in the **Scurid CA certificate** row. Connect with a host name or IP address that is listed in the server certificate; see [Server configuration file](../reference/server-config.md).

Both APIs return standard gRPC status codes. See [Errors](errors.md).

## Agent local API

The Edge Agent serves `edgeagentapis.v1.ScuridEdgeAgentAPI` on `localhost:4040`. Change the address and port with the `-address` and `-port` [agent flags](../agent/flags.md).

| Group | Methods |
|---|---|
| Identity | `CreateDeviceIdentity`, `GetDeviceIdentity`, `RegisterDeviceIdentity`, `DeleteDeviceDID` |
| Signatures | `SignWithIdentity`, `VerifySignature`, `SignBytePayloadWithIdentity`, `VerifyBytePayloadWithIdentity` |
| Device data | `SendDeviceData`, `SendDeviceDataWithCustomFields` |
| Files | `DownloadFiles`, `UploadFiles` |
| Agent | `GetScuridEdgeAgentVersion`, `GetAgentInfo`, `GetDeviceUsers`, `GetToken` |

The local API supports gRPC server reflection, so you can explore it with a tool such as [grpcurl](https://github.com/fullstorydev/grpcurl):

```shell
# List the services
grpcurl -plaintext localhost:4040 list

# Get the agent version
grpcurl -plaintext localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/GetScuridEdgeAgentVersion
```

For every message and field, see the [Scurid Edge Agent reference](grpc/edgeAgent.md). Microcontrollers use the [MicroScurid-C SDK](grpc/microscurid.md) instead of the local API.

!!! warning
    The local API has no authentication. Any process that can reach the port can use the device's identity. Keep it on `localhost`.

## Server API

The Scurid Server serves its gRPC services on port 443.

| Service | Used for | Reference |
|---|---|---|
| `auth.v1.Auth` | Log in, refresh, verify and revoke tokens | [Auth](grpc/auth.md) |
| `scuridplatformagentapi.v1.ScuridPlatformAgentAPI` | Identities, device registration and file transfer | [Platform API](grpc/platformapi.md) |
| `platform.v2.Platform` | Agents and their configuration | [Platform API v2](grpc/platformapiv2.md) |
| `platform.v2.Subsystems` | Users, logs, integrations and other server settings | [Platform API v2](grpc/platformapiv2.md) |
| `platformInternal.AgentManagement` and related services | Calls the Edge Agent makes to the server | [Platform Internal](grpc/platform-internals.md) |

The message types these services share are described in [Device Context](grpc/deviceContext.md), [Device Data](grpc/deviceData.md), [Logs](grpc/logapi.md), [Certificate](grpc/certificate.md), [Integration](grpc/integration.md) and [Signature](grpc/signature.md).

Every call needs a token, except logging in and the calls a new user or device makes before it has one. What a token may do depends on the [role](../app/user_group_mgmt.md) of the user it belongs to.

Device data is also available over MQTT on the same port. See [Receive data over MQTT](../data/mqtt/index.md).

## Client libraries

!!! note "Draft"
    This section is being written.

## Versioning

The version of an API is part of its Protocol Buffers package name, for example `auth.v1` or `platform.v2`. The full method name that a client calls includes it: `/auth.v1.Auth/Login`.

Both versions of the Platform API are served at the same time: `scuridplatformagentapi.v1` and `platform.v2`.

Edge Agents from v26.1.3.0 send their version to the server with their calls. Older agents do not send a session token and are accepted only for a limited notice period. See the `-agent-require-tokens` and `-agent-token-deadline` [server flags](../server/flags.md).
