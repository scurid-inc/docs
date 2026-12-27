---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Give another system access to video

Let a third-party player or recorder pull an agent's video over RTSPS.

1. **Open an agent.** In the App, open **Agents** and select the agent.
2. **Open Video delivery.** <span class="sg-d">Open the **Video delivery** tab.</span><span class="sg-p">Tap **Video delivery**.</span>
3. **Find the address.** Stay on **Source access**. **App RTSPS URL** is the RTSPS address of the live source.
4. **Choose the mode.** Under **Third-party access**, select **Dedicated credentials**.
5. **Enable access.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Enable dedicated access**.
6. **Save the credentials.** In the **Save these credentials** dialog, <span class="sg-d">click</span><span class="sg-p">tap</span> **Copy username** and **Copy password** and store both values in a safe place.
7. **Close the dialog.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **I have saved them**. The password is shown once.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [{"t": "chips", "items": ["Approved   3", "Pending   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overview"}, {"label": "General info"}, {"label": "Context"}]}, {"t": "text", "text": "Data & capture", "muted": true}, {"t": "rows", "items": [{"label": "Camera"}, {"label": "Video delivery", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0, "hl": 0}, {"t": "chips", "items": ["App: available", "Third-party: not serving"], "on": 0}, {"t": "text", "text": "App RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0, "hl": 0}, {"t": "chips", "items": ["App: available", "Third-party: not serving"], "on": 0}, {"t": "text", "text": "App RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off", "primary": true}, {"label": "Dedicated credentials", "hl": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Save source settings", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off", "primary": true}, {"label": "Dedicated credentials", "hl": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Save source settings", "primary": true}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true, "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true}]}]}, "dialog": {"title": "Save these credentials", "body": [{"t": "rows", "chevron": false, "items": [{"label": "Username", "value": "viewer-4f2a9c"}, {"label": "Password", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "Copy username", "hl": true}, {"label": "Copy password"}]}], "actions": [{"label": "I have saved them", "primary": true}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0}, {"t": "text", "text": "Third-party access"}, {"t": "buttons", "items": [{"label": "Off"}, {"label": "Dedicated credentials", "primary": true}, {"label": "Private / VPN"}, {"label": "Unrestricted"}]}, {"t": "buttons", "items": [{"label": "Enable dedicated access", "primary": true}]}]}, "dialog": {"title": "Save these credentials", "body": [{"t": "rows", "chevron": false, "items": [{"label": "Username", "value": "viewer-4f2a9c"}, {"label": "Password", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "Copy username"}, {"label": "Copy password"}]}], "actions": [{"label": "I have saved them", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The other system connects to the Scurid Server, not to the camera or the device. Each agent has one live source with a stable address.

## Before you begin

- A camera is connected, and **Enable camera capture** and **Forward captured video** are both on. See [Connect a camera](camera-setup.md).
- The Scurid Server runs with the listener you need. See [Server flags](#server-flags).
- The other system can reach the server's advertised address and port, and supports RTSP over TCP.
- The camera uses H.264, H.265 or MJPEG.

## The RTSPS address

The steps are in the guide at the top of this page. Steps 1 to 3 open **Source access**.

On iPhone and iPad, open the agent from the **Agents** tab and tap **Video delivery**.

You can open the same settings from the **Live view** tab in **Device Data** by clicking **Source settings**.

The page shows:

| Field | Meaning |
|---|---|
| **App: available** / **App: not serving** | Whether the server has live video for this agent on the RTSPS listener. |
| **Third-party: serving** / **Third-party: not serving** | Whether a third-party access mode is on and live video is available. |
| **App RTSPS URL** | The RTSPS address of the live source. **Not available** means the RTSPS listener is not enabled. |
| **Third-party URL** | The address to give the other system. It appears after you turn on a third-party access mode. |

The address has this form:

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

The stream ID is a random identifier that the server generates for the agent. It stays the same across camera reconnects and credential rotations. The URL never contains a username or password.

Under **Third-party access**, choose one mode:

| Mode | Who can connect | Address |
|---|---|---|
| **Off** | No third-party access. | None |
| **Dedicated credentials** | Clients that present the generated username and password. | `rtsps://` |
| **Private / VPN** | Clients whose IP address is in the ranges you list. No password. | `rtsp://` |
| **Unrestricted** | Any client that can reach the RTSP port. No password. | `rtsp://` |

## Access with dedicated credentials

Use this mode when the other system connects over a network you do not control. It requires the RTSPS listener.

Steps 4 to 7 of the guide at the top of this page enable this mode.

The password is shown once. You cannot retrieve it later. If you lose it, [rotate the credentials](#rotate-credentials).

Give the other system three values: the **Third-party URL**, the username and the password. Enter the username and password in the system's own credential fields. Do not put them in the URL. The server rejects a request whose URL contains credentials.

The server accepts these credentials only over RTSPS, and uses RTSP Basic authentication. A connection that sends a wrong username or password is refused. The credentials are separate from your App sign-in.

To test the address from a computer with FFmpeg installed:

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

The server delivers video over TCP only. A player set to UDP transport cannot connect.

## Restrict by IP range

Use this mode when the other system is on your private network or VPN and cannot send credentials. It requires the plaintext RTSP listener.

1. Under **Third-party access**, select **Private / VPN**.
2. In **Allowed client networks · CIDRs**, enter the client ranges, separated by commas. For example: `10.20.0.0/16, 192.168.5.14/32`.
3. Click **Save allowed networks**.

The App shows **Source settings saved.** and the **Third-party URL** changes to an `rtsp://` address.

Rules for the ranges:

- Enter from 1 to 64 ranges.
- Write every entry in CIDR form with a prefix length. For a single address, add `/32` (IPv4) or `/128` (IPv6).
- Write each range in network form. For example, use `10.20.0.0/16`, not `10.20.3.1/16`.
- Each range must be inside a private or VPN address block: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10` or `fc00::/7`.

If an entry breaks a rule, the App shows **The server rejected these settings. Check the values and try again.**

Clients inside the ranges connect without a password, and the video is not encrypted. Clients outside the ranges are refused. The server checks the source address of the connection as it arrives at the server, so a client behind NAT or a proxy is matched by the translated address.

### Unrestricted access

**Unrestricted** lets anyone who can reach the RTSP port view the stream, with no password and no network restriction. Use it only on an isolated network. It requires the plaintext RTSP listener.

1. Select **Unrestricted**.
2. Click **Review unrestricted access**.
3. Read the warning and click **I understand · Enable unrestricted access**.

### Turn third-party access off

1. Select **Off**.
2. Click **Save source settings**.

App playback keeps working. Dedicated credentials are deleted. If you enable **Dedicated credentials** again later, the server generates a new username and password.

## Rotate credentials

Rotate the credentials when the password may have been exposed, or when you have lost it.

1. On **Source access**, click **Rotate credentials**. The button appears only when **Dedicated credentials** is the saved mode.
2. In the confirmation dialog, click **Rotate credentials**.
3. Store the new username and password from the **Save these credentials** dialog, then click **I have saved them**.
4. Update the other system with the new values.

The previous password stops working immediately. The stream URL does not change.

## Server flags

The video listeners are off until you set these flags on the Scurid Server. For the other server flags, see [Server flags](../server/flags.md).

| Flag | Example | Purpose |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | Address the RTSPS listener binds to. Required for App live view, recorded playback and **Dedicated credentials**. |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | Public `host:port` that the App and other systems use to reach the RTSPS listener. |
| `-video-rtsp-listen` | `:8554` | Address the plaintext RTSP listener binds to. Required for **Private / VPN** and **Unrestricted**. |
| `-video-rtsp-advertise` | `scurid.example.com:8554` | Public `host:port` for the plaintext RTSP listener. |
| `-video-rtsp-publish-cidrs` | `203.0.113.0/24` | Destinations the server may publish to. See [Publish video to another RTSP server](publish.md#allowed-destinations). |

For example, to enable the RTSPS listener, add these flags to the server's start command:

```bash
-video-rtsps-listen :8322 -video-rtsps-advertise scurid.example.com:8322
```

- Set each `listen` flag together with its `advertise` flag. The server does not start if only one of the pair is set.
- An advertise value must be `host:port`.
- The RTSPS listener uses the server's existing TLS certificate. The advertised host name must resolve from the client and match the certificate.
- The server closes each playback connection after five hours. The client must reconnect.

If a mode's listener is not enabled, saving that mode fails and the App shows **The server prerequisites are not met. Refresh the agent and delivery settings.**
