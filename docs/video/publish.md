---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Publish video to another RTSP server

Have the Scurid Server push an agent's video to an RTSP server you run, such as a video management system or a media server that accepts RTSP ingest.

1. **Open an agent.** In the App, open **Agents** and select the agent.
2. **Open Video delivery.** <span class="sg-d">Open the **Video delivery** tab.</span><span class="sg-p">Tap **Video delivery**.</span>
3. **Open Publisher.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Publisher**.
4. **Enter the destination.** In **Destination URL**, enter the address of your RTSP server.
5. **Enable the publisher.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Enable publisher**. The App shows **Publisher settings saved.** and **Desired** changes to **Enabled**.
6. **Check the status.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Refresh status** and read **Effective**. **Publishing** means the server is connected and sending video.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [{"t": "chips", "items": ["Approved   3", "Pending   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overview"}, {"label": "General info"}, {"label": "Context"}]}, {"t": "text", "text": "Data & capture", "muted": true}, {"t": "rows", "items": [{"label": "Camera"}, {"label": "Video delivery", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 0, "hl": 1}, {"t": "chips", "items": ["App: available", "Third-party: not serving"], "on": 0}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 0, "hl": 1}, {"t": "chips", "items": ["App: available", "Third-party: not serving"], "on": 0}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Disabled", "Effective: Disabled"], "on": -1}, {"t": "field", "label": "Destination URL", "value": "rtsp://203.0.113.20:8554/dock-1", "hl": true}, {"t": "buttons", "items": [{"label": "Enable publisher", "primary": true}, {"label": "Refresh status"}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Disabled", "Effective: Disabled"], "on": -1}, {"t": "field", "label": "Destination URL", "value": "rtsp://203.0.113.20:8554/dock-1", "hl": true}, {"t": "buttons", "items": [{"label": "Enable publisher", "primary": true}, {"label": "Refresh status"}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Disabled", "Effective: Disabled"], "on": -1}, {"t": "field", "label": "Destination URL", "value": "rtsp://203.0.113.20:8554/dock-1"}, {"t": "buttons", "items": [{"label": "Enable publisher", "primary": true, "hl": true}, {"label": "Refresh status"}]}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Disabled", "Effective: Disabled"], "on": -1}, {"t": "field", "label": "Destination URL", "value": "rtsp://203.0.113.20:8554/dock-1"}, {"t": "buttons", "items": [{"label": "Enable publisher", "primary": true, "hl": true}, {"label": "Refresh status"}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 4}, {"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Enabled", "Effective: Publishing"], "on": -1}, {"t": "buttons", "items": [{"label": "Save destination", "primary": true}, {"label": "Disable publisher"}, {"label": "Refresh status", "hl": true}]}, {"t": "text", "text": "Publisher settings saved.", "muted": true}], "phone": {"crumb": "Line 01 Rover", "title": "Video delivery", "status": "", "body": [{"t": "tabs", "items": ["Source access", "Publisher"], "on": 1}, {"t": "chips", "items": ["Desired: Enabled", "Effective: Publishing"], "on": -1}, {"t": "buttons", "items": [{"label": "Save destination", "primary": true}, {"label": "Disable publisher"}, {"label": "Refresh status", "hl": true}]}, {"t": "text", "text": "Publisher settings saved.", "muted": true}]}}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The Scurid Server opens the connection. The agent does not upload the video a second time, and the server does not store another copy.

Each agent can have one destination.

## Before you begin

- A camera is connected, and **Enable camera capture** and **Forward captured video** are both on. See [Connect a camera](camera-setup.md). The App does not let you enable the publisher until both are on.
- The Scurid Server is started with `-video-rtsp-publish-cidrs`, and the destination's IP address is inside one of the listed ranges. See [Allowed destinations](#allowed-destinations).
- The destination accepts RTSP publishing (ANNOUNCE and RECORD) without a username or password.
- The camera uses H.264, H.265 or MJPEG.

## Set the destination

The steps are in the guide at the top of this page. Steps 1 to 4 set the destination.

On iPhone and iPad, open the agent from the **Agents** tab and tap **Video delivery**.

You can open the same settings from the **Live view** tab in **Device Data** by clicking **Publisher status**.

The destination must have this form:

```text
rtsp://203.0.113.20:8554/cameras/dock-1
```

| Rule | Detail |
|---|---|
| Scheme | `rtsp://` only. `rtsps://` is not accepted. |
| Host | A numeric IP address. Host names are not accepted. Loopback, link-local and multicast addresses are rejected. |
| Port | Required, from 1 to 65535. |
| Path | Required. Each path segment can contain letters, digits and `-`, `.`, `_`, `~`. |
| Credentials | Not allowed. Do not add a username, password, query string or fragment. |

The video sent to the destination is not encrypted and the destination is not authenticated. Publish only over a network you trust.

## Enable and disable publishing

To start publishing, follow steps 4 and 5 of the guide at the top of this page.

The App shows **Publisher settings saved.** and **Desired** changes to **Enabled**. The server starts connecting. Saving the settings does not prove that the connection works. Check the [publisher status](#publisher-status).

To change the destination, edit **Destination URL** and click **Save destination**. The server stops the current connection and connects to the new address.

To stop publishing, click **Disable publisher**. The server closes the connection and clears the saved destination.

The publisher settings are saved on the server. After a server restart, the server resumes publishing for every agent with an enabled publisher.

The destination is not used for App playback, and saving it does not change the camera settings or the [third-party access mode](rtsps-access.md).

## Publisher status

The **Publisher** tab shows two values. Click **Refresh status** to update them.

- **Desired** is what you configured: **Enabled** or **Disabled**.
- **Effective** is what the server is doing now.

| Effective | Meaning |
|---|---|
| **Disabled** | Publishing is off. |
| **Starting** | The server is waiting for live video from the agent, or is connecting to the destination. |
| **Publishing** | The server is connected and sending video. |
| **Retrying** | The connection failed or was interrupted. The server retries on its own, waiting from 1 second up to 30 seconds between attempts. |
| **Error** | Publishing is enabled but is not running on the server. Click **Save destination** to start it again. |

A message below the buttons gives more detail, for example `waiting for verified live video` or `RTSP publisher interrupted; retrying`. The message never contains the destination URL.

If the status stays at **Starting**, the server has no live video for the agent. Check that the agent is online and that capture and forwarding are on. If it stays at **Retrying**, check that the destination is running, reachable from the Scurid Server, and accepts unauthenticated RTSP publishing on that path.

## Allowed destinations

The server publishes only to IP ranges that the server operator allows. Set them with the `-video-rtsp-publish-cidrs` flag as a comma-separated list of CIDR ranges:

```bash
-video-rtsp-publish-cidrs 203.0.113.0/24,10.50.0.0/16
```

- If the flag is not set, you cannot enable a publisher for any agent.
- If you enter a destination outside the ranges, the App shows **The server rejected these settings. Check the values and try again.**
- The server does not start if a range in the list is not a valid CIDR.

!!! warning "Disable publishers before you narrow the list"
    At startup the server restores every enabled publisher. If an enabled publisher's destination is no longer inside the allowed ranges, the server does not start. Before you remove a range or the flag, click **Disable publisher** for each agent that publishes to that range.

For the other video flags, see [Server flags](rtsps-access.md#server-flags).
