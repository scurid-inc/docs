---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Monitor devices with Autonomous Edge

Turn on Autonomous Edge for an organization, so that its devices report anomalies to the Device Monitoring dashboard in the App.

1. **Open the organization.** In the App, go to **Settings > Organizations** and open the organization.
2. **Check the devices.** On the **Devices** tab, check that the devices you want to monitor are listed. To add one, click **Add Device**.
3. **Open AutonomousEdge.** Open the **AutonomousEdge** tab.
4. **Turn it on.** Turn on **Autonomous Edge Intelligence**.
5. **Save.** Click **Save**.
6. **Confirm.** In **Enable Autonomous Edge Intelligence**, click **Confirm**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Organizations", "title": "Organizations", "body": [
    {"t": "rows", "items": [{"label": "Assembly floor", "hl": true}, {"label": "Test site"}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Devices", "Identities Overview", "Settings", "AutonomousEdge"], "on": 0},
    {"t": "buttons", "items": [{"label": "Add Device"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover", "hl": true}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Devices", "Identities Overview", "Settings", "AutonomousEdge"], "on": 0, "hl": 3},
    {"t": "buttons", "items": [{"label": "Add Device"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover"}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Devices", "Identities Overview", "Settings", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true, "hl": true},
    {"t": "buttons", "items": [{"label": "Save", "primary": true}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Devices", "Identities Overview", "Settings", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true},
    {"t": "buttons", "items": [{"label": "Save", "primary": true, "hl": true}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["Devices", "Identities Overview", "Settings", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true}],
   "dialog": {"title": "Enable Autonomous Edge Intelligence", "body": [
     {"t": "text", "text": "Are you sure you want to enable Autonomous Edge Intelligence for Organization \"Assembly floor\"?"}],
    "actions": [{"label": "Confirm", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "Experimental"
    This feature is experimental and can change without notice.

Autonomous Edge runs on the device and learns what normal behavior looks like for that device. When CPU, memory or network activity moves away from normal, it raises an anomaly, classifies it and reports it to the Device Monitoring dashboard in the App.

Detection runs on the device itself. The results are sent over the network, so the dashboard only shows a device while the device is connected.

## Requirements

- A Linux device running the Scurid Edge Agent. Autonomous Edge is supported on agents running on Linux only.
- Autonomous Edge installed on the device as the `autonomous-edge` service. The agent starts and stops this service.
- The agent assigned to an organization. You turn Autonomous Edge on for a whole organization, not for one device.
- The Scurid App on macOS to read the dashboard. On Linux and Windows, **Logs > Device** is not available.

### Install Autonomous Edge on the device

!!! note "Draft"
    This section is being written.

## How detection works

Autonomous Edge samples the device at a regular interval and uses two detectors together:

| Detector | How it works | Its anomalies are diagnosed as |
|---|---|---|
| Autoencoder | A model trained on the device. It flags samples it cannot reproduce. | CPU, login or network categories |
| Moving average | Compares each new value with a moving average of recent values. | Memory categories |

One unusual sample does not raise an anomaly. Each detector looks at its most recent samples, and an anomaly is raised when the share of unusual samples reaches the detector's threshold. The dashboard shows this share as the anomaly ratio.

When it first starts, Autonomous Edge samples the device to learn a baseline, then begins detecting. It can retrain later and switch to the new model without stopping.

## Enable Autonomous Edge

The steps are in the guide at the top of this page.

Each agent in the organization picks up the setting the next time it synchronizes with the server and starts the `autonomous-edge` service on its device. The **AutonomousEdge** tab now lists the organization's devices with their **Retrain** and **Reset** controls.

!!! note "Devices you add later"
    The setting is applied to the devices that are in the organization when you save. After you add a device to an organization that already has Autonomous Edge on, turn **Autonomous Edge Intelligence** off and save, then turn it on and save again.

### Turn Autonomous Edge off

1. On the **AutonomousEdge** tab, turn off **Autonomous Edge Intelligence**.
2. Click **Save**, then **Confirm**.

Each agent in the organization stops the `autonomous-edge` service on its device.

## Read the dashboard

The dashboard is hosted by Scurid. The computer that runs the App needs internet access to load it.

1. In the App on macOS, go to **Logs > Device**.
2. The first time, the **Grafana Login** form asks for a **Username** and **Password**. Enter a username and password of your choice. The server creates the dashboard login with them and saves it.
3. Click **Load Dashboard**.
4. Choose the agent in **agentDID**.

The next time, the saved login is used and you only click **Load Dashboard**.

The dashboard opens on the last hour and refreshes every 5 seconds.

To delete the saved login and the dashboard, click **CleanUp**, then **Delete**. This cannot be undone. You can then create a new login.

### Current Status

| Panel | Shows |
|---|---|
| Monitoring Status | **Active** when the device reported in the last 20 seconds, otherwise **No connection** |
| Current Anomaly Risk Score | The latest risk score |
| Current System Diagnosis | **Normal**, or the diagnosis of the anomaly in progress |

### Anomaly Overview

| Panel | Shows |
|---|---|
| Number of Detected Anomalies | Anomalies in the selected time range |
| Attack Categories | Anomalies by category |
| Anomaly Risk Score | Risk score over time |
| Summary | Each anomaly with its start, end and category |

### Resource Usage

| Panel | Shows |
|---|---|
| System Metrics | CPU, memory, packets received and context switches on the device |
| Autonomous Edge Metrics | CPU and memory used by Autonomous Edge itself |

### Advanced Information from Detection Methods

Autoencoder reconstruction error, autoencoder anomaly ratio and moving-average anomaly ratio, each against its threshold.

## Anomaly categories

| Category | Raised when |
|---|---|
| CPU Exhaustion | CPU usage is above 60%, averages above 50%, or is unusually unstable |
| Unauthorized Login Attempts | More than 5 failed SSH logins in the last 60 seconds |
| Network Traffic Attack | An abnormal rate of incoming TCP connection attempts |
| Memory Leak | Memory usage climbs steadily |
| Memory Spike | Memory usage is spiky |
| Uncategorized AE anomaly | The autoencoder flags behavior that fits no category above |
| Uncategorized MA anomaly | The moving average flags behavior that fits no category above |

Each anomaly gets one category.

## Retrain or reset

Retrain a device when its normal behavior has changed, for example after you installed new software on it, and the dashboard keeps reporting anomalies for behavior you expect.

Retrain and reset apply immediately to the selected device, without clicking **Save**. Use them only when necessary.

### Retrain

1. Go to **Settings > Organizations**, open the organization and open the **AutonomousEdge** tab.
2. In the device's row, turn on **Retrain**.
3. In **Start Device Retraining**, click **Start Retraining**.

The agent passes the request to Autonomous Edge the next time it synchronizes with the server. Autonomous Edge samples the device again and trains a new model while the current model keeps detecting. It then compares the two and switches to the new model only if the new model is accepted. Otherwise it keeps the current one.

The **Retrain** switch stays on. To send a new request later, turn it off, confirm with **Stop Retraining**, and turn it on again.

### Reset

1. On the **AutonomousEdge** tab, in the device's row, choose what to reset next to **Reset**: **Autoencoder**, **moving_average** or **Both**.
2. Turn on the switch next to it.
3. In **Start Device Reset**, click **Start Reset**.

The agent passes the request to Autonomous Edge the next time it synchronizes with the server.

!!! note "Draft"
    This section is being written. What each reset method changes on the device is not documented yet.

## Troubleshooting

### Monitoring Status shows "No connection"

The dashboard has not received data from the device in the last 20 seconds. Check the following:

1. **Autonomous Edge is on for the organization.** On the **AutonomousEdge** tab, **Autonomous Edge Intelligence** is on and you clicked **Save**.
2. **The device was in the organization when you saved.** If you added it later, turn the setting off and on again as described in [Enable Autonomous Edge](#enable-autonomous-edge).
3. **The agent is connected.** The agent only picks up the setting when it synchronizes with the server.
4. **The service runs on the device.** On the device, run:

    ```shell
    systemctl is-active autonomous-edge.service
    ```

    The output is `active` when Autonomous Edge runs.

5. **The agent could start the service.** Look for `autonomous-edge.service` in the agent's log. See [Collect logs from an agent](agent-logs.md).
6. **The device can reach the network.** Autonomous Edge detects without a connection, but the dashboard only shows data that arrives.

### Logs > Device is greyed out

Device Monitoring in the App is available on macOS only. On Linux and Windows the menu item is disabled.

### Load Dashboard shows an error

| Message | What to do |
|---|---|
| **Please provide both username and password.** | Fill in both fields. |
| **No saved Grafana credentials found. Enter username/password first.** | No dashboard login exists yet. Enter a username and password and click **Load Dashboard**. |
| **Saved Grafana record is incomplete. Enter username/password and try again.** | Enter a username and password and click **Load Dashboard** again. |

### Retrain or reset has no effect

The agent can only pass a request to Autonomous Edge while Autonomous Edge runs on the device. Check the service as described above, then send the request again.
