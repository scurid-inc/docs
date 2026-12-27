---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# View runtime flags

Check how an approved Edge Agent started without signing in to the device.

1. **Open an agent.** In **Agents**, select Line 01 Rover from the approved list.
2. **Find Flags.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Flags** below the agent’s name to see its last reported settings.
3. **Check the interval.** Read **syncrate**. In this example, the agent checks in every 10 seconds.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 0", "Revoked: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Pending 0", "Approved 3"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]}},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "buttons", "items": [{"label": "Flags", "icon": "flag", "hl": true}], "note": "Scurid Edge Agent"},
    {"t": "rows", "items": [{"label": "Overview", "bold": true}, {"label": "General info"}, {"label": "Context"}]}]},
  {"nav": "Agents", "crumb": "Agents   /   Line 01 Rover", "title": "Runtime flags", "body": [
    {"t": "table", "head": ["FLAG", "VALUE"], "rows": [["address", "localhost"], ["name", "line01-rover"], ["port", ":4040"], ["syncrate", "10s"]], "hl": 3}],
   "stamp": "Last reported   09:40 UTC"}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The flags are reported by the agent itself, so you see how the device was started.

## Before you begin

- The agent must be approved. An agent reports its flags only after approval.
- The agent must be able to reach the server's MQTT port, `8883` by default. See [Ports](../reference/ports.md).

## Open the runtime flags

1. Go to **Agents** and open the agent.
2. In the header, below the agent's name, click **Flags**.

A **Runtime flags** panel opens with a table of **FLAG** and **VALUE**, sorted by flag name. The panel is read-only. To change a flag, restart the agent on the device with the new value.

Click **Flags** again or the close button to close the panel.

On iPhone and iPad, open the agent from the **Agents** tab and tap **Flags**.

![Agent details](../img/v26-1-3/ios-agent-detail-dark.png#only-dark){ width=260 }![Agent details](../img/v26-1-3/ios-agent-detail-light.png#only-light){ width=260 }
![Runtime flags](../img/v26-1-3/ios-agent-flags-dark.png#only-dark){ width=260 }![Runtime flags](../img/v26-1-3/ios-agent-flags-light.png#only-light){ width=260 }

## What is reported

The agent reports every command-line flag it accepts, with the value in effect. Flags you did not set are listed with their default value. An empty value is shown as `""`.

For example:

| FLAG | VALUE |
|---|---|
| `address` | `localhost` |
| `name` | `gateway01` |
| `port` | `:4040` |
| `spaaddr` | `scurid.example.com:443` |
| `syncrate` | `10s` |

Values are shown as the agent was started. `mode` and `otainagent` show what was passed on the command line, not which process is handling over-the-air updates at the moment.

See [Agent flags](../agent/flags.md) for what each flag does.

The line at the bottom of the panel shows when the agent last reported, in UTC.

| Panel shows | Meaning |
|---|---|
| **Last reported** with a date and time | The values come from the agent's most recent report. |
| **No flag report yet** and **Awaiting first report** | The server has no report from this agent. The agent may be offline, not yet approved, or running a version that does not report flags. |
| **No flags defined** | The agent reported an empty list. |

## When the values update

The agent sends a report:

- after it is approved
- each time it starts
- each time it reconnects to the server

The server keeps the latest report for each agent, so you can see the flags of an agent that is currently offline.

If a report arrives while the panel is open, the table updates in place and the rows that were added or changed are highlighted for a few seconds.
