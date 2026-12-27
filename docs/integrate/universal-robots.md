# Universal Robots

<p class="scurid-lead" markdown>**Give a Universal Robots arm a verifiable identity, and every reading it reports is signed at the robot before it leaves the cell.**</p>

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

3. [Assign the structure to the agent](../data/schemas.md#assign-a-structure-to-an-agent).
4. [Set the agent's destination](../data/storage-destinations.md#set-the-destination-for-an-agent): a database or MQTT.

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

- **Database destination.** Open **Data > Device Data** in the Scurid App. See [View stored data](../data/view-device-data.md). Each row holds the reserved fields, including the agent's DID and signature, and `robot_data`.
- **MQTT destination.** Your subscriber receives one record for each sample. See [Receive data over MQTT](../data/mqtt/index.md) and [Verify signatures](../data/mqtt/verify-signatures.md).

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
