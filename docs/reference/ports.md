# Ports

The network ports the Scurid Server and Edge Agent use.

All connections are opened towards the Scurid Server. The server does not open connections to agents or to the Scurid App, so devices need no inbound ports.

## Server

### Inbound

| Port | Protocol | From | Used for | Set by |
|---|---|---|---|---|
| 443 | TCP, TLS | Edge Agents, Scurid App, API clients, MQTT subscribers | gRPC APIs, and MQTT on the same port. See [Port 443](#port-443) | Fixed |
| 8883 | TCP, MQTT over TLS | Edge Agents, Scurid App | Live events, such as SSH session state and identity status | `-mqtt-listen` |
| 2200 | TCP, SSH | Edge Agents | Reverse SSH connections from agents, for [SSH to a device](../app/ssh.md) | `-sshport` |
| 2201 | TCP, SSH | Scurid App | SSH sessions from the App to a device | `-multiplexport` |
| 8888 | TCP, TLS | MicroScurid devices | Identity registration and verification for microcontrollers | `-tcp` |
| 8081 | TCP, HTTP | Prometheus | [Server metrics](../monitoring.md) at `/metrics`. Listens on `localhost` by default | `Monitoring` in the [configuration file](server-config.md) |
| Your choice, for example 8322 | TCP, RTSPS | Scurid App, video clients | Video playback over TLS. Off by default | `-video-rtsps-listen` |
| Your choice, for example 8554 | TCP, RTSP | Video clients | Video playback without encryption. Off by default | `-video-rtsp-listen` |

Flags are described in [Server flags](../server/flags.md).

The server also listens on the following ports. Nothing outside the server host needs them. Block them at your firewall.

| Port | Protocol | Notes |
|---|---|---|
| 8080 | TCP, HTTP | Internal use only. Keep it closed to the network |
| 8443 | TCP, HTTPS | Internal use only. Keep it closed to the network |
| Assigned by the operating system | TCP, SSH | One port for each agent with an SSH connection. The App reaches agents through port 2201 instead |

### Port 443

Port 443 accepts TLS connections and routes each one by the ALPN protocol the client offers:

| ALPN | Routed to | Clients |
|---|---|---|
| `h2` | gRPC APIs | Scurid App, Edge Agents, your API clients |
| `mqtt` | MQTT broker for device data. Requires a client certificate | Your MQTT subscribers. See [Connect an MQTT client](../data/mqtt/connect-client.md) |
| `scurid-events` | MQTT broker for live events | Scurid components |

A client that offers no ALPN is routed by the first bytes it sends: an HTTP/2 connection goes to gRPC and an MQTT `CONNECT` packet goes to the device data broker. TLS 1.2 is the minimum version.

### Outbound

| Destination | Port | Used for |
|---|---|---|
| Scurid SSI service (`-scuridservice`) | 443 | Identity registration and the server's TLS certificate |
| Systems you configure | As configured | Integrations such as [hawkBit](../integrate/hawkbit.md) and [ThingWorx](../integration/integration-thingworx.md), your databases, and RTSP destinations you publish video to |

## Edge Agent

### Outbound

| Destination | Port | Protocol | Used for |
|---|---|---|---|
| Scurid Server | 443 | TCP, TLS (gRPC) | Registration, login, configuration sync, device data, files and logs. Set with `-spaaddr` |
| Scurid Server | 8883 | TCP, MQTT over TLS | Live events from the server |
| Scurid Server | 2200 | TCP, SSH | Reverse SSH connection, opened when an SSH session is requested. Set with `-sshport` |
| IP camera | As configured | TCP, RTSP or RTSPS | Video capture, when a [camera is connected](../video/camera-setup.md) |

### Local

| Address | Protocol | Used for |
|---|---|---|
| `localhost:4040` | gRPC, no TLS | The agent's local API for software on the device. Set with `-address` and `-port` |
| `localhost:22` | SSH | The device's own SSH server, which the agent forwards SSH sessions to. Set with `-localssh` |

The local API has no authentication. Keep `-address` at `localhost` unless every host that can reach the port is trusted.

The agent needs no inbound ports from the network.

Flags are described in [Agent flags](../agent/flags.md).

## Firewall checklist

**In front of the Scurid Server**

- Allow inbound TCP 443 from agents, App users, API clients and MQTT subscribers.
- Allow inbound TCP 8883 from agents and App users.
- Allow inbound TCP 2200 from agents, if you use SSH to devices.
- Allow inbound TCP 2201 from App users, if you use SSH to devices.
- Allow inbound TCP 8888 from MicroScurid devices, if you use them.
- Allow inbound traffic to your RTSPS port from App users and video clients, if you enabled video playback.
- Allow the metrics port only from your Prometheus server.
- Block inbound TCP 8080 and 8443.
- Block all other inbound ports.
- Allow outbound TCP 443 to the Scurid SSI service.

**On the device network**

- Allow outbound TCP 443 and 8883 to the Scurid Server.
- Allow outbound TCP 2200 to the Scurid Server, if you use SSH to devices.
- No inbound rules are needed.

**On App users' networks**

- Allow outbound TCP 443 and 8883 to the Scurid Server.
- Allow outbound TCP 2201 to the Scurid Server, if you use SSH to devices.
- Allow outbound traffic to your RTSPS port, if you enabled video playback.

If the server runs in a container, publish the same ports, for example `-p 443:443 -p 8883:8883 -p 2200:2200 -p 2201:2201`.
