---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Play recorded sessions

Find a recording by time range and play it back from the App.

1. **Open Device Data.** In the App, open **Device Data**.
2. **Choose the agent.** Under **Agent**, choose the agent that owns the camera.
3. **Open Recorded sessions.** Open the **Recorded sessions** tab. The App lists all recorded sessions for the agent.
4. **Set the range.** To narrow the list, enter a start in **From · UTC** and an end in **Until · UTC (exclusive)**. Leave a field empty for no bound on that side.
5. **Apply the range.** Click **Apply range**. The list shows every session that overlaps the range.
6. **Open a session.** Click **Open session** on the session row.
7. **Play the session.** Click **Play session**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover", "hl": true}, {"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0, "hl": 1}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 1}, {"t": "field", "label": "From · UTC", "value": "2026-03-02 08:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS", "hl": true}, {"t": "field", "label": "Until · UTC (exclusive)", "value": "2026-03-02 12:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "buttons", "items": [{"label": "Apply range", "primary": true}, {"label": "Clear range"}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 1}, {"t": "field", "label": "From · UTC", "value": "2026-03-02 08:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "field", "label": "Until · UTC (exclusive)", "value": "2026-03-02 12:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "buttons", "items": [{"label": "Apply range", "primary": true, "hl": true}, {"label": "Clear range"}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 1}, {"t": "text", "text": "Applied range: 02 Mar 2026, 08:00:00 – 02 Mar 2026, 12:00:00 · UTC", "muted": true}, {"t": "text", "text": "2 matching sessions"}, {"t": "rows", "chevron": false, "items": [{"label": "Session cam-0412", "action": "Open session", "hl": true}, {"label": "Session cam-0413", "action": "Open session"}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 1}, {"t": "text", "text": "Session cam-0412"}, {"t": "text", "text": "Recorded playback", "muted": true}, {"t": "buttons", "items": [{"label": "Play session", "primary": true, "hl": true}]}, {"t": "rows", "chevron": false, "items": [{"label": "Session state", "value": "Ended"}, {"label": "Continuity", "value": "No gaps reported"}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

A recorded session is one continuous recording from a camera. A new session starts each time the agent connects to the camera.

## Before you begin

- A camera is connected and **Forward captured video** is on. See [Connect a camera](camera-setup.md).
- The Scurid Server runs with its RTSPS listener enabled. The App plays recordings over that listener. See [Server flags](rtsps-access.md#server-flags).
- The camera uses H.264, H.265 or MJPEG. Recordings in other codecs are listed but cannot be played.

## Find a session

The steps are in the guide at the top of this page.

Enter each time in the format `YYYY-MM-DD HH:MM:SS`, or click the calendar icon to pick a date and time.

All times are UTC. The list shows every session that overlaps the range, and **Applied range** shows the range in use. Click **Clear range** to list all sessions again.

Each session row shows:

- the session ID and its start and end time. **Open** means no end time has been reported yet.
- a [verification status](#verification-status).
- the codecs, the session state and a summary of [gaps](#gaps-and-continuity).

Above the list, a timeline shows the sessions in the range. Blue is a closed session, purple is a session with gaps, and amber is missing media.

### Older sessions with no known end

If a session started before **From** and has not reported an end time, the App cannot confirm that it recorded inside your range. These sessions are listed separately under **Older sessions · end not known**. They are excluded from range matches and from range playback. You can still open them one at a time.

## Play a session or a range

To play one session, follow steps 6 and 7 of the guide at the top of this page.

To play everything in the applied range:

1. Wait until the list shows **All matching sessions received**.
2. Click **Play selected range**.

    The App plays the matching sessions in time order, limited to the range. The player shows which part is playing, for example **Selected range · part 2 of 5**.

Click **Stop** to end playback. When playback reaches the end, the player shows **Playback finished.**

While connecting, the player shows **Connecting securely…** and then **Secure playback**. If the connection drops, click **Reconnect**.

## Gaps and continuity

The App never joins video across missing media. Playback stops at each gap so that you know footage is missing.

| What you see | Meaning |
|---|---|
| **No gaps reported** | No missing media was detected inside the session. |
| **N known gaps** | Media is missing in the listed intervals. The session page lists each gap's start and end under **Continuity**. |
| **Gaps reported · timing unavailable** | Media is missing but the interval is not known. The session is not played. |
| **Recovery not known** | A gap has a start but no known end. |
| **Incomplete tail** | The recording ended during a picture. Playback stops after the last complete picture. |
| **Incomplete** | The session is missing media. |
| **Estimated timing** | The camera did not report a clock, so times are based on when the agent received the video. Times are marked with `≈`. |

During playback:

- At a gap inside a session, the player shows **Playback stopped at a gap** with the missing interval. Click **Continue after gap** to play the next available part.
- Between two sessions in a range, the player stops and reports that no session was returned for the interval. Click **Continue after gap**.
- If a recording ends before the selected end, the player shows **Recording ended before the selected boundary. Remaining media may be missing.** Click **Continue to next part** if more parts follow.

Time between two sessions is time when the agent was not capturing, for example because the camera was unreachable or the [local storage capacity](camera-setup.md#local-storage-capacity) was full.

## Verification status

Each session has a status that summarizes the evidence for its pictures.

| Status | Meaning |
|---|---|
| **Merkle committed** | All available pictures are verified and included in committed batches. |
| **Frames verified** | All available pictures are verified. Some batches are not yet committed. |
| **Partially verified** | Some pictures are not yet individually verified. Only verified pictures can play. Missing media is shown as a gap. |
| **Verification not reported** | The server has not reported a status. |

The status is a summary for the whole session. It is not a proof for each frame. To see the evidence for a single frame, use [Video batches](evidence.md#video-batches).

The session page also shows:

| Field | Meaning |
|---|---|
| **Session state** | **Ended**, **Open · end not known**, or **End not finalized**. |
| **Continuity** | The gap summary and the list of known gaps. |
| **Video codecs** | The codecs in the recording. |
| **Camera media ID** | The identifier of the camera stream on the agent. |

Click **Refresh session** to reload the status. If the session's gaps change while you are playing it, playback stops and asks you to refresh.
