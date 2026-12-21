# Watch live video

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Watch an agent's camera live from the App. The App plays the video that the Scurid Server has received from the agent and verified, not a direct connection to the camera. Expect a delay of a few seconds.

## Before you begin

- A camera is connected, and **Enable camera capture** and **Forward captured video** are both on. See [Connect a camera](camera-setup.md).
- The Scurid Server runs with its RTSPS listener enabled, and your computer can reach the advertised address and port. See [Server flags](rtsps-access.md#server-flags).
- The camera uses H.264, H.265 or MJPEG.

## Start live view

1. In the App, open **Device Data**.
2. Under **Agent**, choose the agent that owns the camera.
3. Open the **Live view** tab.
4. Check that **App playback** shows **Available**.
5. Click **Play live**.

The player shows **Connecting securely…**, then **Secure playback** with the live video. Click **Stop** to end playback.

The server closes a playback connection after five hours. Click **Reconnect** to continue.

### If live view is not available

| What you see | What to do |
|---|---|
| **App playback** shows **Not serving** and the message **The server is not currently serving live video.** | The server has no current live video for this agent, or the RTSPS listener is not enabled. Check that the agent is online, that capture and forwarding are on, and that the server flags are set. Then click **Refresh source**. |
| **Live source unavailable** | The App could not load the source. Click **Refresh source**. |
| **This stream uses an unsupported codec. H.264, H.265 and MJPEG are supported.** | The camera sends a codec that cannot be played. Change the camera's codec. |
| **The server certificate could not be verified. Playback stopped.** | The App does not trust the certificate presented at the advertised RTSPS address. Check that the advertised host name matches the server certificate. See [Server flags](rtsps-access.md#server-flags). |
| **No video arrived. Reconnect to try again.** | Click **Reconnect**. If it repeats, check that the agent is still forwarding video. |
| The tab is named **Live view · Coming soon!** | This build of the App does not include live playback. |

The **Live view** tab also shows:

- **Third-party access**: whether another system can pull this video. See [Give another system access](rtsps-access.md).
- **App source · RTSPS**: the address the App plays from.
- **Source settings**: opens the access settings for other systems.

## Publisher status

Click **Publisher status** on the **Live view** tab to see whether the server is pushing this agent's video to another RTSP server. The dialog opens on the **Publisher** tab, where you can read the status and change the destination.

See [Publish video to another RTSP server](publish.md#publisher-status) for what each status means.
