# How Scurid works

Scurid gives every device a decentralized identifier (DID) and uses that identity to approve devices, sign their data and control access to them. This page introduces the components and how they talk to each other.

## Components

| Component | Where it runs | What it does |
|---|---|---|
| Scurid Edge Agent | On each device | Creates and stores the device's identities, exposes a local API to your device software, and keeps the device in sync with the server. |
| Scurid Server | In your infrastructure, or hosted for you by Scurid | Records identities and their status, receives device data, and serves the App and the agents. |
| Scurid App | On your computer (macOS, Linux, Windows) or iPhone and iPad | Lets you approve and revoke devices, manage users and organizations, and configure where device data goes. |

For microcontrollers that cannot run the Edge Agent, the [MicroScurid-C SDK](../microscurid/gettingStartedMicroscurid.md) provides identity functions as a C library.

## Scurid Edge Agent

The Edge Agent is a single binary that runs on the device. When it starts for the first time it creates its own identity, saves it in its store directory and asks the server to register it. On later starts it reuses the saved identity.

Your device software talks to the agent over a local gRPC API, by default on `localhost:4040`. Through this API it can create device identities, register them with the server and send data. See the [Edge Agent API](../api/grpc/edgeAgent.md).

To install it, see [Install the Edge Agent](../devices/install-edge-agent.md).

## Scurid Server

The Scurid Server is the central record of your agents and identities. It keeps each identity's status, applies your approval decisions, receives data and logs from agents, and delivers data to the destinations you configure.

Each server instance is single-tenant. You can run it yourself or have Scurid host it. See [Deployment options](../deployment-options.md).

## Scurid App

The Scurid App is where you make decisions about devices. In the App you:

- review pending agents and identities and approve, reject or revoke them
- group agents into organizations and control which users can reach which devices
- choose where each agent's data is stored
- open SSH sessions, transfer files and read logs

The App connects to one server at a time. See [Connect the App to a server](../app/update_app_startup_config.md). The App is also available for iPhone and iPad as a beta. See [Use the App on iPhone and iPad](mobile-app.md).

## How a device becomes trusted

A device is trusted in two stages: first the agent, then each identity the agent creates.

1. You start the Edge Agent on the device and point it at your server with `-spaaddr`.
2. The agent creates its identity, a DID such as `did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0`, and sends a registration request to the server together with details about the device.
3. The agent appears in the App under **Agents**, in the **Pending** list.
4. You review the agent and click **Approve**. The agent learns about the approval the next time it checks in. How often it checks in is set by its `-syncrate` flag.
5. Your device software asks the agent to create a device identity and register it. The identity appears under **Identities**, in the **Pending** list.
6. You approve the identity, or the server approves it for you if **Auto Approve** is turned on under **Settings > Identity**.

You can withdraw trust at any time by revoking an agent or an identity. See [Approve, revoke and re-verify devices](../devices/approve-devices.md) and [Identity lifecycle](../devices/identity-lifecycle.md).

## How data moves

1. Your device software sends data to the Edge Agent through the local API.
2. The agent signs the data with its identity and sends it to the server.
3. The server checks the signature and passes the data on to the destination you chose for that agent: a database, or MQTT subscribers.

See [Data](../data/index.md) for the details of each step.

## Ports and protocols

Connections are opened from the device or the App towards the server. The agent's local API listens on `localhost` unless you change its `-address` flag.

| Default port | Protocol | Opened by | Purpose |
|---|---|---|---|
| `443` | gRPC over TLS | Edge Agent, App | Registration, sync, data and App operations. |
| `8883` | MQTT over TLS | Edge Agent, after it is approved | State and events exchanged between the agent and the server. |
| `2200` | SSH | Edge Agent | Remote access sessions that you start from the App. |
| `2201` | SSH | App | The App's side of a remote access session. |
| `4040` | gRPC | Your device software, on the device | The Edge Agent's local API. |

See [Ports](../reference/ports.md) for the full list.

The agent verifies the server's TLS certificate. The certificate must name the host you pass in `-spaaddr`.

## Next steps

- [Quickstart: on-premise](../quickstart/quickstart-on-premise.md) or [Quickstart: managed](../quickstart/quickstart-for-managed.md)
- [Install the Edge Agent](../devices/install-edge-agent.md)
- [Approve, revoke and re-verify devices](../devices/approve-devices.md)
