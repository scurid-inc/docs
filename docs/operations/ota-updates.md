---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Update agents over the air

Roll out a new Edge Agent release to devices from the App.

1. **Open the update page.** Go to **Settings > Over the air update**.
2. **Select the agents.** Select the checkbox of each agent to update. To select every agent in the list, click **Select all**.
3. **Choose the release.** Optional: in **Target Version**, choose the release for an agent. If you do not choose, the App uses the latest release that matches the agent.
4. **Apply.** Click **Apply**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Over the air update", "body": [
    {"t": "text", "text": "Latest Agent Release: v26.1.3.0"},
    {"t": "table", "mono": false, "head": ["Agent Name", "Version", "Target Version"], "rows": [
      ["Line 01 Rover", "v26.1.2.0", "v26.1.3.0"],
      ["Inspection arm", "v26.1.2.0", "v26.1.3.0"],
      ["Ground station", "v26.1.3.0", "Up to date"]]}]},
  {"nav": "Over the air update", "body": [
    {"t": "buttons", "items": [{"label": "Select all"}], "note": "2 agents selected"},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "Over the air update", "body": [
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "select", "label": "Target Version", "value": "v26.1.3.0", "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "select", "label": "Target Version", "value": "v26.1.3.0"}]},
  {"nav": "Over the air update", "body": [
    {"t": "text", "text": "Deployment Workflow"},
    {"t": "text", "text": "Deployment: Immediate", "muted": true},
    {"t": "buttons", "items": [{"label": "Schedule"}, {"label": "Apply", "primary": true, "hl": true}], "note": "2 agents selected"}]}
]}
</script>

!!! warning "Experimental"
    This feature is experimental and can change without notice.

You choose the agents and the target release, and each agent downloads the release, replaces its own binary and restarts.

## Before you begin

- The agents run in the default mode, `-mode auto`. In this mode the agent starts an upgrade manager next to itself, which carries out the update.
- The agent's `-store`, `-pkg` and `-log` paths are on storage that is writable and survives a restart.
- The agents are connected to the server. An agent that is offline receives the update the next time it synchronizes.

## How over-the-air updates work

1. In the App, you assign a target release to one or more agents. The server keeps this as the agent's update configuration.
2. The agent reads the update configuration when it synchronizes with the server.
3. If you scheduled the deployment, the agent waits until that time.
4. The agent downloads the release through the Scurid Server and stages it under its `-pkg` path.
5. The agent backs up its store, its logs and its update files to an `upgrade-backups` folder next to the `-store` path.
6. The agent stops, archives the version that is running, puts the new binary in place and starts again.
7. The agent reports its status to the server, and the App shows it.

If the update fails while it is being applied, the agent tries to go back to the version it archived in step 6.

If an update does not complete, the agent tries again when it synchronizes. It waits longer after each attempt, up to 30 minutes between attempts.

After the first update, the agent runs from `<pkg>/managed/<binary name>`. To use a different location, start the agent with `-managedbin`.

On every operating system except Windows:

- When the device starts the file you installed the agent with, for example after a reboot, the agent switches to the managed binary if an update put a newer version there.
- Once an update is confirmed, the agent also replaces the file you installed it with, if that file holds an older version. It keeps the old file in `<pkg>/archive/launcher`.

On Windows, the file you installed the agent with is not replaced.

## Check agent versions

1. In the App, go to **Settings > Over the air update**.

    **Latest Agent Release** at the top shows the newest release the server knows about. To load the release list again, click **Refresh**.

2. Read the table. Each row is one agent.

    | Column | Shows |
    |---|---|
    | **Agent Name** | The agent's name. |
    | **Organization** | The organization the agent belongs to. |
    | **Version** | The version the agent runs now, and the version it registered with. |
    | **Last Seen** | When the agent last connected. |
    | **Target Version** | The releases you can deploy to this agent, or its update status. |

3. To narrow the list, use **Find and Scope**. Type in **Search by agent, DID, organization or version**, or filter by **Organizations**. To remove all filters, click **Reset filters**.

**Target Version** shows one of the following:

| Value | Meaning |
|---|---|
| **Up to date** | No newer release exists for this agent. |
| A list of versions | Newer releases that match the agent's operating system and architecture. |
| **Configured** | An update is assigned and the agent has not started it yet. |
| **OTA in progress** | The agent is applying an update or going back to the previous version. |

A status badge in the row shows what the agent last reported: **OTA configured**, **OTA applying**, **OTA applied**, **OTA rolling back**, **OTA rolled back** or **OTA failed**. Hover over **OTA failed** to read the error.

If the App cannot tell which operating system and architecture an agent runs, it lists all newer releases and asks you to select the right one yourself. **Select all** does not select such an agent.

## Deploy a release

The steps are in the guide at the top of this page.

For an agent whose operating system and architecture the App cannot tell, you must choose the release in **Target Version**.

The App confirms with **OTA configuration applied to N agent(s).** and then reports progress as the agents start, finish or fail.

Agents that already have an update assigned, or are in the middle of one, are skipped. Agents with no matching release are skipped too, and so are agents whose operating system and architecture the App cannot tell when you chose no release for them. The App reports them with **Skipped N agent(s) due to binary mismatch.**

When an agent has finished, its row shows **OTA applied** and **Version** shows the new version.

## Schedule a deployment

By default, **Deployment Workflow** shows **Deployment: Immediate** and agents start the update as soon as they read it.

1. In **Deployment Workflow**, click **Schedule**.
2. Choose a date, then a time.
3. Select the agents and click **Apply**.

The agents receive the update configuration now and start the update at the scheduled time.

To go back to an immediate deployment before you click **Apply**, click **Clear** next to **Schedule**.

## Clear an update configuration

You can withdraw an update that an agent has not started. The row shows **Configured**.

1. In the agent's row, click the clear icon next to **Configured**.
2. In **Clear OTA Configuration**, click **Clear**.

The agent no longer receives the update instruction. You cannot clear an update while the row shows **OTA in progress**.

## Rollback

**Rollback to Previous Version** is shown in **Deployment Workflow** but is temporarily unavailable. You cannot start a rollback from the App.

An agent still goes back on its own when an update fails while it is being applied. The row then shows **OTA rolled back** or **OTA failed**.

To move an agent to an older release yourself, install that release on the device. See [Install the Edge Agent](../devices/install-edge-agent.md).

## Related

- [Agent flags](../agent/flags.md)
