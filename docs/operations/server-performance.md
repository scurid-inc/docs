---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Monitor and limit server load

See the server's machine, memory, connections and capacity health, and set limits on how much data agents can send at once.

1. **Open Server settings.** In the App, go to **Settings > Server**.
2. **Open Capacity.** Click **Capacity**.
3. **Edit the limits.** Click **Edit limits**.
4. **Enter the limits.** Enter the limits. Leave a field empty for no limit.
5. **Save.** Click **Save**. The limits apply immediately.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Server", "title": "Server", "status": "Healthy", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "CPU", "value": "12%"},
      {"label": "Connections", "value": "5"}]},
    {"t": "text", "text": "Capacity · agents uploading device data"},
    {"t": "buttons", "items": [{"label": "Capacity"}]}]},
  {"nav": "Server", "title": "Server", "status": "Healthy", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "CPU", "value": "12%"},
      {"label": "Connections", "value": "5"}]},
    {"t": "text", "text": "Capacity · agents uploading device data"},
    {"t": "buttons", "items": [{"label": "Capacity", "hl": true}]}]},
  {"nav": "Server", "crumb": "Server", "title": "Capacity", "body": [
    {"t": "text", "text": "Performance limits on this server"},
    {"t": "buttons", "items": [{"label": "Edit limits", "hl": true}]},
    {"t": "table", "mono": false, "head": ["Limit", "Set to", "Now"], "rows": [
      ["Agents uploading at once", "No limit", "3"],
      ["Agents draining at once", "16", ""],
      ["Normal capacity", "Not set", ""]]}]},
  {"nav": "Server", "crumb": "Capacity", "title": "Performance limits", "body": [
    {"t": "field", "label": "Normal capacity", "value": "40", "hl": true},
    {"t": "field", "label": "Agents uploading at once", "value": "50"},
    {"t": "field", "label": "Records per second"},
    {"t": "field", "label": "Share for draining backlogs"}]},
  {"nav": "Server", "crumb": "Capacity", "title": "Performance limits", "body": [
    {"t": "field", "label": "Share for draining backlogs"},
    {"t": "field", "label": "Agents draining at once"},
    {"t": "buttons", "items": [{"label": "Cancel"}, {"label": "Save", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

## Before you begin

- You are signed in to the App as an administrator. Other users see **For administrators** instead of the page.

## Open Server settings

1. In the App, go to **Settings > Server**.

The page opens on the overview. The header shows the server's host name, its CPU, memory, disk, operating system and Scurid Server version, how long it has been running, and a health status.

| Status | Meaning |
|---|---|
| **Healthy** | CPU, memory and disk are all under their alert thresholds. |
| **Needs attention** | CPU is above 70%, memory is above 90% or the disk is more than 85% full. |
| **No data yet** | The App has not received a sample from the server. |

Below the header, four tiles show the latest sample. The server takes a sample every 10 seconds.

| Tile | Shows |
|---|---|
| **CPU** | CPU usage, the number of CPUs and the load average. |
| **Memory** | Memory in use, total memory and the memory used by the Scurid Server process. |
| **Disk** | Disk space in use, total size, percent full and the current write rate. |
| **Connections** | Connected agents, subscribers and Apps. |

### Read the history

The chart at the bottom of the overview shows how one measurement changed over time.

1. Choose a measurement: **CPU**, **Memory**, **Disk** or **Records/s**.
2. Choose a period: **1 hour**, **24 hours** or **30 days**.

Under the chart you see the peak and the average for the period.

## Capacity health

The **Capacity · agents uploading device data** card compares the agents that upload device data now with what the server is set up to handle.

| Figure | Shows |
|---|---|
| **Deployed** | Agents uploading device data now, and the records stored per second. |
| **Normal capacity** | The number of agents the server handles comfortably, and how many more fit. **Not set** until you enter it. |
| **Maximum** | The limit on agents uploading at once, and how many more fit. **No limit** until you set one. |

To see the details, click **Capacity**. The **Capacity** view shows the headroom in agents and a table, **Performance limits on this server**, with each limit, what it is set to and the current value.

**Normal capacity** is a number you enter, not one the server works out. Set it to the number of agents at which your server keeps its CPU under 70% and stores 99% of records within 2 seconds.

## Performance limits

Performance limits protect the server. They are not related to your licence. They are stored on the server and apply to all agents.

By default no limit is set, apart from the 16 agents that can send a backlog at the same time.

The steps are in the guide at the top of this page. Leave a field empty for no limit.

| Field | Meaning | When empty |
|---|---|---|
| **Normal capacity** | The number of agents shown as normal in the App. The server raises an alert when more agents upload. | Not set, no alert |
| **Agents uploading at once** | The most agents that upload device data at the same time. | No limit |
| **Records per second** | The most records the server stores per second, for all agents together. | No limit |
| **Share for draining backlogs** | The percentage of **Records per second** that agents sending a backlog can use together. | 50% |
| **Agents draining at once** | The most agents that send a backlog at the same time. At most 10000. | 16 |

The limits apply immediately. The **Capacity** view shows who changed them last and when.

When **Agents uploading at once** is set, **Normal capacity** cannot be higher than it.

### Backlogs

An agent that was disconnected keeps its records and sends them when it reconnects. The server treats a batch as a backlog when its oldest record was captured more than a minute ago.

**Share for draining backlogs** and **Agents draining at once** keep these agents from using the whole record rate, so that agents sending current data are not held up after an outage. **Share for draining backlogs** only takes effect when **Records per second** is set. **Agents draining at once** always applies.

## What agents do when a limit is reached

The server never drops data because of a limit.

| Limit reached | What happens |
|---|---|
| **Agents uploading at once** | The server refuses the upload of any further agent. The agent keeps its records and tries again later. |
| **Records per second** | The server delays confirming batches. The agent keeps the records until the server confirms them. |
| **Agents draining at once** | Further agents with a backlog wait for their turn. |

To follow the uploads of each agent, see [Monitor data flow](../data/monitor-data-flow.md).

## Server alerts

The server raises an alert when it crosses one of these thresholds, and a second notice when it is back to normal.

| Alert | Raised when |
|---|---|
| Disk | The disk is more than 85% full. |
| Memory | Memory usage is above 90%. Raised by servers running on Linux only. |
| CPU | CPU usage stays above 70% for 5 minutes. |
| Capacity | More agents upload device data than **Normal capacity**. Raised only when **Normal capacity** is set. |

Administrators receive alerts as [notifications](notifications.md) in the App.

## Related

- [Server metrics](../monitoring.md) for Prometheus and Grafana
