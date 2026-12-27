---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Connect a camera

Point an Edge Agent at an RTSP camera so it captures, signs and forwards video.

1. **Open an agent.** In the App, open **Agents** and select the agent.
2. **Open Camera.** <span class="sg-d">Open the **Camera** tab.</span><span class="sg-p">Tap **Camera**.</span>
3. **Enable capture.** Turn on **Enable camera capture**.
4. **Enter the camera.** Fill in [the camera address and credentials](#camera-address-and-credentials).
5. **Forward the video.** To send video to the Scurid Server, turn on **Forward captured video** and set **Local storage capacity (MB)**.
6. **Save the settings.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Save camera settings**. The App shows **Camera settings saved.**

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [{"t": "chips", "items": ["Approved   3", "Pending   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 0, "hl": 3}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overview"}, {"label": "General info"}, {"label": "Context"}]}, {"t": "text", "text": "Data & capture", "muted": true}, {"t": "rows", "items": [{"label": "Camera", "hl": true}, {"label": "Video delivery"}]}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 3}, {"t": "text", "text": "Camera settings"}, {"t": "switch", "label": "Enable camera capture", "on": true, "hl": true}, {"t": "field", "label": "Camera address"}, {"t": "field", "label": "Camera port"}], "phone": {"crumb": "Line 01 Rover", "title": "Camera", "status": "", "body": [{"t": "text", "text": "Camera settings"}, {"t": "switch", "label": "Enable camera capture", "on": true, "hl": true}, {"t": "field", "label": "Camera address"}, {"t": "field", "label": "Camera port"}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 3}, {"t": "field", "label": "Camera address", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "Camera port", "value": "554"}, {"t": "field", "label": "Username", "value": "viewer"}], "phone": {"crumb": "Line 01 Rover", "title": "Camera", "status": "", "body": [{"t": "field", "label": "Camera address", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "Camera port", "value": "554"}, {"t": "field", "label": "Username", "value": "viewer"}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 3}, {"t": "field", "label": "Password", "value": "••••••••"}, {"t": "switch", "label": "Forward captured video", "on": true, "hl": true}, {"t": "field", "label": "Local storage capacity (MB)", "value": "2048"}], "phone": {"crumb": "Line 01 Rover", "title": "Camera", "status": "", "body": [{"t": "field", "label": "Password", "value": "••••••••"}, {"t": "switch", "label": "Forward captured video", "on": true, "hl": true}, {"t": "field", "label": "Local storage capacity (MB)", "value": "2048"}]}},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Organization", "Camera", "Video delivery"], "on": 3}, {"t": "switch", "label": "Forward captured video", "on": true}, {"t": "field", "label": "Local storage capacity (MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "Save camera settings", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Camera", "status": "", "body": [{"t": "switch", "label": "Forward captured video", "on": true}, {"t": "field", "label": "Local storage capacity (MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "Save camera settings", "primary": true, "hl": true}]}]}}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

When you finish, the agent pulls video from the camera, signs each picture with the device identity, and sends it to the Scurid Server.

## Before you begin

- The agent is approved and connected to the Scurid Server.
- The camera serves RTSP, and the device running the agent can reach the camera address and port. The Scurid Server does not connect to the camera.
- The camera sends one of the [supported codecs](#supported-codecs) over TCP.
- To forward video, the agent needs a package directory to hold video that has not reached the server yet. The agent uses the directory set by its `-pkg` flag. See [Agent flags](../agent/flags.md).

## Enable camera capture

The steps are in the guide at the top of this page. For step 5, see [Forward captured video](#forward-captured-video).

On iPhone and iPad, open the agent from the **Agents** tab and tap **Camera**.

After you save, the App shows **Camera settings saved.** The agent applies the settings the next time it reads its configuration from the server.

To stop capture, turn off **Enable camera capture** and save. The agent stops reading from the camera and removes the camera password stored on the device. Video already captured and waiting on the device is still sent to the server.

## Camera address and credentials

| Field | What to enter |
|---|---|
| **Camera address** | The camera's IP address or hostname, for example `192.0.2.10`. You can also enter a full URL that starts with `rtsp://` or `rtsps://` and includes the stream path, for example `rtsp://192.0.2.10/stream1`. An address without a scheme is treated as `rtsp://`. |
| **Camera port** | The camera's RTSP port, from 1 to 65535. Leave it empty if the port is already part of **Camera address**. Do not set the port in both fields. |
| **Username** | The camera stream username. Leave it empty if the camera does not require a login. |
| **Password** | The camera stream password. |

Do not put the username or password inside **Camera address**. The agent rejects an address that contains credentials.

The password is sent to the agent with the rest of the camera settings. The agent stores it on the device in its own file. On Linux and other Unix systems, only the agent's user account can read the file. The file is not encrypted.

After you save a password, the **Password** field shows **Saved password (tap the eye to view)**. To delete it, select **Remove saved password** and click **Save camera settings**.

## Local storage capacity

**Local storage capacity (MB)** is the maximum device storage reserved for camera data. The agent keeps captured video on the device until the server confirms it has stored it, so capture continues while the device has no connection.

- The value is required when **Forward captured video** is on. It must be greater than zero.
- When the stored video reaches this limit, the agent stops capturing. It keeps sending the stored video and resumes capture after the server confirms enough of it to free space.
- Video the camera produces while capture is stopped is not recorded.

Choose a value that covers the longest connection outage you expect at the camera's bitrate.

## Forward captured video

**Forward captured video** sends the captured video to the Scurid Server when a connection is available. Forwarding is required for everything you do with video on the server:

- [Video batches, frames and Merkle proofs](evidence.md)
- [Recorded sessions](playback.md)
- [Live view](live-view.md)
- [RTSPS access for other systems](rtsps-access.md)
- [Publishing to another RTSP server](publish.md)

The agent uploads each video once. It keeps unconfirmed video on the device and resends it after a lost connection.

If forwarding is on but **Local storage capacity (MB)** is empty or zero, or the agent has no package directory, the agent does not start capture and reports an error in its logs.

## Supported codecs

The agent receives video only. Audio is not captured.

| Codec | Captured and signed by the agent | Live view, recorded playback and RTSP delivery |
|---|---|---|
| H.264 | Yes | Yes |
| H.265 | Yes | Yes |
| MJPEG | Yes | Yes |
| AV1 | Yes | No |
| VP9 | Yes | No |

AV1 and VP9 video is captured, signed and committed in batches, and you can inspect its frames and proofs. You cannot play it in the App or deliver it over RTSP.

## Next steps

- [Verify video evidence](evidence.md)
- [Watch live video](live-view.md)
