---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Verify video evidence

Find a batch, inspect a frame and its signed evidence, and read the Merkle proof that ties the frame to the batch root.

1. **Open Device Data.** In the App, open **Device Data**.
2. **Choose the agent.** Under **Agent**, choose the agent that owns the camera.
3. **Open a batch.** Stay on the **Video batches** tab and click the row of the batch.
4. **View the frames.** Click **View frames**.
5. **Open a frame.** In the frame list, find the frame and open it.
6. **Inspect the proof.** Click **Inspect Merkle proof**.
7. **Read the path.** The **Inclusion path** shows the path from the frame's leaf to the batch root. Select a node to see its details.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover", "hl": true}, {"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}, {"t": "table", "mono": false, "head": ["Batch ID", "Leaves", "Root hash"], "hl": 0, "rows": [["batch-0412", "1024", "9f2c41a07b…5d3e1a"], ["batch-0413", "1024", "c07d19e2a4…81b0f6"], ["batch-0414", "311", "4e8a35f1d0…a92c7d"]]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}, {"t": "text", "text": "Batch batch-0412"}, {"t": "text", "text": "Stored commitment", "muted": true}, {"t": "text", "text": "9f2c41a07b6e58d3c1a94f0e27b8d6a5134c7e90ab2f6d18e4c35b7a905d3e1a", "mono": true}, {"t": "buttons", "items": [{"label": "Copy root hash"}, {"label": "View frames", "primary": true, "hl": true}]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}, {"t": "text", "text": "Frames · batch-0412"}, {"t": "table", "mono": false, "head": ["Frame", "Leaf", "Captured (UTC)"], "hl": 0, "rows": [["Frame 1", "0", "02 Mar 2026, 08:00:00.000"], ["Frame 2", "1", "02 Mar 2026, 08:00:00.040"], ["Frame 3", "2", "02 Mar 2026, 08:00:00.080"]]}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}, {"t": "text", "text": "Frame 1"}, {"t": "rows", "chevron": false, "items": [{"label": "Captured at (UTC)", "value": "02 Mar 2026, 08:00:00.000"}, {"label": "Leaf index · zero-based", "value": "0"}]}, {"t": "buttons", "items": [{"label": "Inspect Merkle proof", "primary": true, "hl": true}]}, {"t": "text", "text": "Leaf 0 of 1,024 · Batch batch-0412", "muted": true}]},
  {"nav": "Device Data", "title": "Device Data", "body": [{"t": "tabs", "items": ["Video batches", "Recorded sessions", "Live view", "Database entries"], "on": 0}, {"t": "text", "text": "Merkle proof"}, {"t": "text", "text": "Inclusion path", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "Stored root · 1,024 leaves"}, {"label": "Sibling 1"}, {"label": "Leaf 0", "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Captured frames are signed on the device and committed in batches with a Merkle root, so you can prove a frame was recorded and has not been altered.

## Before you begin

- A camera is connected and **Forward captured video** is on. See [Connect a camera](camera-setup.md).
- The agent has sent video to the Scurid Server.

## How video evidence works

1. The Edge Agent reads video from the camera and assembles complete pictures (frames).
2. For each frame, the agent computes a SHA-256 digest and signs an evidence record with the device identity. The record binds the frame digest, the codec configuration, the capture time and the position of the frame in the recording.
3. The agent groups frames into batches of up to 1,024 frames and computes a Merkle root for each batch. A recording that ends part way through a batch produces a smaller final batch.
4. The Scurid Server rebuilds each frame from the video it received, checks the digest and signature, and checks the Merkle root. It publishes a batch only when every frame in it passes. This is a *committed* batch.

The Merkle tree uses the RFC 6962 hashing scheme with SHA-256. The App shows it as the algorithm `RFC6962_SHA256_V1`.

| Value | How it is computed |
|---|---|
| Leaf hash | `SHA-256(0x00 || signed evidence envelope)` |
| Parent hash | `SHA-256(0x01 || left hash || right hash)` |
| Root hash | The hash at the top of the tree. 32 bytes, shown as 64 hexadecimal characters. |

What the evidence proves, and what it does not:

- A frame with a valid signature and a valid inclusion proof was signed by that device identity and is part of the committed batch. Changing the frame, its evidence or its position changes the root.
- The capture time is the time the agent observed the frame. It is the agent's statement, not a guarantee of the camera's clock.
- The evidence does not prove that no video was lost between the camera and the agent. Detected loss is reported as gaps. See [Gaps and continuity](playback.md#gaps-and-continuity).

!!! note
    The App displays the signed evidence and the Merkle proof that the server returns. It does not recompute the hashes or check the signature on your computer. To verify independently, use the values on the proof screen with the hashing rules above.

## Video batches

The steps are in the guide at the top of this page. Steps 1 to 3 open a batch.

The list shows the committed batches for the agent, ordered by batch ID.

| Column | Meaning |
|---|---|
| **Batch ID** | The identifier of the batch. |
| **Leaves** | The number of frames in the batch. |
| **Algorithm** | The Merkle algorithm, `RFC6962_SHA256_V1`. |
| **Root hash** | The Merkle root of the batch, shortened. |

Click **Refresh** to load batches committed since you opened the page. If loading stops part way, the App keeps the batches it received and shows **Batch loading interrupted** with a **Retry** button.

To open a batch, click its row. The batch page shows:

- **Stored commitment**: the full **Root hash**. Click **Copy root hash** to copy it.
- **Batch information**: the number of leaves, **Algorithm**, **Agent DID** and **Batch ID**.

Only committed batches appear. Video that the server has received but not yet committed is not listed.

## Inspect a frame

The steps are in the guide at the top of this page. Steps 4 and 5 open a frame.

The frame list is ordered by leaf index and shows **Frame**, **Leaf**, **Captured (UTC)**, **Size** and **Encoding**.

The frame page has two parts.

**Frame metadata**

| Field | Meaning |
|---|---|
| **Frame ID** | The server's identifier for the frame. |
| **Captured at (UTC)** | The capture time signed by the agent. |
| **Encoding** | The codec of the frame. |
| **Encoded size** | The size of the encoded frame in bytes. |
| **Frame number** | The sequence number of the frame. |
| **Leaf index · zero-based** | The position of the frame in the batch's Merkle tree. |
| **Agent DID** | The identity that signed the frame. |
| **Batch ID** | The batch that contains the frame. |

**Frame evidence**

| Field | Meaning |
|---|---|
| **Frame digest · SHA-256** | The digest of the frame. |
| **Signature** | Whether a signature was supplied with the frame. |
| **Signed evidence** | The size of the signed evidence envelope. |

Click **View raw evidence** to show the original signature value and the signed evidence envelope in Base64.

Use **Previous** and **Next** to move through the frames of the batch. **Batch position** shows where you are.

### Frame preview

The **Frame preview** is for display only. It is not part of the evidence. The server produces a preview for JPEG and PNG frames, which includes video from MJPEG cameras. For other codecs, such as H.264 and H.265, the App reports that no preview is available. The metadata and evidence are still shown.

## View a Merkle proof

The steps are in the guide at the top of this page. Steps 6 and 7 open the proof of a frame.

The **Inclusion path** shows the path from the frame's leaf to the batch root. Select a node to see its details.

| Node | What it shows |
|---|---|
| **Leaf input** | **Leaf index · zero-based**, **Leaf hash · hexadecimal** and the **Signed evidence envelope**. Click **View raw evidence** to show the envelope in Base64. |
| **Sibling** | The **Sibling hash** and the **Sibling position** (left or right of the current node). Siblings are listed from the bottom of the tree to the top. |
| **Intermediate node** | The point where the current path is combined with a sibling. The proof does not include this hash. You compute it. |
| **Stored root** | **Root hash · hexadecimal**, **Algorithm**, **Leaf count** and **Batch ID**. |

To check the proof yourself:

1. Compute the leaf hash from the signed evidence envelope.
2. For each sibling, from the bottom up, compute the parent hash. Put the sibling on the left or the right as shown in **Sibling position**.
3. Compare the final hash with the **Stored root**. They must be equal.

**Inspect Merkle proof** is available only for a frame that belongs to a batch and has signed evidence.

## Delete a batch

Deleting a batch removes the batch commitment and every stored frame in the batch. You cannot undo it. The agent cannot create a deleted batch again.

1. Open the batch.
2. Click **Delete batch**.
3. Check the batch ID and the **Agent DID** in the confirmation dialog.
4. Click **Delete batch**.

Keep the window open until the server responds. The batch then disappears from the list.

You can also delete from the frame list: click **View frames**, select the frames, and click **Delete selected**. A committed batch cannot be partly deleted. You must select all of its frames, and the batch commitment is removed with them.

Committed roots and frame evidence cannot be edited.
