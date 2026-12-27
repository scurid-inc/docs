---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Approve, revoke and re-verify devices

Review pending agents and identities in the App and decide which devices are trusted.

1. **Show pending agents.** Go to **Agents** and select **Pending**.
2. **Open the agent.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> the agent to open it.
3. **Review the agent.** **General info** shows its identity and version, and **Context** shows the hardware and network details the agent sent with its request.
4. **Approve the agent.** <span class="sg-d">Click **Approve**.</span><span class="sg-p">Tap **Agent actions**, then **Approve**.</span>

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 2", "Pending: 1", "Revoked: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Pending 1", "Approved 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · Approved"},
      {"name": "Ground station", "sub": "0x90bF3a6C…d17B0 · Approved"}]}]}},
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 2", "Pending: 1", "Revoked: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "No organisation", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Pending 1", "Approved 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · Pending", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Pending", "body": [
    {"t": "tabs", "items": ["Overview", "General info", "Context"], "on": 1, "hl": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agent Identity", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agent Version", "value": "v26.1.3.0"}]}],
   "phone": {"body": [
    {"t": "rows", "items": [{"label": "Agent actions"}]},
    {"t": "rows", "items": [{"label": "Overview"}, {"label": "General info", "hl": true}, {"label": "Context"}]}]}},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Pending", "body": [
    {"t": "buttons", "items": [{"label": "Approve", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overview", "General info", "Context"], "on": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agent Identity", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agent Version", "value": "v26.1.3.0"}]}],
   "phone": {"crumb": "Agents   /   Line 01 Rover", "title": "Agent actions", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Approve", "hl": true}]}]}}
]}
</script>

A device is trusted in two stages. You approve the Edge Agent first, then the identities that the agent registers. Agents are listed under **Agents** and identities under **Identities**.

## Before you begin

- The Edge Agent must be running on the device and pointed at your server. See [Install the Edge Agent](install-edge-agent.md).
- Your user needs a role that allows changes to devices. See [Roles](../app/user_group_mgmt.md).

## Agent and identity statuses

Both pages group their entries by status. Select a status at the top of the list to see its entries and the count for each.

| Page | Status | Meaning | Actions available |
|---|---|---|---|
| **Agents** | **Pending** | The agent has asked to register and is waiting for your decision. | **Approve** |
| **Agents** | **Approved** | The agent is trusted. | **Reverify**, **Revoke** |
| **Agents** | **Revoked** | Trust was withdrawn. The agent cannot be approved again. | None |
| **Identities** | **Pending** | The identity has been registered by a device and is waiting for your decision. | **Approve**, **Reject** |
| **Identities** | **Approved** | The identity is trusted. | **Reverify**, **Revoke** |
| **Identities** | **Rejected** | The identity was rejected while pending, or revoked after approval. | None |

For the full set of states an identity can be in, see [Identity lifecycle](identity-lifecycle.md).

## Approve a pending agent

The steps are in the guide at the top of this page.

The agent moves to the **Approved** list. The device learns about the approval the next time the agent checks in.

## Approve or reject an identity

1. Go to **Identities** and select **Pending**.
2. Click the identity to open it.
3. Review **General info** and **Context**. **Agent Identity** shows which agent registered it.
4. Optional: select **Store locally** to record the approval on your Scurid Server only.
5. Click **Approve**, or click **Reject** and then **Confirm**.

An approved identity moves to the **Approved** list. A rejected identity moves to the **Rejected** list and cannot be approved again.

If the agent belongs to an organization with a limit on identities per agent, the App checks the limit when you approve:

- If the approval would use a large part of the agent's remaining budget, the App shows **Identity budget warning**. Click **Approve** to continue.
- If the agent has reached its limit, the approval is refused.

See [Organizations](../app/organisation.md) to change the limit.

## Approve or revoke in bulk

You can act on several agents or identities at once.

1. Go to **Agents** or **Identities**.
2. Select **Pending** to approve entries, or **Approved** to revoke them.
3. Select the checkbox on each entry you want to include. A bar shows how many are selected.
4. Click **Approve** or **Revoke** in the bar.
5. Confirm in the dialog.

A progress panel shows how many entries have been processed. The identity budget checks also apply to bulk approvals.

## Revoke a device

Revoking withdraws trust from an approved agent or identity.

!!! warning
    Revoking cannot be undone. A revoked agent or identity cannot be approved again.

1. Go to **Agents** or **Identities** and select **Approved**.
2. Click the entry to open it.
3. Click **Revoke**.
4. Click **Confirm**.

A revoked agent moves to the **Revoked** list. A revoked identity moves to the **Rejected** list.

## Re-verify a device

Re-verifying checks an approved agent or identity again and updates the time it was last verified.

1. Go to **Agents** or **Identities** and select **Approved**.
2. Click the entry to open it.
3. Click **Reverify**.

**Last Verified** on **General info** shows the new time.

## Approve automatically

You can let the server approve device identities without a manual review when they come from an agent you have already approved. Agents themselves are always approved by a person.

1. Go to **Settings > Identity**.
2. Turn on **Auto Approve**.

While the setting is on, new identities from approved agents are approved as they arrive. The setting is off by default. See [Onboard devices automatically](../app/autonomousDeviceOnboarding.md).

## See also

- [Identity lifecycle](identity-lifecycle.md)
- [Rotate device identities](identity-rotation.md)
- [Organize identities with tags](tags.md)
- [Create and register an identity](../zero-trusttotrustedIdentityforyourIoTDevice.md)
