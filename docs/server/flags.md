# Command-line flags

Flags to help you configure the server at startup. These flags can be set in the command line when starting the server.

```shell
./<binary name> -serverconfig config/config.yaml -keystore keys/ -log log/
```

Set boolean flags with `=`, for example `-logtofile=true`. Durations take a unit, for example `40s`, `5m` or `24h`.

The main port, 443, is not a flag. It carries gRPC and MQTT and cannot be changed at startup. See [Ports](../reference/ports.md).

## General

| Flag             | Default                | Description                                                                                                                |
|------------------|------------------------|----------------------------------------------------------------------------------------------------------------------------|
| `-serverconfig`  | `config/config.yaml`   | Path to the [server configuration file](../reference/server-config.md). The server does not start if the file is missing.   |
| `-keystore`      | `keys/`                | Directory where the server keeps its key store. The SSH host keys are also stored here.                                     |
| `-pkgstore`      | `devicepkg/`           | Directory for files sent to and received from agents, including recorded video.                                             |
| `-scuridservice` | `beta2.scurid.com:443` | Address of the Scurid SSI service the server connects to. Do not change it unless Scurid publishes a new address.            |
| `-tcp`           | `:8888`                | Listen address of the TLS TCP endpoint used by MicroScurid devices.                                                         |
| `-monitor`       | `true`                 | Collects Prometheus metrics and serves them at `/metrics` on the address set under `Monitoring` in the configuration file.  |
| `-log`           | `log/`                 | Directory where server logs are written. Created if it does not exist.                                                      |
| `-logtofile`     | `false`                | If `true`, logs are written to file only, with no console output.                                                           |

## SSH

These flags control remote access to devices. See [SSH to a device](../app/ssh.md).

| Flag                               | Default | Description                                                                                                                              |
|------------------------------------|---------|------------------------------------------------------------------------------------------------------------------------------------------|
| `-sshport`                         | `2200`  | Port agents connect to for reverse SSH. If you change it, set the same value with the agent's `-sshport` flag.                            |
| `-multiplexport`                   | `2201`  | Port the Scurid App connects to for SSH sessions. If you change it, set **SSH Connection Port** in the App under **Settings > General**. |
| `-ssh-handshake-timeout`           | `40s`   | Time allowed for the initial SSH handshake. Established sessions have no age or idle limit.                                              |
| `-ssh-channel-open-timeout`        | `40s`   | Time allowed for opening a forwarded SSH channel. Does not limit established sessions.                                                    |
| `-ssh-channel-open-grace`          | `60s`   | Extra time the server waits for stuck channel opens to resolve before it closes the affected connection.                                 |
| `-ssh-max-handshakes`              | `32`    | Maximum concurrent SSH handshakes across all SSH listeners.                                                                              |
| `-ssh-max-connections`             | `512`   | Maximum SSH connections, including handshakes in progress. Connections over the limit are rejected.                                      |
| `-ssh-max-channels-per-connection` | `16`    | Maximum forwarded channels on one SSH connection.                                                                                        |
| `-ssh-max-channels`                | `128`   | Maximum active forwarded channel pairs across all SSH listeners.                                                                         |

For the SSH limits, `0` selects the default. A negative value prevents SSH from starting.

## Video

The video listeners are off until you set these flags. Set each listen flag together with its advertise flag. The server does not start if only one of the pair is set.

| Flag                        | Default | Description                                                                                                                                         |
|-----------------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| `-video-rtsps-listen`       | empty   | Listen address of the RTSPS (RTSP over TLS) listener, for example `:8322`. Uses the server certificate.                                             |
| `-video-rtsps-advertise`    | empty   | Public `host:port` that clients use to reach the RTSPS listener, for example `scurid.example.com:8322`. The host must match the server certificate. |
| `-video-rtsp-listen`        | empty   | Listen address of the plaintext RTSP listener, for example `:8554`.                                                                                 |
| `-video-rtsp-advertise`     | empty   | Public `host:port` that clients use to reach the RTSP listener.                                                                                     |
| `-video-rtsp-publish-cidrs` | empty   | Comma-separated IP ranges (CIDR) the server may publish video to. The server does not publish to a destination outside these ranges.                |

!!! warning
    Plaintext RTSP is not encrypted. Use `-video-rtsps-listen` unless the listener is only reachable on a private network or VPN.

## MQTT

| Flag                        | Default | Description                                                                                                                                                                                                           |
|-----------------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `-mqtt-listen`              | `:8883` | Listen address of the MQTT over TLS listener that agents and the Scurid App use for live events. Agents and the App always connect to port 8883, so keep that port reachable if you change this address.               |
| `-mqtt-require-credentials` | `false` | If `true`, MQTT connections without a valid credential are refused. If `false`, they are accepted and logged but cannot reach any topic. Turn it on once all agents and Apps are on a version that sends credentials. |
| `-customer-data-address`    | empty   | The `host:port` your subscribers use to receive device data over MQTT, for example `scurid.example.com:443`. If empty, the server uses the first IP address or DNS name in its certificate with the main port.        |

## Agents

Agents from v26.1.3.0 log in and send a session token with their calls. Older agents do not. The server accepts older agents for a notice period of 90 days, counted from the first start of a server version that has this policy, and refuses them afterwards.

| Flag                    | Default | Description                                                                                                             |
|-------------------------|---------|-------------------------------------------------------------------------------------------------------------------------|
| `-agent-require-tokens` | `false` | If `true`, the server refuses agents older than v26.1.3.0 now, without waiting for the end of the notice period.        |
| `-agent-token-deadline` | empty   | End of the notice period as `YYYY-MM-DD` (UTC). Replaces the saved date for this run. If empty, the saved date is used. |

## Data

| Flag                              | Default | Description                                                                                                                                                                      |
|-----------------------------------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `-data-reject-invalid-signatures` | `false` | If `true`, device data records whose signature does not verify are refused. If `false`, they are stored and reported in the App log.                                             |
| `-strict-data-schemas`            | `false` | If `true`, the server refuses data structures that have problems and device data that does not fit its data structure. If `false`, both are stored and reported in the App log. |

## Legacy flags

The server still accepts these flags so that existing start commands keep working. They have no effect.

| Flag            | Default   | Description                                         |
|-----------------|-----------|-----------------------------------------------------|
| `-port`         | `8082`    | Former main server port. The server listens on 443. |
| `-authport`     | `8083`    | Former port of the Auth HTTP server.                |
| `-bakloc`       | `backup/` | Former backup directory.                            |
| `-backduration` | `24h`     | Former interval between backups.                    |
