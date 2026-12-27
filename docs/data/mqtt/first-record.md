---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Receive your first record

Follow one record from a device to an MQTT client, from start to finish. The guide covers the first three parts, which you do in the Scurid App.

1. **Open the organization.** Open **Organizations** and select the organization.
2. **Add the agent.** Click **Add Device**, select the agent and click **Add Selected**.
3. **Start a data structure.** Open **Data > Storage Metadata** and click **New data structure**.
4. **Define it.** In **Name**, enter `my_sensor`. In **Fields**, keep the four reserved fields and add `temperature` and `status`. Click **Create**.
5. **Open Data Storage.** Open **Devices > Agents**, select the agent and open the **Data Storage** tab.
6. **Choose MQTT.** Under **Data Destination**, choose **MQTT**.
7. **Select the structure.** Under **Data Schema Template**, select `my_sensor` and its **Version**. Leave **Sign records** on.
8. **Save.** Click **Update**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Organizations", "title": "Organizations", "status": "BETA", "body": [{"t": "text", "text": "Manage your organizations.", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "AssemblyFloor", "value": "Agents 2/100 · Max/Agent 10", "hl": true}]}]},
  {"nav": "Organizations", "crumb": "Organizations", "title": "AssemblyFloor", "body": [{"t": "tabs", "items": ["Devices", "Identities Overview", "Settings"], "on": 0}, {"t": "buttons", "items": [{"label": "Add Device", "primary": true}]}], "dialog": {"title": "Select Devices", "body": [{"t": "check", "label": "Line 01 Rover", "on": true}, {"t": "check", "label": "Inspection arm", "on": false}], "actions": [{"label": "Cancel"}, {"label": "Add Selected (1)", "primary": true, "hl": true}]}},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [{"t": "select", "label": "Data structure", "value": "line_status"}, {"t": "buttons", "items": [{"label": "New data structure", "primary": true, "hl": true}]}]},
  {"nav": "Storage Metadata", "title": "Storage Metadata", "body": [{"t": "text", "text": "New data structure"}, {"t": "field", "label": "Name", "value": "my_sensor"}, {"t": "text", "text": "Fields", "muted": true}, {"t": "text", "text": "{… \"temperature\": \"FLOAT\", \"status\": \"STRING\"}", "mono": true}, {"t": "buttons", "items": [{"label": "Cancel"}, {"label": "Create", "primary": true, "hl": true}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 0, "hl": 5}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 5}, {"t": "text", "text": "Data Destination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": -1, "hl": 2}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "tabs", "items": ["Overview", "General info", "Logs", "Files", "Context", "Data Storage"], "on": 5}, {"t": "text", "text": "Data Destination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Data Schema Template", "value": "my_sensor", "hl": true}, {"t": "select", "label": "Version", "value": "v1 · latest"}]},
  {"nav": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [{"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Data Schema Template", "value": "my_sensor"}, {"t": "switch", "label": "Sign records", "on": true}, {"t": "buttons", "items": [{"label": "Update", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The steps use one agent, one subscriber named `my-system` and the JSON format.

## Before you begin

- You are signed in to the Scurid App as an administrator.
- An [Edge Agent is installed](../../devices/install-edge-agent.md) on a device and [approved](../../devices/approve-devices.md).
- **Settings > General** shows the **Customer data address** row. If it does not, the server does not offer MQTT delivery.
- The computer that receives the data has `openssl` and `mosquitto_sub`, version 1.6 or later:

    === "macOS"

        ```shell
        brew install mosquitto
        ```

    === "Debian and Ubuntu"

        ```shell
        sudo apt install mosquitto-clients openssl
        ```

- The device has [grpcurl](https://github.com/fullstorydev/grpcurl#installation), to send a test record.

## 1. Put the agent in an organization

A subscriber receives data from the agents of one organization, so do this first.

Steps 1 and 2 of the guide at the top of this page.

You can skip this step. The agent is then listed under **No organisation**, and the organization segment of its topic is `_`.

## 2. Create a data structure

Steps 3 and 4 of the guide at the top of this page. With `temperature` and `status` added, **Fields** reads:

```json
{
  "agent_did": "STRING",
  "agent_timestamp": "INT",
  "agent_signature": "STRING",
  "agent_raw_data": "STRING",
  "temperature": "FLOAT",
  "status": "STRING"
}
```

## 3. Set the agent to MQTT

Steps 5 to 8 of the guide at the top of this page.

!!! warning
    You cannot change the destination type of an agent after you save it. Use an agent that does not have to store data in a database.

## 4. Create a key and a certificate request

On the computer that receives the data, run this in an empty folder:

```shell
openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
  -pkeyopt ec_param_enc:named_curve -nodes \
  -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
```

This creates `my-system.key`, which stays on this computer, and `my-system.csr`.

## 5. Add the subscriber

1. Open **Settings > General**. In the **Subscribers** row, click **Manage**, then **Add subscriber**.
2. In **Name**, enter `my-system`. The App names the certificate file after it.
3. Choose the **Organisation** and select the agent. If the agent is not listed, see [Create the subscriber](add-subscriber.md#create-the-subscriber).
4. Set **Message format** to **JSON** and click **Continue**.
5. Select **Upload a CSR**, click **Choose file** and select `my-system.csr`.
6. Click **Issue certificate**.
7. Click **Save certificate** and **Save Scurid CA**. Save `my-system.crt` and `scurid-ca.pem` in the folder that holds `my-system.key`.
8. Note the **Address** and **Topic** under **Connect**, then click **Done**.

## 6. Connect

In the same folder, run this command with your own address and topic:

```shell
mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
  --cafile scurid-ca.pem --cert my-system.crt --key my-system.key \
  -q 1 -v -t "scurid/v1/data/<organization>/#"
```

The command prints nothing until a record arrives. Leave it running.

## 7. Send a record

On the device, run this command with the DID of your agent. The App shows it as **Agent Identity** on the agent's **General info** tab.

![Agent General info tab](../../img/v26-1-3/agent-general-info-dark.png#only-dark)
![Agent General info tab](../../img/v26-1-3/agent-general-info-light.png#only-light)

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

The call returns `"result": true`. If it returns an error right after you set the agent to MQTT, wait until the agent has checked in with the server, 10 seconds by default, and try again.

## 8. Check the result

`mosquitto_sub` prints the topic and the record:

```
scurid/v1/data/<organization>/<agent DID>/my_sensor/1 {"envelopeVersion":1, ...}
```

The `payload` field holds the row you sent, encoded in Base64. Decoded, it reads:

```json
{"temperature": 21.5, "status": "ok"}
```

In the App, **Data > Device Data > MQTT delivery** shows the subscriber as **Connected** and the record as **Delivered**.

If nothing arrives, see [Troubleshooting](connect-client.md#troubleshooting).

## Next steps

- [Connect your own client in Python or Go](connect-client.md)
- [Read the message format](message-format.md)
- [Verify record signatures](verify-signatures.md)
