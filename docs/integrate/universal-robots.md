# Universal Robots

Give a Universal Robots arm its own identity. Every reading it reports is signed with that identity before it is sent to your Scurid Server.

The `ur-util` utility reads live signals from a UR controller and hands them to the Scurid Edge Agent. The agent signs each sample with the robot's identity and sends it to your Scurid Server, which stores it in your database or delivers it to your systems over MQTT.

<div class="grid cards" markdown>

-   **Read from the controller**

    ---

    Joint currents, joint temperatures, robot mode, safety mode and more, over the controller's Real-Time Data Exchange (RTDE) interface on port 30004.

-   **Signed by the robot's identity**

    ---

    The Edge Agent signs every sample with the identity you approved in the Scurid App.

-   **Delivered where you need it**

    ---

    A SQL or NoSQL database, or your own systems over MQTT.

</div>

You can try the whole flow without a robot: Universal Robots publishes a simulator, URSim, as a Docker image.

There are two ways to connect a robot:

- **The utility**, a Python script that runs on a computer next to the robot. Steps 1 to 6 below.
- **The URCap**, an add-on that runs the Edge Agent on the robot controller itself. See [Run it on the robot with the URCap](#run-it-on-the-robot-with-the-urcap).

## How it works

| Step | Where | What happens |
|---|---|---|
| 1 | UR controller or URSim | Publishes the signals you chose over RTDE on port 30004. |
| 2 | `ur-util` | Connects to RTDE, receives one sample at a time and packs it into the field `robot_data`. |
| 3 | Scurid Edge Agent | Receives the sample on its local API (`localhost:4040`), signs it with the agent's identity and sends it to the Scurid Server. |
| 4 | Scurid Server | Stores the row in your database or delivers it to your MQTT subscribers. |
| 5 | Scurid App or your system | Shows the signed data, or receives it and verifies the signature. |

The utility is a Python script, `rtde/ScuridURinterface.py`. It uses Universal Robots' RTDE client library, which is included in the repository.

## Before you begin

- A running Scurid Server and a Scurid App connected to it. See the [Quickstart](../quickstart-overview.md).
- A Scurid Edge Agent that is [installed](../devices/install-edge-agent.md) and [approved](../devices/approve-devices.md). Have its DID at hand, as shown for the agent in the Scurid App.
- A machine that runs the utility, with Python 3 and `pip3`. It must reach the Edge Agent's local API and the robot's RTDE port. The simplest setup runs the utility on the same machine as the Edge Agent.
- A UR robot, or Docker to run URSim.
- Access to the `ur-util` repository.

!!! note
    The `ur-util` repository is private. [Contact support](https://scurid.atlassian.net/servicedesk/customer/portal/) to get access.

## Step 1: Create the data structure

The utility sends each sample as one field, `robot_data`, that holds the sample as JSON text.

1. In the Scurid App, open **Data > Storage Metadata** and [create a data structure](../data/schemas.md#create-a-structure), for example with the name `ur_robot`.
2. Add `robot_data` to the template's four reserved fields:

    ```json
    {
      "agent_did": "STRING",
      "agent_timestamp": "INT",
      "agent_signature": "STRING",
      "agent_raw_data": "STRING",
      "robot_data": "STRING"
    }
    ```


    The saved structure lists the four reserved fields and `robot_data`:

    ![The ur_robot data structure in Storage Metadata](../img/v26-1-3/ur-data-structure-dark.png#only-dark) ![The ur_robot data structure in Storage Metadata](../img/v26-1-3/ur-data-structure-light.png#only-light)

3. [Assign the structure to the agent](../data/schemas.md#assign-a-structure-to-an-agent).
4. [Set the agent's destination](../data/storage-destinations.md#set-the-destination-for-an-agent): a database or MQTT.

    For a database, the agent's **Data Storage** tab then shows the destination, the structure under **Data Schema Template** and the table under **Data Storage Name**:

    ![Data Storage tab of a robot agent that stores data in CockroachDB](../img/v26-1-3/ur-agent-data-storage-dark.png#only-dark) ![Data Storage tab of a robot agent that stores data in CockroachDB](../img/v26-1-3/ur-agent-data-storage-light.png#only-light)

    For MQTT, the tab shows **MQTT**, the structure and its **Version**, and the **Sign records** switch:

    ![Data Storage tab of a robot agent that delivers data over MQTT](../img/v26-1-3/ur-agent-data-storage-mqtt-dark.png#only-dark) ![Data Storage tab of a robot agent that delivers data over MQTT](../img/v26-1-3/ur-agent-data-storage-mqtt-light.png#only-light)

!!! warning
    Choose the destination before you save. After you save, the agent's **Data Storage** tab shows *Once registered, this information cannot be updated!* and an agent that stores data in a database cannot be switched to MQTT.

## Step 2: Get the utility

On the machine that runs the utility:

```shell
git clone https://github.com/scurid-inc/ur-util.git
cd ur-util
pip3 install -r requirements.txt
```

This installs `grpcio` 1.69.0 and `protobuf` 5.28.1, which the utility uses to call the Edge Agent.

## Step 3: Start the robot or the simulator

=== "URSim simulator"

    Start the e-Series simulator and forward its RTDE port to this machine:

    ```shell
    docker run --rm -it --platform linux/amd64 \
      -p 30004:30004 -p 5900:5900 -p 6080:6080 \
      universalrobots/ursim_e-series
    ```

    Port 30004 is RTDE. Ports 5900 and 6080 are the simulator's own screen. The image is [universalrobots/ursim_e-series](https://hub.docker.com/r/universalrobots/ursim_e-series) on Docker Hub.

=== "Real robot"

    The utility connects to RTDE at `localhost:30004`. This address is set in the script and there is no option for it.

    - If the utility runs where `localhost:30004` reaches the controller, no change is needed.
    - Otherwise, set the controller's address in `rtde/ScuridURinterface.py`:

        ```python
        connection = rtde.RTDE("localhost")
        ```

        Replace `localhost` with the controller's IP address.

## Step 4: Choose the signals

`record_configuration.xml` in the repository root lists the signals the utility requests from the controller. It starts with these:

```xml
<?xml version="1.0"?>
<rtde_config>
	<recipe key="out">
		<field name="timestamp" type="DOUBLE"/>
		<field name="runtime_state" type="UINT32"/>
		<field name="actual_current" type="VECTOR6D"/>
		<field name="robot_mode" type="INT32"/>
		<field name="safety_mode" type="INT32"/>
		<field name="joint_temperatures" type="VECTOR6D"/>
		<field name="actual_execution_time" type="DOUBLE"/>
	</recipe>
</rtde_config>
```

| Signal | What it tells you |
|---|---|
| `timestamp` | The controller's time for the sample. |
| `runtime_state` | Whether a program is running on the robot. |
| `actual_current` | The current of each of the six joints. Useful for anomaly detection and energy reporting. |
| `robot_mode` | The mode of the robot, such as powered off, powered on or running. Useful for logging and OEE calculation. |
| `safety_mode` | The safety mode of the robot. |
| `joint_temperatures` | The temperature of each of the six joints. Useful for anomaly detection. |
| `actual_execution_time` | The controller's execution time for the sample. |

The file also holds more signals inside an XML comment, such as joint positions, TCP pose and force, voltages, and the general-purpose registers. To send one, move its `<field>` line out of the comment and into the recipe. The data structure does not change, because every signal travels inside `robot_data`.

## Step 5: Run the utility

Run it from the repository root, so that it finds `record_configuration.xml`:

```shell
python3 rtde/ScuridURinterface.py --samples 10 \
  --agentdid did:scurid:0x0000000000000000000000000000000000000000
```

Replace the DID with your agent's DID.

| Option | Default | Description |
|---|---|---|
| `--agentdid` | none | The DID of the Edge Agent. Always pass it. |
| `--samples` | `1` | How many samples to read and send before the utility stops. |
| `--frequency` | `125` | The sampling frequency in Hz that the utility asks the controller for. 125 Hz is the cycle of a CB3 controller (8 ms). An e-Series controller runs at 500 Hz (2 ms). |
| `--addr` | `localhost:4040` | The address and port of the Edge Agent's local API. |

For each sample the utility prints the line it sends, then stops after the last one:

```text
robot data:  "{\"timestamp\": 228.054, \"runtime_state\": 1, \"actual_current\": [-1.8265934578025758e-17, 2.141012561521421, 1.4926747162211425, 0.23313859823392621, 0.0017549219604181278, 0.0], \"robot_mode\": 3, \"safety_mode\": 1, \"joint_temperatures\": [25.5, 25.0, 24.5, 24.0, 23.5, 23.0], \"actual_execution_time\": 0.220608}"
```

If the Edge Agent refuses a sample, the utility prints a line that starts with `failed setting:` and continues with the next sample.

For example, when the agent's data structure has no `robot_data` field, the line contains:

```text
status = StatusCode.INVALID_ARGUMENT
details = "data does not fit the data structure "<name>": row 0: field "robot_data" is not in the data structure"
```

Assign a structure that has the field, as in [Step 1](#step-1-create-the-data-structure).

## Step 6: See the data

- **Database destination.** Open **Devices > Agents** in the Scurid App, select the agent and open the **Overview** tab. It shows how many records the agent sent, how many the Scurid Server found valid, and how many are stored in the database, for the last **24 h**, **7 d** or **30 d**. Each row in the database table holds the reserved fields, including the agent's DID and signature, and `robot_data`. See also [View stored data](../data/view-device-data.md).

    ![Overview tab of a robot agent with 66 records stored in CockroachDB](../img/v26-1-3/ur-agent-overview-dark.png#only-dark) ![Overview tab of a robot agent with 66 records stored in CockroachDB](../img/v26-1-3/ur-agent-overview-light.png#only-light)

    The screenshot shows a simulated robot after several runs of the utility. The agent sent 66 records. The Scurid Server checked each one, found all 66 valid, and stored them in CockroachDB under the storage name `ur_robot_data`.

- **MQTT destination.** Your subscriber receives one record for each sample. See [Receive data over MQTT](../data/mqtt/index.md) and [Verify signatures](../data/mqtt/verify-signatures.md).

    To see the records in the Scurid App, open **Data > Device Data**, select the **MQTT delivery** tab and choose the subscriber. **Recent data** lists each record with its time, agent, data structure and `robot_data`. **Verified** means the record's signature verifies. **Waiting** means the subscriber has not acknowledged the record yet. Click a record to see the full payload and its topic.

    ![MQTT delivery tab with records from two robot agents waiting for a subscriber](../img/v26-1-3/ur-mqtt-delivery-dark.png#only-dark) ![MQTT delivery tab with records from two robot agents waiting for a subscriber](../img/v26-1-3/ur-mqtt-delivery-light.png#only-light)

    The screenshot shows a subscriber that has not connected yet. The Scurid Server holds 10 records for it, 5 from each of two simulated robots.

    The agent's **Overview** tab shows the same records on their way from the agent through the Scurid Server to the subscriber:

    ![Overview tab of a robot agent that delivers data over MQTT](../img/v26-1-3/ur-agent-overview-mqtt-dark.png#only-dark) ![Overview tab of a robot agent that delivers data over MQTT](../img/v26-1-3/ur-agent-overview-mqtt-light.png#only-light)


`robot_data` is JSON text. Parse it to get the sample:

```json
{
  "timestamp": 228.054,
  "runtime_state": 1,
  "actual_current": [-1.8265934578025758e-17, 2.141012561521421, 1.4926747162211425, 0.23313859823392621, 0.0017549219604181278, 0.0],
  "robot_mode": 3,
  "safety_mode": 1,
  "joint_temperatures": [25.5, 25.0, 24.5, 24.0, 23.5, 23.0],
  "actual_execution_time": 0.220608
}
```

## Run a fleet

Each robot gets its own Edge Agent, and so its own identity. Run one copy of the utility for each robot.

| For each robot | What to set |
|---|---|
| Edge Agent | Install and approve one agent for the robot. Each agent has its own DID. |
| Data structure | Assign the same structure, for example `ur_robot`, to every agent. |
| Destination | Give every agent the same storage name to keep the fleet in one table, or a different name to give each robot its own table. |
| Utility | Start one copy with that robot's `--agentdid` and `--addr`. |
| Controller address | Each copy connects to RTDE at `localhost:30004`. Run it where that address reaches its own controller, or keep one copy of the script for each robot with the controller's IP address set, as in [Step 3](#step-3-start-the-robot-or-the-simulator). |

For example, for three robots:

| Robot | `--agentdid` | `--addr` |
|---|---|---|
| Robot 1 | DID of agent 1 | Local API of agent 1 |
| Robot 2 | DID of agent 2 | Local API of agent 2 |
| Robot 3 | DID of agent 3 | Local API of agent 3 |

When the fleet shares one table, every row carries the `agent_did` of the robot that signed it. Use it to tell the robots apart in **Data > Device Data** and in your own queries.

### Example: two robots to a database, two over MQTT

This example was run with four URSim simulators and four Edge Agents. All four agents use the same data structure, `ur_robot`.

| Agent | **Data Destination** | Where the data goes |
|---|---|---|
| `ur-robot-01` | **SQL**, CockroachDB | The table `ur_robot_data` |
| `ur-robot-02` | **SQL**, CockroachDB | The table `ur_robot_data` |
| `ur-robot-06` | **MQTT** | The subscriber `docstest` |
| `ur-robot-07` | **MQTT** | The subscriber `docstest` |

The subscriber `docstest` was [added](../data/mqtt/add-subscriber.md) with **No organisation**, the agents `ur-robot-06` and `ur-robot-07`, and the **JSON** message format.

One copy of the utility ran for each simulator with `--samples 5`, each with its own agent's `--agentdid` and `--addr`.

**The two database robots.** Both agents write to the same table, and each agent's **Overview** tab counts only the records of that robot. After the runs, the tab of `ur-robot-01` shows 66 records stored, as in [Step 6](#step-6-see-the-data), and the tab of `ur-robot-02` shows 57. The counts include earlier runs.

![Overview tab of the second robot agent with 57 records stored in CockroachDB](../img/v26-1-3/ur-agent-overview-second-dark.png#only-dark) ![Overview tab of the second robot agent with 57 records stored in CockroachDB](../img/v26-1-3/ur-agent-overview-second-light.png#only-light)

**The two MQTT robots.** No client was connected as `docstest`, so the Scurid Server kept the records for it. The **Overview** tab of `ur-robot-06` shows 5 records stored on the server and 5 waiting for `docstest`. The **MQTT delivery** tab shows all 10 records of the two robots for `docstest`, each with its `robot_data` and marked **Verified** and **Waiting**. Both screens are shown in [Step 6](#step-6-see-the-data).

The App shows the topic of each record. For the records of `ur-robot-07` it is:

```text
scurid/v1/data/_/did:scurid:0x84C26d7691E604eF197DD23364E95F0a324e787a/ur_robot/1
```

The `_` stands for an agent without an organization. It is followed by the agent's DID, the data structure and its version.

### Try a fleet with URSim

You can run several simulators on one machine. Put them on a Docker network without forwarding their ports, so that they do not compete for port 30004:

```shell
docker network create ur-fleet
docker run -d --name ursim-01 --network ur-fleet --platform linux/amd64 universalrobots/ursim_e-series
docker run -d --name ursim-02 --network ur-fleet --platform linux/amd64 universalrobots/ursim_e-series
```

Then start one copy of the utility for each simulator, from the repository root. `--network container:ursim-01` lets the utility reach that simulator at `localhost:30004`:

```shell
docker run --rm --network container:ursim-01 -v "$PWD":/ur:ro -w /ur python:3.12-slim \
  sh -c "pip3 install -q -r requirements.txt && python3 rtde/ScuridURinterface.py \
    --samples 10 --addr agent-01:4040 \
    --agentdid did:scurid:0x0000000000000000000000000000000000000000"
```

Replace `agent-01:4040` with the address of the Edge Agent for that simulator, and the DID with that agent's DID. The agent must be reachable from the `ur-fleet` network. Repeat the command for `ursim-02` with the second agent's address and DID.

## Run it on the robot with the URCap

A URCap is an add-on that you install on the robot's teach pendant. The Scurid URCap puts the Edge Agent on the robot controller itself, so you do not need a separate computer or the Python utility.

The URCap contains three parts:

| Part | What it does |
|---|---|
| A page in PolyScope | **Installation > URCaps > EDGE AGENT SCURID**. You enter the address of your Scurid Server and start or stop the two programs below. |
| A daemon | A program that PolyScope keeps running on the controller. It reads the robot's signals over RTDE and hands each sample to the Edge Agent. |
| The Scurid Edge Agent | Signs each sample with the robot's identity and sends it to your Scurid Server. |

### How the URCap works

| Step | Where | What happens |
|---|---|---|
| 1 | PolyScope | You press **Start Daemon**. PolyScope starts the daemon and starts it again if it stops. |
| 2 | Daemon | You tick **Enable script execution**. The daemon starts the Edge Agent with the server address you entered. |
| 3 | Scurid Edge Agent | On its first start the agent creates the robot's identity and registers with your Scurid Server. It then waits until you approve it in the Scurid App. |
| 4 | Daemon | Once a second, reads a sample from the controller at `127.0.0.1:30004` and hands it to the agent at `localhost:4040`. |
| 5 | Scurid Edge Agent | Signs the sample and sends it to the Scurid Server. |
| 6 | Scurid Server | Stores the row in your database or delivers it to your MQTT subscribers. |

The agent registers under the robot's name:

- `ur-` followed by the robot's serial number, when the controller has the serial number file `/root/ur-serial`.
- Otherwise the controller's host name.
- Otherwise `ur-robot`.

Each sample is sent as one field, `robot_data`, that holds the sample as JSON text. This is the same shape as the Python utility sends, so the URCap uses the data structure from [Step 1](#step-1-create-the-data-structure). The URCap sends these signals:

| Signal | What it is |
|---|---|
| `actual_current` | The current of each of the six joints. |
| `safety_mode` | The safety mode. |
| `joint_temperatures` | The temperature of each of the six joints. |
| `timestamp` | The controller's time for the sample. |
| `actual_execution_time` | The controller's execution time for the sample. |
| `runtime_state` | The state of the running program. |
| `robot_mode` | The robot mode. |

The signals and the rate of one sample a second are set in the daemon. There is no setting for them on the page.

### The robot's identity

Each robot gets its own identity, a decentralized identifier (DID) of the form `did:scurid:0x…`. See [Identity lifecycle](../devices/identity-lifecycle.md).

- **Created on the robot.** The Edge Agent in the URCap generates the key pair on the controller the first time it starts. The keys are kept on the controller, in the URCap's own folder.
- **Trusted only after you approve it.** The agent registers with the Scurid Server and stays **Pending** until someone approves it in the Scurid App. Until then the server answers the agent with `agent not approved`.
- **Used to sign every sample.** The agent signs each sample with the robot's private key. The Scurid Server checks the signature of each record and counts it as **Valid** or **Invalid** on the agent's **Overview** tab.
- **One robot, one identity.** Two robots never share an identity, so every stored row can be traced to the robot that sent it. Each row holds the robot's DID in `agent_did` and the signature in `agent_signature`.

The agent's **General info** tab in the Scurid App shows the identity:

![General info tab of a URCap robot agent, with its agent identity, platform identity, agent version and approval time](../img/v26-1-3/urcap-agent-identity-dark.png#only-dark) ![General info tab of a URCap robot agent, with its agent identity, platform identity, agent version and approval time](../img/v26-1-3/urcap-agent-identity-light.png#only-light)

| Field | What it shows |
|---|---|
| **Agent Name** | The name the robot registered under. You can change it here. |
| **Agent Identity** | The robot's DID. |
| **Platform Identity** | The DID of the Scurid Server that approved the robot. |
| **Agent Version** | The version of the Edge Agent in the URCap. |
| **Last Confirmed Online** | When the Scurid Server last heard from the robot. |
| **Approved on** | When the robot was approved. |
| **Last Verified** | When the robot was last re-verified. **Unknown** until you re-verify it. |

### Get the URCap

The URCap is in the same private repository as the utility. To get access, [contact support](https://scurid.atlassian.net/servicedesk/customer/portal/). There are two files:

| File | Use it for |
|---|---|
| `EdgeAgent-1.0-SNAPSHOT.urcap` | A robot. |
| `com.SCURID.EdgeAgent.jar` | The URSim simulator. |

!!! warning
    The release `URCap-v0.1` registers the robot with your Scurid Server but does not send data. Ask for a build that is newer than `URCap-v0.1`.

The URCap is marked as compatible with the e-Series and the CB3 series.

### Install the URCap

=== "URSim simulator"

    1. Put `com.SCURID.EdgeAgent.jar` in an empty folder, for example `urcaps`.
    2. Start the simulator with that folder mounted at `/urcaps`. The simulator installs every URCap it finds there:

        ```shell
        docker run --rm -it --platform linux/amd64 \
          --hostname ur-cobot-1 \
          -p 6080:6080 \
          -v "$PWD/urcaps:/urcaps" \
          universalrobots/ursim_e-series
        ```

        `--hostname` sets the name the agent registers under. Port 6080 is the simulator's screen.

    3. Open `http://localhost:6080/vnc.html` in a browser and select **Connect**.

=== "Real robot"

    We have run the URCap in URSim only. On a robot, install it the way Universal Robots describes for any URCap:

    1. Copy `EdgeAgent-1.0-SNAPSHOT.urcap` to a USB stick and plug the stick into the teach pendant.
    2. In PolyScope, open the menu in the top right corner and select **Settings > System > URCaps**.
    3. Select **+**, choose the file on the USB stick and select **Open**.
    4. Select **Restart**.

    The controller must be able to reach your Scurid Server on the port you enter, usually 443.

### Connect the robot to your Scurid Server

1. On the teach pendant, open **Installation > URCaps > EDGE AGENT SCURID**.

    ![The EDGE AGENT SCURID page in PolyScope, with the server address field, Start Daemon, Stop Daemon and Enable script execution](../img/v26-1-3/urcap-page.png)

2. Select the **Scurid Server Addres** field and enter your server's address and port, for example `scurid.example.com:443`.
3. Select **Start Daemon**. **Stop Daemon** becomes available.
4. Tick **Enable script execution**. The Edge Agent starts and registers with your Scurid Server.
5. In the Scurid App, open **Devices > Agents**, select **Pending** and [approve the agent](../devices/approve-devices.md). If the new agent is not in the list, select the refresh button at the top right of the list.
6. On the agent's **Data Storage** tab, [assign the data structure](../data/schemas.md#assign-a-structure-to-an-agent) from [Step 1](#step-1-create-the-data-structure) and [set the destination](../data/storage-destinations.md#set-the-destination-for-an-agent).

!!! warning
    Choose the destination with care. After you save it, the agent's destination cannot be changed.

The robot sends samples from the moment the agent starts. The Scurid Server stores them only after the agent is approved and has a data structure and a destination. Samples sent before that are not stored.

To stop sending, clear **Enable script execution**. To stop the daemon as well, select **Stop Daemon**.

### See the data from the URCap

Open the agent's **Overview** tab in the Scurid App. It shows how many records the robot sent, how many the Scurid Server found valid, and how many are stored:

![Overview tab of a URCap robot agent with 160 records stored in CockroachDB](../img/v26-1-3/urcap-agent-overview-dark.png#only-dark) ![Overview tab of a URCap robot agent with 160 records stored in CockroachDB](../img/v26-1-3/urcap-agent-overview-light.png#only-light)

If the count stays at 0, open **Logs > App** in the Scurid App. When the Scurid Server refuses a sample, it writes a line that starts with `SendWithUserDefinedFields refused data from agent`, followed by the reason.

### Manage a fleet of robots

Each robot runs its own URCap and registers as its own agent. In the Scurid App the fleet is a list of agents, one for each robot, that you manage from one place. Search the list by name or DID to find a robot:

![Agents list with four approved URCap robot agents](../img/v26-1-3/urcap-agents-dark.png#only-dark) ![Agents list with four approved URCap robot agents](../img/v26-1-3/urcap-agents-light.png#only-light)

| What you do | Where in the Scurid App | Effect |
|---|---|---|
| Let a robot in | **Devices > Agents > Pending**, then **Approve** | The Scurid Server accepts the robot. See [Approve a pending agent](../devices/approve-devices.md#approve-a-pending-agent). |
| Approve many robots at once | **Devices > Agents**, tick the agents | See [Approve or revoke in bulk](../devices/approve-devices.md#approve-or-revoke-in-bulk). |
| Name a robot | **General info > Agent Name** | The Agents list shows your name instead of the name the robot registered under. |
| Give every robot the same data structure | **Data Storage** tab of each agent | All robots send the same record shape, so one table or one MQTT subscriber can take the whole fleet. |
| Watch one robot | **Overview** tab of the agent | Records sent, valid, invalid and stored, for the last **24 h**, **7 d** or **30 d**. |
| Check a robot again | **Reverify** on the agent's page | Updates **Last Verified**. See [Re-verify a device](../devices/approve-devices.md#re-verify-a-device). |
| Take a robot out | **Revoke** on the agent's page | The Scurid Server no longer trusts the robot. This cannot be undone. See [Revoke a device](../devices/approve-devices.md#revoke-a-device). |
| Group robots by site or customer | **Organization** tab of the agent | See [Organizations](../app/organisation.md). |

Of these, we ran approving, naming, the data structure, the destination and the **Overview** with URCap robots. Revoking, re-verifying, bulk approval and organizations are the same actions as for any other agent.

To try a fleet with URSim, start one simulator for each robot. Give each one its own `--hostname` and its own screen port, and repeat [Connect the robot to your Scurid Server](#connect-the-robot-to-your-scurid-server) on each screen:

```shell
docker run -d --name ursim-1 --hostname ur-cobot-1 --platform linux/amd64 \
  -p 6081:6080 -v "$PWD/urcaps:/urcaps" universalrobots/ursim_e-series
docker run -d --name ursim-2 --hostname ur-cobot-2 --platform linux/amd64 \
  -p 6082:6080 -v "$PWD/urcaps:/urcaps" universalrobots/ursim_e-series
```

Each simulator uses a little over 1 GB of memory.

### Things to know about the URCap

- The URCap includes Scurid Edge Agent v24.0.0. This version does not report its runtime flags, so **Flags** on the agent's page shows **No flag report yet**.
- Features that were added to the Edge Agent after v24.0.0, such as [identity rotation](../devices/identity-rotation.md) in v26.1.3, have not been run with the agent in the URCap.
- The identity of the robot is stored on the controller, in the URCap's own folder. If you remove the URCap or replace the controller, the robot registers again as a new agent that you must approve.
- The daemon talks to the Edge Agent on the controller itself, at `localhost:4040`.
- If a sample cannot be sent, the daemon tries again. After several failures in a row it waits five seconds between tries.

## Things to know

- The utility talks to the Edge Agent without TLS, so run it on the same machine as the agent, or on a network you trust.
- The utility sends one sample in each call and waits for the agent's answer before it reads the next one.
- It stops after `--samples` samples. To keep collecting, pass a large number or start it again from your own scheduler.
- If the connection to the controller fails while it runs, the utility disconnects and exits.

## See also

- [Send data from a device](../data/send-device-data.md)
- [Define data structures](../data/schemas.md)
- [Choose where data goes](../data/storage-destinations.md)
- [Edge Agent API reference](../api/grpc/edgeAgent.md)
