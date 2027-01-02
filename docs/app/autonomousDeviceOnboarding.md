---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Onboard devices automatically

Approve a new Edge Agent in the App, then let the server approve the identities that the agent registers.

1. **Show pending agents.** After the agent has started on the device, go to **Agents** and select **Pending**.
2. **Open the agent.** Select the agent to review. Along with its identity, the agent sends the related hardware details.
3. **Approve the agent.** <span class="sg-d">Click **Approve**.</span><span class="sg-p">Tap **Agent actions**, then **Approve**.</span> The agent is then available in the **Approved** list.
4. **Open Identity settings.** <span class="sg-d">Go to **Settings > Identity**.</span><span class="sg-p">Open the **Settings** tab and tap **Identity approval**.</span>
5. **Turn on Auto Approve.** Turn on **Auto Approve**. New identities from approved agents are then approved without a manual review.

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
    {"t": "buttons", "items": [{"label": "Approve", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overview", "General info", "Context"], "on": 0}],
   "phone": {"crumb": "Agents   /   Line 01 Rover", "title": "Agent actions", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Approve", "hl": true}]}]}},
  {"nav": "Identity", "title": "Identity", "body": [
    {"t": "switch", "label": "Auto Approve", "on": false}],
   "phone": {"title": "Settings", "body": [
    {"t": "rows", "items": [{"label": "Server connection"}, {"label": "Identity approval", "hl": true}, {"label": "Server"}]}]}},
  {"nav": "Identity", "title": "Identity", "body": [
    {"t": "switch", "label": "Auto Approve", "on": true, "hl": true}],
   "phone": {"crumb": "Settings", "title": "Identity approval"}}
]}
</script>

Agent framework, as part of the core functionality, enables you to have your devices generate identity and reach out for identity workflow actions.

## Features
1. Simplifies tracking of all agents deployed in your IoT network
2. Extends device identity tracking not only to  each device but also to each agent
3. Capabilities to auto-approve an identity when coming from the trusted agents, further simplifying the individual identity workflow

## Step 1 - Executing Scurid Edge Agent on IoT device
1. Run agent `./scuridedgeagent` 
   1. It exposes `-syncrate` flag `./scuridedgeagent -syncrate 90s`
   2. `-syncrate` defines how often the Edge agent will check for the pending agent's status with the Scurid backend
   3. Agent starts using `-syncrate` on agent startup. After the agent's status is confirmed, it keeps using `-syncrate` as the rate of its heartbeat to the server
2. Post successful run of the agent, it will automatically set up `config.yaml` at location defined with the flag `-store` file with a new agent identity, if none created so far, and will attempt to contact the server passed to the agent using `-spaaddr` flag to inform the server about new agent's identity
3. Post user's review of the identity, depending on the decision (i.e. approved / revoked ) agent will download the approval key which will be appended to `config.yaml`

## Step 2 - Agent workflow via Scurid App or APIs

Once the agent is installed and successfully run on an IoT hardware, it will send out on-boarding request which can be reviewed either via `Scurid App` or `Scurid Backend's APIs`  

### Scurid App
The steps are in the guide at the top of this page.

![pending agents](../img/v26-1-3/agents-pending-dark.png#only-dark){ width=800 } ![pending agents](../img/v26-1-3/agents-pending-light.png#only-light){ width=800 }

![pending agents](../img/pendingAgentDetails.png){ width=800 }

![pending agents](../img/v26-1-3/agents-card-dark.png#only-dark){ width=800 } ![pending agents](../img/v26-1-3/agents-card-light.png#only-light){ width=800 }


### Scurid backend's APIs
Backend exposes following set of Agent ID related workflow APIs under `PlatformAPIv2` which can be integrated into your own IoT platform or Analytics platform 

#### Related APIs
1. `GetAgentsList` : Provides list of all the agent related identities on the backend server

2. `GetAgentInfo` : Provides an agent’s detailed information

3. `RegisterAgent` : Used  for approving a pending agent identity, Scurid SSI service call is wrapped within to appropriately handle data on the DLT managed under SSI

4. `RevokeAgent`: Revokes access for an agent, this is a global revocation of the agent’s identity, Scurid SSI service call is wrapped within to appropriately handle data on the DLT managed under SSI

5. `VerifyAgent` : Re-verifies an already approved agent identity,Scurid SSI service call is wrapped within to appropriately handle data on the DLT managed under SSI

## Automating device identity
With agent's setup successfully completed, you can now choose to enable automatic approval of device identities coming from the approved agent.
By default, this is disabled - requiring manual approval of the identities. 

To enable automatic identity approval, enable required configuration in the ID subsystem, which can be accessed via 
#### Option 1 : Enable via App's UI
The steps are in the guide at the top of this page.

![general settings](../img/v26-1-3/settings-general-dark.png#only-dark){ width=800 } ![general settings](../img/v26-1-3/settings-general-light.png#only-light){ width=800 }

![id settings](../img/v26-1-3/settings-identity-dark.png#only-dark){ width=800 } ![id settings](../img/v26-1-3/settings-identity-light.png#only-light){ width=800 }

#### Option 2 : Enable via Backend APIs
1. API endpoint group named `Subsystems` which contains two APIs
2. `GetIDSettings` : Allows the caller to get currently configurable settings for the `Subsystem`
   1. `autoApproveDeviceID` which enables/disables auto-approve function for the device identities
   2. To offer full control to the users, this settings is set to `false` by default, i.e. users can decide to review each identity despite having an approved agent creating these identities.
   3. `SetIDSettings` : Allows the caller to set the desired state for configurable settings like `autoApproveDeviceID`

Once the agent is approved and for the time period `autoApproveDeviceID` is enabled - all upcoming new identities from the approved agents will be auto approved!