---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Rotate device identities

Set a rotation policy so an agent gives its identity a new key on a schedule, and follow the identity's keys from the first one to the one in use.

1. **Open the agent.** Go to **Agents** and open the agent.
2. **Find the rotation settings.** Select the **General info** tab and scroll to **IDENTITY ROTATION**.
3. **Set the schedule.** Enter the number of days for **Rotate every**, **Start rotation before** and **Force rotation after overdue**.
4. **Keep the algorithm.** Leave **Algorithm** set to **ECDSA**.
5. **Set the acceptance period.** Enter the number of days for **Accept replaced identity for**.
6. **Save the policy.** Click the save icon next to the **IDENTITY ROTATION** heading. The App shows "Identity rotation saved".

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 0", "Revoked: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "tabs", "items": ["Overview", "General info", "Context"], "on": 1, "hl": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agent Identity", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agent Version", "value": "v26.1.3.0"}]},
    {"t": "text", "text": "IDENTITY ROTATION", "muted": true},
    {"t": "rows", "chevron": false, "items": [{"label": "Next rotation", "value": "Not set"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "text", "text": "IDENTITY ROTATION", "muted": true},
    {"t": "field", "label": "Rotate every", "value": "90", "hl": true},
    {"t": "field", "label": "Start rotation before", "value": "7"},
    {"t": "field", "label": "Force rotation after overdue", "value": "3"}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "field", "label": "Force rotation after overdue", "value": "3"},
    {"t": "text", "text": "Algorithm"},
    {"t": "chips", "items": ["ECDSA", "Post Quantum - Coming soon"], "on": 0, "hl": 0},
    {"t": "field", "label": "Accept replaced identity for", "placeholder": "0"}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "text", "text": "Algorithm"},
    {"t": "chips", "items": ["ECDSA", "Post Quantum - Coming soon"], "on": 0},
    {"t": "field", "label": "Accept replaced identity for", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [{"label": "Next rotation", "value": "Not set"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "text", "text": "IDENTITY ROTATION", "muted": true, "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Rotate every", "value": "90 days"},
      {"label": "Start rotation before", "value": "7 days"},
      {"label": "Force rotation after overdue", "value": "3 days"}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

## How rotation works

A rotation policy belongs to one agent and applies to the agent's own identity. An agent without a policy keeps its key and never rotates.

A rotation changes the key of the agent's identity, not the identity. The agent keeps its DID, and with it its place in the **Approved** list, its organization, its data settings and streams, and its place in each subscriber's list of agents.

Once a policy is saved, this happens without further action from you:

1. The server delivers the policy to the agent. The agent receives it when it connects and again whenever you change it.
2. When the rotation is due to start, the agent creates a new key and asks the server to add it to its identity.
3. The server accepts the new key only from the agent that holds the identity's current key. It adds the new key to the identity's DID document and marks the previous key as replaced.
4. The server restarts the schedule from the time of the rotation and sends the agent its policy again.
5. The agent signs with the new key from then on.

You do not approve anything by hand.

The schedule counts from the time the policy was first saved for the current identity. Editing the policy later does not move that starting point. After a rotation, the schedule counts from the rotation.

Three dates follow from the policy:

| Date | When | What happens |
|---|---|---|
| Starts | **Rotate every** minus **Start rotation before** | The agent starts the replacement. |
| Due | **Rotate every** | The identity has reached its intended lifetime. |
| Forced | **Rotate every** plus **Force rotation after overdue** | The replacement is forced if it has not happened yet. |

For example, with **Rotate every** set to 90 days, **Start rotation before** set to 7 days and **Force rotation after overdue** set to 3 days, a policy saved on 1 January gives: starts 25 March, due 1 April, forced 4 April.

## Before you begin

- You must be signed in as an administrator to save a policy.
- The agent must be approved. The policy is delivered to approved agents only.
- The agent must be able to reach the server's MQTT port, `8883` by default. The policy is delivered over that connection. See [Ports](../reference/ports.md).

## Set a rotation policy

The steps are in the guide at the top of this page.

The App shows "Identity rotation saved". **Next rotation** shows the three dates, for example `Starts 25/03/2027 · Due 01/04/2027 · Forced 04/04/2027`, and the **Identity lineage** panel appears below the fields.

If you change the policy later, the agent checks straight away whether a rotation is now due under the new values.

Each change to a policy is recorded in the identity log.

## Policy fields

All durations are whole days.

| Field | Meaning | Allowed values |
|---|---|---|
| **Rotate every** | How long an identity is used before the agent replaces it. | 1 or more |
| **Start rotation before** | How early the agent starts the replacement, so the new identity is ready in time. | 0 or more, and less than **Rotate every** |
| **Force rotation after overdue** | How long an identity may stay in use past its due date before the replacement is forced. | 0 or more |
| **Algorithm** | Key algorithm of the key created at the next rotation. | **ECDSA** |
| **Accept replaced identity for** | How long the server still accepts signatures made with the replaced key after a rotation. | 0 or more |
| **Next rotation** | Read-only. The start, due and forced dates, counted from when the policy was first saved for this identity. Dates in the past mean the rotation is already due. Shows "Not set" when no policy is saved. | |

The App reports these errors next to a field:

| Message | Cause |
|---|---|
| "At least 1 day" | **Rotate every** is empty or 0. |
| "Shorter than Rotate every" | **Start rotation before** is equal to or greater than **Rotate every**. |
| "Whole days" | The field is empty or not a whole number. |

If saving fails with "Only an administrator can change identity rotation", sign in with an administrator account.

## View identity lineage

The **Identity lineage** panel shows the agent's identity, its keys and when the next rotation is due.

1. Go to **Agents** and open the agent.
2. Select the **General info** tab and scroll below the **IDENTITY ROTATION** fields.

The panel appears once a policy is saved. Below its title, it shows the agent's DID. After the first rotation, it also shows the number of rotations and when the last one happened, for example `2 rotations · Last rotated 01/04/2027 10:00 UTC`.

It contains up to four boxes:

| Box | Shows |
|---|---|
| **POLICY** | The rotation interval, when the policy was saved and by whom. |
| **PREVIOUS IDENTITY KEY** | The key that the current one replaced, marked **Replaced**, with the time it was replaced and the time until which its signatures are accepted. Shown only after a rotation has happened. |
| **CURRENT IDENTITY KEY** | The key the identity signs with now, marked **Active**, and since when. |
| **NEXT ROTATION** | The due date of the next rotation, marked **Scheduled**, with its start and forced dates. Shown only while the start date is in the future. |

Keys are shortened in the panel. Hover over one to see it in full.

### DID document

Below the boxes, **DID DOCUMENT** lists the identity's keys as recorded by the server.

| Item | Shows |
|---|---|
| **Updated** | When the document last changed. |
| `id`, `controller` | The agent's DID. |
| `created` | When the identity was created. |
| Key table | The most recent keys, newest first, with the columns **KEY**, **USE**, **ADDED**, **REPLACED** and **ACCEPTED UNTIL**. **USE** shows **Active** for the key in use and **Replaced** for earlier keys. |

To copy the document, click **Copy JSON**.

If the identity has more keys than the table shows, click **Show all** *N* **keys**. The **IDENTITY KEYS** dialog lists them. To find one, type in **Search key address**.

Records that the agent signed with a replaced key before the rotation still verify. The server accepts such records until the **Accept replaced identity for** period ends. To check signatures in your own system after a rotation, see [Verify record signatures](../data/mqtt/verify-signatures.md#after-a-key-rotation).

## Rotation after a compromise

A scheduled rotation replaces a healthy identity. If you believe a device's private key has been exposed, do not wait for the schedule. The server API lets an administrator mark the identity as compromised with `MarkDIDCompromised`, review what it signed with `GetCompromisedDIDReport`, and approve a replacement with `ApproveNewDIDAfterCompromise`. These operations are not available in the App.

!!! note "Draft"
    This section is being written.

## What older agents do

!!! note "Draft"
    This section is being written.
